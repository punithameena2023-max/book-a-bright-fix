import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import {
  bookingSchema,
  contactSchema,
  profileSchema,
  providerSchema,
  signupSchema,
} from "./validation";
import { MOBILE_DOMAIN, normaliseMobile } from "./mobile-login";
import type { Database } from "@/integrations/supabase/types";
export const getPublicCatalog = createServerFn({ method: "GET" }).handler(async () => {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Services are unavailable. Please try again.");
  const client = createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`)
          headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
  const [categories, providers] = await Promise.all([
    client.from("service_categories").select("*").eq("active", true).order("sort_order").limit(100),
    client.from("featured_providers").select("*").order("business_name").limit(12),
  ]);
  if (categories.error) throw new Error(categories.error.message);
  if (providers.error) throw new Error(providers.error.message);
  return { categories: categories.data ?? [], providers: providers.data ?? [] };
});
export const getWorkspace = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ page: z.number().int().min(0).max(10000).default(0) }))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;
    const [profile, roles, provider] = await Promise.all([
      supabase.from("profiles").select("*").eq("id", userId).single(),
      supabase.from("user_roles").select("role").eq("user_id", userId),
      supabase.from("providers").select("*").eq("user_id", userId).maybeSingle(),
    ]);
    if (profile.error) throw new Error(profile.error.message);
    const isAdmin = roles.data?.some((r) => r.role === "admin") ?? false;
    const [
      bookings,
      notifications,
      providers,
      customers,
      contacts,
      categories,
      total,
      pending,
      completed,
      cancelled,
    ] = await Promise.all([
      supabase
        .from("bookings")
        .select("*")
        .order("created_at", { ascending: false })
        .range(data.page * 25, data.page * 25 + 24),
      supabase
        .from("notifications")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(50),
      isAdmin
        ? supabase
            .from("providers")
            .select("*")
            .order("created_at", { ascending: false })
            .limit(100)
        : Promise.resolve({ data: [], error: null }),
      isAdmin
        ? supabase.from("profiles").select("*").order("created_at", { ascending: false }).limit(100)
        : Promise.resolve({ data: [], error: null }),
      isAdmin
        ? supabase
            .from("contact_submissions")
            .select("*")
            .order("created_at", { ascending: false })
            .limit(100)
        : Promise.resolve({ data: [], error: null }),
      supabase.from("service_categories").select("*").order("sort_order").limit(100),
      supabase.from("bookings").select("id", { count: "exact", head: true }),
      supabase
        .from("bookings")
        .select("id", { count: "exact", head: true })
        .eq("status", "pending"),
      supabase
        .from("bookings")
        .select("id", { count: "exact", head: true })
        .eq("status", "completed"),
      supabase
        .from("bookings")
        .select("id", { count: "exact", head: true })
        .eq("status", "cancelled"),
    ]);
    for (const response of [
      bookings,
      notifications,
      providers,
      customers,
      contacts,
      categories,
      total,
      pending,
      completed,
      cancelled,
    ])
      if (response.error) throw new Error(response.error.message);
    return {
      profile: profile.data,
      isAdmin,
      provider: provider.data,
      bookings: bookings.data ?? [],
      notifications: notifications.data ?? [],
      providers: providers.data ?? [],
      customers: customers.data ?? [],
      contacts: contacts.data ?? [],
      categories: categories.data ?? [],
      stats: {
        total: total.count ?? 0,
        pending: pending.count ?? 0,
        completed: completed.count ?? 0,
        cancelled: cancelled.count ?? 0,
      },
    };
  });
export const submitBooking = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(bookingSchema)
  .handler(async ({ data, context }) => {
    const result = await context.supabase.rpc("create_booking", { payload: data });
    if (result.error) throw new Error(result.error.message);
    return result.data;
  });
export const changeBooking = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(
    z.object({
      id: z.uuid(),
      status: z.enum(["accepted", "rejected", "assigned", "in_progress", "completed", "cancelled"]),
      providerId: z.uuid().nullable().default(null),
    }),
  )
  .handler(async ({ data, context }) => {
    const result = await context.supabase.rpc("change_booking", {
      _id: data.id,
      _status: data.status,
      ...(data.providerId ? { _provider_id: data.providerId } : {}),
    });
    if (result.error) throw new Error(result.error.message);
    return { ok: true };
  });
export const saveProfile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(profileSchema)
  .handler(async ({ data, context }) => {
    const result = await context.supabase.from("profiles").update(data).eq("id", context.userId);
    if (result.error) throw new Error(result.error.message);
    return { ok: true };
  });
export const applyProvider = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(providerSchema)
  .handler(async ({ data, context }) => {
    const result = await context.supabase
      .from("providers")
      .insert({ ...data, user_id: context.userId });
    if (result.error) throw new Error(result.error.message);
    return { ok: true };
  });
export const updateProvider = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(
    z.object({
      id: z.uuid(),
      approval: z.enum(["approved", "rejected"]).optional(),
      available: z.boolean().optional(),
    }),
  )
  .handler(async ({ data, context }) => {
    const { id } = data;
    const updates = {
      ...(data.approval !== undefined ? { approval: data.approval } : {}),
      ...(data.available !== undefined ? { available: data.available } : {}),
    };
    const result = await context.supabase
      .from("providers")
      .update(updates)
      .eq("id", id)
      .select("id")
      .single();
    if (result.error) throw new Error(result.error.message);
    return { ok: true };
  });
export const saveCategory = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(
    z.object({
      slug: z.string().regex(/^[a-z0-9-]{1,50}$/),
      name: z.string().trim().min(2).max(100),
      description: z.string().trim().max(500),
      active: z.boolean(),
    }),
  )
  .handler(async ({ data, context }) => {
    const result = await context.supabase
      .from("service_categories")
      .upsert(data)
      .select("slug")
      .single();
    if (result.error) throw new Error(result.error.message);
    return { ok: true };
  });
export const getMessages = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ bookingId: z.uuid() }))
  .handler(async ({ data, context }) => {
    const result = await context.supabase
      .from("messages")
      .select("*")
      .eq("booking_id", data.bookingId)
      .order("created_at")
      .limit(200);
    if (result.error) throw new Error(result.error.message);
    return result.data ?? [];
  });
export const sendMessage = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ bookingId: z.uuid(), body: z.string().trim().min(1).max(2000) }))
  .handler(async ({ data, context }) => {
    const result = await context.supabase
      .from("messages")
      .insert({ booking_id: data.bookingId, sender_id: context.userId, body: data.body });
    if (result.error) throw new Error(result.error.message);
    return { ok: true };
  });
export const markRead = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ id: z.uuid() }))
  .handler(async ({ data, context }) => {
    const result = await context.supabase
      .from("notifications")
      .update({ read: true })
      .eq("id", data.id)
      .eq("user_id", context.userId);
    if (result.error) throw new Error(result.error.message);
    return { ok: true };
  });
export const submitContact = createServerFn({ method: "POST" })
  .inputValidator(contactSchema)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const result = await supabaseAdmin
      .from("contact_submissions")
      .insert(data)
      .select("id")
      .single();
    if (result.error) throw new Error("Your message could not be saved. Please try again.");
    return { id: result.data.id };
  });
// Creates a mobile-number account. Done on the server because the address behind the
// number cannot receive a confirmation mail. Roles are never taken from this input.
export const registerWithMobile = createServerFn({ method: "POST" })
  .inputValidator(signupSchema)
  .handler(async ({ data }) => {
    const mobile = normaliseMobile(data.mobile);
    if (!mobile) throw new Error("Enter your 10-digit mobile number.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const created = await supabaseAdmin.auth.admin.createUser({
      email: `${mobile}@${MOBILE_DOMAIN}`,
      password: data.password,
      email_confirm: true,
      user_metadata: { full_name: data.full_name },
    });
    if (created.error)
      throw new Error(
        created.error.code === "email_exists"
          ? "This mobile number already has an account. Log in instead."
          : "Your account could not be created. Please try again.",
      );
    // Saved so the booking form can fill it in.
    await supabaseAdmin
      .from("profiles")
      .update({ phone: `+${mobile}` })
      .eq("id", created.data.user.id);
    return { ok: true };
  });
