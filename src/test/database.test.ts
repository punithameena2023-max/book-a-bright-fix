// @vitest-environment node
// Runs every migration on an in-memory Postgres and checks who may do what.
import { PGlite } from "@electric-sql/pglite";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";

const db = new PGlite();
const ids = {
  admin: "11111111-1111-1111-1111-111111111111",
  customer: "22222222-2222-2222-2222-222222222222",
  driver: "33333333-3333-3333-3333-333333333333",
};

// The parts of Supabase the migrations rely on.
const supabaseStub = `
  CREATE SCHEMA auth;
  CREATE TABLE auth.users(id uuid PRIMARY KEY, email text, raw_user_meta_data jsonb DEFAULT '{}');
  CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS
    $$ SELECT nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
  CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role BYPASSRLS;
  GRANT USAGE ON SCHEMA public, auth TO anon, authenticated, service_role;
  ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated, service_role;
`;

async function as<T>(user: keyof typeof ids, sql: string, params: unknown[] = []) {
  await db.query("SELECT set_config('request.jwt.claim.sub', $1, false)", [ids[user]]);
  await db.exec("SET ROLE authenticated");
  try {
    return (await db.query<T>(sql, params)).rows;
  } finally {
    await db.exec("RESET ROLE");
  }
}

const booking = (extra: Record<string, unknown> = {}) =>
  JSON.stringify({
    category_slug: "water",
    service_option: "2,000 Litres",
    customer_name: "Kumar",
    phone: "9876543210",
    pickup: "12 Nethaji Street",
    service_date: "2099-01-01",
    pickup_time: "10:30",
    request_key: crypto.randomUUID(),
    ...extra,
  });

type Booking = { id: string; status: string; source: string; provider_id: string | null };

const book = async () =>
  (await as<Booking>("customer", "SELECT * FROM create_booking($1)", [booking()]))[0]!;
const move = (user: keyof typeof ids, id: string, status: string, provider?: string) =>
  as(user, "SELECT change_booking($1,$2,$3)", [id, status, provider ?? null]);
const read = async (id: string) =>
  (await db.query<Booking>("SELECT * FROM bookings WHERE id=$1", [id])).rows[0]!;

async function addProvider(name: string) {
  const rows = await as<{ id: string }>(
    "admin",
    `INSERT INTO providers(business_name,category_slug,phone,approval)
     VALUES($1,'water','9000000001','approved') RETURNING id`,
    [name],
  );
  return rows[0]!.id;
}

beforeAll(async () => {
  await db.exec(supabaseStub);
  const dir = join(process.cwd(), "drizzle", "migrations");
  for (const file of readdirSync(dir)
    .filter((f) => f.endsWith(".sql"))
    .sort())
    await db.exec(readFileSync(join(dir, file), "utf8"));
  for (const [name, id] of Object.entries(ids))
    await db.query("INSERT INTO auth.users(id,raw_user_meta_data) VALUES($1,$2)", [
      id,
      JSON.stringify({ full_name: name }),
    ]);
  await db.query("INSERT INTO user_roles(user_id,role) VALUES($1,'admin')", [ids.admin]);
}, 60_000);

describe("office app database", () => {
  it("shows a website booking to the office and notifies it", async () => {
    const made = await book();
    const seen = await as<Booking>("admin", "SELECT * FROM bookings WHERE id=$1", [made.id]);
    expect(seen[0]).toMatchObject({ status: "pending", source: "website" });
    const notes = await as("admin", "SELECT * FROM notifications WHERE booking_id=$1", [made.id]);
    expect(notes).toHaveLength(1);
  });

  it("takes a phone booking with no account or email, once", async () => {
    const payload = booking({ service_date: "2020-01-01" });
    const create = () => as<Booking>("admin", "SELECT * FROM admin_create_booking($1)", [payload]);
    const first = (await create())[0]!;
    const again = (await create())[0]!;
    expect(first).toMatchObject({ source: "phone", status: "pending" });
    expect(again.id).toBe(first.id);
    await move("admin", first.id, "cancelled");
    expect((await read(first.id)).status).toBe("cancelled");
  });

  it("runs a job with a provider the office added, and records the money", async () => {
    const provider = await addProvider("Selvam Water");
    const made = await book();
    await expect(move("admin", made.id, "completed")).rejects.toThrow("Assign a provider first");
    await move("admin", made.id, "assigned", provider);
    await as(
      "admin",
      `INSERT INTO booking_accounts(booking_id,provider_quote,commission) VALUES($1,900,100)
       ON CONFLICT(booking_id) DO UPDATE SET commission=excluded.commission`,
      [made.id],
    );
    await move("admin", made.id, "completed");
    expect(await read(made.id)).toMatchObject({ status: "completed", provider_id: provider });
    const listed = await db.query("SELECT * FROM featured_providers WHERE id=$1", [provider]);
    expect(listed.rows).toHaveLength(0);
  });

  it("keeps money and office actions away from customers", async () => {
    const made = await book();
    await db.query("INSERT INTO booking_accounts(booking_id,commission) VALUES($1,50)", [made.id]);
    expect(await as("customer", "SELECT * FROM booking_accounts")).toHaveLength(0);
    await expect(
      as("customer", "INSERT INTO booking_accounts(booking_id) VALUES($1)", [made.id]),
    ).rejects.toThrow();
    await expect(as("customer", "SELECT admin_create_booking($1)", [booking()])).rejects.toThrow(
      "Not authorized",
    );
    await expect(
      as(
        "customer",
        `INSERT INTO providers(business_name,category_slug,phone,approval)
         VALUES('Fake','water','9000000002','approved')`,
      ),
    ).rejects.toThrow();
    await expect(move("customer", made.id, "completed")).rejects.toThrow();
  });

  it("lets the office accept, and a provider with an account start the job", async () => {
    const accepted = await book();
    await move("admin", accepted.id, "accepted");
    expect((await read(accepted.id)).status).toBe("accepted");

    await as(
      "driver",
      `INSERT INTO providers(user_id,business_name,category_slug,phone)
       VALUES($1,'Ravi Tankers','water','9000000003')`,
      [ids.driver],
    );
    const [provider] = await as<{ id: string }>(
      "admin",
      "UPDATE providers SET approval='approved' WHERE user_id=$1 RETURNING id",
      [ids.driver],
    );
    const made = await book();
    await move("admin", made.id, "assigned", provider!.id);
    await move("driver", made.id, "in_progress");
    await move("driver", made.id, "completed");
    expect((await read(made.id)).status).toBe("completed");
    const told = await as("driver", "SELECT * FROM notifications WHERE title='New job assigned'");
    expect(told).toHaveLength(1);
  });
});
