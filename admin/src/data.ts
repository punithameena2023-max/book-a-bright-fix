// Everything the office app reads and writes. Who may do what is decided by the
// database: row level security and the functions in drizzle/migrations.
import { createClient } from "@supabase/supabase-js";

export const db = createClient(
  import.meta.env["VITE_SUPABASE_URL"] as string,
  import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] as string,
);

export type Status =
  | "pending"
  | "under_review"
  | "accepted"
  | "assigned"
  | "in_progress"
  | "completed"
  | "cancelled"
  | "rejected";

export type Booking = {
  id: string;
  reference: string;
  source: "website" | "phone";
  customer_id: string | null;
  category_slug: string;
  provider_id: string | null;
  customer_name: string;
  phone: string;
  email: string;
  pickup: string;
  drop_location: string;
  vehicle: string;
  service_option: string;
  details: Record<string, string>;
  service_date: string;
  pickup_time: string;
  requirements: string;
  status: Status;
  created_at: string;
};

export type Account = {
  booking_id: string;
  provider_quote: number | null;
  commission: number | null;
  commission_received: boolean;
  note: string;
};

export type Provider = {
  id: string;
  user_id: string | null;
  business_name: string;
  category_slug: string;
  phone: string;
  city: string;
  bio: string;
  approval: "pending" | "approved" | "rejected";
  available: boolean;
};

export type Service = { slug: string; name: string; active: boolean };

export type Enquiry = {
  id: string;
  name: string;
  email: string;
  message: string;
  resolved: boolean;
  created_at: string;
};

export type Profile = { id: string; full_name: string; phone: string; address: string };

export type Message = { id: string; sender_id: string; body: string; created_at: string };

export type Data = {
  bookings: Booking[];
  accounts: Map<string, Account>;
  providers: Provider[];
  services: Service[];
  enquiries: Enquiry[];
  profiles: Profile[];
  commissionRate: number;
};

function unwrap<T>(result: { data: T | null; error: { message: string } | null }): T {
  if (result.error) throw new Error(result.error.message);
  return result.data as T;
}

export async function isOffice(userId: string) {
  const roles = unwrap(await db.from("user_roles").select("role").eq("user_id", userId));
  return (roles as { role: string }[]).some((r) => r.role === "admin");
}

export async function loadData(): Promise<Data> {
  const newest = { ascending: false };
  const [bookings, accounts, providers, services, enquiries, profiles, settings] =
    await Promise.all([
      db.from("bookings").select("*").order("created_at", newest).limit(1000),
      db.from("booking_accounts").select("*").limit(1000),
      db.from("providers").select("*").order("business_name").limit(1000),
      db.from("service_categories").select("slug,name,active").order("sort_order"),
      db.from("contact_submissions").select("*").order("created_at", newest).limit(200),
      db.from("profiles").select("id,full_name,phone,address").limit(1000),
      db.from("platform_settings").select("commission_rate").eq("id", 1).maybeSingle(),
    ]);
  const money = (unwrap(accounts) as Account[]).map((a) => ({
    ...a,
    provider_quote: a.provider_quote === null ? null : Number(a.provider_quote),
    commission: a.commission === null ? null : Number(a.commission),
  }));
  const rate = unwrap(settings) as { commission_rate: number } | null;
  return {
    bookings: unwrap(bookings) as Booking[],
    accounts: new Map(money.map((a) => [a.booking_id, a])),
    providers: unwrap(providers) as Provider[],
    services: unwrap(services) as Service[],
    enquiries: unwrap(enquiries) as Enquiry[],
    profiles: unwrap(profiles) as Profile[],
    commissionRate: rate ? Number(rate.commission_rate) : 5,
  };
}

export async function setStatus(id: string, status: Status, providerId?: string) {
  unwrap(
    await db.rpc("change_booking", {
      _id: id,
      _status: status,
      ...(providerId ? { _provider_id: providerId } : {}),
    }),
  );
}

export async function createBooking(payload: Record<string, unknown>) {
  return unwrap(await db.rpc("admin_create_booking", { payload })) as Booking;
}

export async function saveAccount(account: Account) {
  unwrap(
    await db
      .from("booking_accounts")
      .upsert({ ...account, updated_at: new Date().toISOString() })
      .select("booking_id"),
  );
}

export type ProviderInput = Omit<Provider, "id" | "user_id">;

export async function saveProvider(input: ProviderInput, id?: string) {
  const query = id
    ? db.from("providers").update(input).eq("id", id)
    : db.from("providers").insert(input);
  return (unwrap(await query.select("*").single()) as Provider).id;
}

export async function updateProvider(id: string, changes: Partial<ProviderInput>) {
  unwrap(await db.from("providers").update(changes).eq("id", id).select("id").single());
}

export async function setServiceActive(slug: string, active: boolean) {
  unwrap(
    await db.from("service_categories").update({ active }).eq("slug", slug).select("slug").single(),
  );
}

export async function setResolved(id: string, resolved: boolean) {
  unwrap(await db.from("contact_submissions").update({ resolved }).eq("id", id).select("id"));
}

export async function loadMessages(bookingId: string) {
  return unwrap(
    await db
      .from("messages")
      .select("id,sender_id,body,created_at")
      .eq("booking_id", bookingId)
      .order("created_at")
      .limit(200),
  ) as Message[];
}

export async function sendMessage(bookingId: string, senderId: string, body: string) {
  unwrap(await db.from("messages").insert({ booking_id: bookingId, sender_id: senderId, body }));
}
