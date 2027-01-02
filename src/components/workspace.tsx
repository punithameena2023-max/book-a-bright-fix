import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowRight,
  ArrowLeft,
  RefreshCw,
  Bell,
  MessageSquare,
  Send,
  ClipboardList,
  Check,
  Users,
  ShieldCheck,
  Briefcase,
  Save,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Field, Status, EmptyState } from "./marketplace";
import { PageTitle } from "@/components/layout/page-hero";
import { workspaceOptions, messageOptions } from "@/lib/queries";
import { categoryFor } from "@/lib/catalog";
import {
  changeBooking,
  saveProfile,
  updateProvider,
  saveCategory,
  markRead,
  sendMessage,
} from "@/lib/marketplace.functions";
import { profileSchema, errorMessage } from "@/lib/validation";
import { useAccount } from "@/lib/session";
import type { Database } from "@/integrations/supabase/types";
type Booking = Database["public"]["Tables"]["bookings"]["Row"];
export function Workspace({ mode = "customer" }: { mode?: "customer" | "admin" | "provider" }) {
  const [page, setPage] = useState(0);
  const { data } = useSuspenseQuery(workspaceOptions(page));
  const queryClient = useQueryClient();
  const [tab, setTab] = useState("bookings");
  const [selected, setSelected] = useState<Booking | null>(null);
  const [filter, setFilter] = useState("all");
  const [busy, setBusy] = useState(false);
  const mutate = useServerFn(changeBooking);
  const save = useServerFn(saveProfile);
  const providerUpdate = useServerFn(updateProvider);
  const categorySave = useServerFn(saveCategory);
  const read = useServerFn(markRead);
  async function action(job: () => Promise<unknown>, success: string) {
    if (busy) return;
    setBusy(true);
    try {
      await job();
      await queryClient.invalidateQueries({ queryKey: ["workspace"] });
      await queryClient.invalidateQueries({ queryKey: ["catalog"] });
      toast.success(success);
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }
  if (mode === "admin" && !data.isAdmin)
    return (
      <>
        <PageTitle title="This workspace is for authorized administrators." />
        <div className="container-site py-12">
          <EmptyState
            title="Administrator access required"
            text="Your account does not have an administrator role. Contact the business owner if you need access."
            action={
              <Button asChild>
                <Link to="/dashboard">My account</Link>
              </Button>
            }
          />
        </div>
      </>
    );
  if (mode === "provider" && !data.provider)
    return (
      <>
        <PageTitle title="Bring your skills to the neighbourhood." />
        <div className="container-site py-12">
          <EmptyState
            title="Join as a local professional"
            text="Submit a provider application to get started. Our team reviews every application."
            action={
              <Button asChild>
                <Link to="/provider">
                  Apply to join
                  <ArrowRight />
                </Link>
              </Button>
            }
          />
        </div>
      </>
    );
  const tabs =
    mode === "admin"
      ? [
          { id: "bookings", label: "Bookings", icon: ClipboardList },
          { id: "providers", label: "Providers", icon: Briefcase },
          { id: "services", label: "Services", icon: ShieldCheck },
          { id: "customers", label: "Customers", icon: Users },
          { id: "contacts", label: "Enquiries", icon: MessageSquare },
          { id: "notifications", label: "Notifications", icon: Bell },
        ]
      : [
          {
            id: "bookings",
            label: mode === "provider" ? "Assigned jobs" : "My bookings",
            icon: ClipboardList,
          },
          { id: "profile", label: "My profile", icon: Users },
          { id: "notifications", label: "Notifications", icon: Bell },
        ];
  const bookings = data.bookings
    .filter((b) => filter === "all" || b.status === filter)
    .filter((b) => mode !== "provider" || b.provider_id === data.provider?.id);
  const closed = (status: string) => ["completed", "rejected", "cancelled"].includes(status);
  return (
    <>
      <PageTitle
        title={
          mode === "admin"
            ? "A good day starts with a clear overview."
            : mode === "provider"
              ? `Welcome, ${data.provider?.business_name ?? "professional"}.`
              : `Welcome, ${data.profile.full_name.split(" ")[0] || "neighbour"}.`
        }
        description={
          mode === "admin"
            ? "Review requests, connect the right people, and keep every job moving."
            : mode === "provider"
              ? "Your assigned jobs and availability, all in one place."
              : "Your plans, your bookings, and a little less to worry about."
        }
        kicker={
          mode === "admin"
            ? "BUSINESS DASHBOARD"
            : mode === "provider"
              ? "PROVIDER WORKSPACE"
              : "YOUR QUICK SERVICE ACCOUNT"
        }
      />
      <section className="section bg-muted">
        <div className="container-site">
          <div className="flex justify-between gap-3 items-center mb-6">
            <div className="flex flex-wrap gap-3">
              {mode === "customer" && data.isAdmin && (
                <Button asChild variant="outline">
                  <Link to="/admin">
                    Business dashboard
                    <ArrowRight />
                  </Link>
                </Button>
              )}
              {mode === "customer" && (
                <Button asChild variant="outline">
                  <Link to="/jobs">
                    Provider workspace
                    <ArrowRight />
                  </Link>
                </Button>
              )}
            </div>
            <Button
              variant="ghost"
              size="icon"
              title="Refresh account"
              aria-label="Refresh account"
              onClick={() => queryClient.invalidateQueries({ queryKey: ["workspace"] })}
            >
              <RefreshCw />
            </Button>
          </div>
          {mode === "admin" && (
            <div className="stat-grid">
              {[
                { label: "Total bookings", value: data.stats.total },
                { label: "Pending requests", value: data.stats.pending },
                { label: "Completed services", value: data.stats.completed },
                { label: "Cancelled bookings", value: data.stats.cancelled },
              ].map((s) => (
                <div className="stat-item bg-card" key={s.label}>
                  <span>{s.label}</span>
                  <strong>{s.value}</strong>
                  <span>Aruppukottai</span>
                </div>
              ))}
            </div>
          )}
          {mode === "provider" && data.provider && (
            <div className="flex flex-wrap gap-4 items-center mb-7">
              <Status status={data.provider.approval} />
              <label className="flex gap-2 text-sm items-center">
                <input
                  type="checkbox"
                  checked={data.provider.available}
                  disabled={busy || data.provider.approval !== "approved"}
                  onChange={(e) => {
                    const id = data.provider?.id;
                    if (id)
                      action(
                        () => providerUpdate({ data: { id, available: e.target.checked } }),
                        "Availability updated",
                      );
                  }}
                />
                Available for jobs
              </label>
              {data.provider.approval !== "approved" && (
                <p className="text-sm text-muted-foreground">
                  Your application must be approved before receiving jobs.
                </p>
              )}
            </div>
          )}
          <nav className="dashboard-tabs" aria-label="Account sections">
            {tabs.map((t) => (
              <Button
                key={t.id}
                variant={tab === t.id ? "default" : "ghost"}
                onClick={() => setTab(t.id)}
              >
                <t.icon />
                {t.label}
              </Button>
            ))}
          </nav>
          {tab === "bookings" && (
            <>
              <div className="flex flex-wrap justify-between gap-4 items-center mb-5">
                <select
                  className="border border-border rounded-md bg-background text-sm p-2.5"
                  aria-label="Filter bookings"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  {[
                    "all",
                    "pending",
                    "under_review",
                    "accepted",
                    "assigned",
                    "in_progress",
                    "completed",
                    "rejected",
                    "cancelled",
                  ].map((s) => (
                    <option key={s} value={s}>
                      {s === "all" ? "All statuses" : s.replaceAll("_", " ")}
                    </option>
                  ))}
                </select>
                {mode === "customer" && (
                  <Button asChild>
                    <Link to="/services" search={{ q: "" }}>
                      Book a service
                      <ArrowRight />
                    </Link>
                  </Button>
                )}
              </div>
              {bookings.length ? (
                <div className="overflow-x-auto border border-border rounded-lg bg-card">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Booking reference</th>
                        <th>Service</th>
                        <th>{mode === "admin" ? "Customer" : "Date & time"}</th>
                        <th>Status</th>
                        <th>Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map((b) => (
                        <tr key={b.id}>
                          <td className="font-semibold">{b.reference}</td>
                          <td>{categoryFor(b.category_slug)?.name ?? b.category_slug}</td>
                          <td>
                            {mode === "admin"
                              ? b.customer_name
                              : `${b.service_date} · ${b.pickup_time.slice(0, 5)}`}
                          </td>
                          <td>
                            <Status status={b.status} />
                          </td>
                          <td>
                            <Button variant="outline" size="sm" onClick={() => setSelected(b)}>
                              View
                              <ArrowRight />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <EmptyState
                  title={
                    mode === "admin"
                      ? "No requests to review yet"
                      : mode === "provider"
                        ? "No assigned jobs yet"
                        : "Your next service starts here"
                  }
                  text={
                    mode === "admin"
                      ? "Customer booking requests will appear here as they are submitted."
                      : mode === "provider"
                        ? "Approved providers receive jobs when an administrator assigns a matching request."
                        : "Choose a local service, tell us what you need, and track your request here."
                  }
                />
              )}
              <div className="flex justify-between items-center mt-6">
                <Button
                  variant="outline"
                  disabled={page === 0}
                  onClick={() => setPage((p) => p - 1)}
                >
                  <ArrowLeft />
                  Previous
                </Button>
                <span className="text-xs text-muted-foreground">
                  Page {page + 1} · {data.stats.total} accessible bookings
                </span>
                <Button
                  variant="outline"
                  disabled={(page + 1) * 25 >= data.stats.total}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                  <ArrowRight />
                </Button>
              </div>
            </>
          )}
          {tab === "profile" && (
            <form
              className="form-panel max-w-2xl"
              onSubmit={async (e) => {
                e.preventDefault();
                try {
                  const input = profileSchema.parse({
                    ...Object.fromEntries(new FormData(e.currentTarget)),
                    city: "Aruppukottai",
                  });
                  await action(() => save({ data: input }), "Your profile is saved");
                } catch (err) {
                  toast.error(errorMessage(err));
                }
              }}
            >
              <h2 className="text-xl font-bold mb-6">A few details, for next time.</h2>
              <div className="form-grid">
                <Field
                  label="Full name"
                  name="full_name"
                  defaultValue={data.profile.full_name}
                  required
                />
                <Field
                  label="Mobile number"
                  name="phone"
                  defaultValue={data.profile.phone}
                  required
                  type="tel"
                  maxLength={16}
                />
                <div className="wide">
                  <Field
                    label="Saved address"
                    name="address"
                    defaultValue={data.profile.address}
                    maxLength={500}
                  />
                </div>
                <Field label="City" name="city" defaultValue={data.profile.city} />
              </div>
              <p className="text-xs text-muted-foreground mt-5 leading-6">
                Use these saved details when booking. You'll always have a chance to review them
                first.
              </p>
              <Button type="submit" disabled={busy} className="mt-6">
                <Save />
                Save details
              </Button>
            </form>
          )}
          {tab === "notifications" && (
            <div className="space-y-3">
              {data.notifications.length ? (
                data.notifications.map((n) => (
                  <div
                    className="bg-card border border-border rounded-lg p-5 flex justify-between gap-4"
                    key={n.id}
                  >
                    <div>
                      <h3 className="text-sm font-bold">{n.title}</h3>
                      <p className="text-sm text-muted-foreground mt-2">{n.body}</p>
                      <span className="text-xs text-muted-foreground block mt-3">
                        {new Date(n.created_at).toLocaleString()}
                      </span>
                    </div>
                    {!n.read && (
                      <Button
                        variant="ghost"
                        size="icon"
                        title="Mark as read"
                        aria-label="Mark notification as read"
                        onClick={() => action(() => read({ data: { id: n.id } }), "Marked as read")}
                      >
                        <Check />
                      </Button>
                    )}
                  </div>
                ))
              ) : (
                <EmptyState
                  title="All quiet for now"
                  text="Booking updates will appear here when your request is reviewed or its status changes."
                />
              )}
            </div>
          )}
          {tab === "providers" && (
            <div className="space-y-4">
              {data.providers.length ? (
                data.providers.map((p) => (
                  <div className="form-panel" key={p.id}>
                    <div className="flex justify-between gap-4">
                      <div>
                        <h3 className="font-bold">{p.business_name}</h3>
                        <p className="text-sm text-muted-foreground mt-2">
                          {categoryFor(p.category_slug)?.name} · {p.city} · {p.phone}
                        </p>
                      </div>
                      <Status status={p.approval} />
                    </div>
                    <p className="text-sm leading-7 mt-4">{p.bio}</p>
                    <div className="flex gap-3 mt-4">
                      <Button
                        disabled={busy || p.approval === "approved"}
                        size="sm"
                        onClick={() =>
                          action(
                            () => providerUpdate({ data: { id: p.id, approval: "approved" } }),
                            "Provider approved",
                          )
                        }
                      >
                        Approve
                      </Button>
                      <Button
                        disabled={busy || p.approval === "rejected"}
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          action(
                            () => providerUpdate({ data: { id: p.id, approval: "rejected" } }),
                            "Provider rejected",
                          )
                        }
                      >
                        Reject
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <EmptyState
                  title="Your first professionals are on their way"
                  text="Provider applications appear here for review. Only approved providers can receive assignments."
                />
              )}
            </div>
          )}
          {tab === "services" && (
            <div className="grid md:grid-cols-2 gap-5">
              {data.categories.map((c) => (
                <form
                  className="form-panel space-y-4"
                  key={c.slug}
                  onSubmit={(e) => {
                    e.preventDefault();
                    const form = new FormData(e.currentTarget);
                    action(
                      () =>
                        categorySave({
                          data: {
                            slug: c.slug,
                            name: String(form.get("name") ?? ""),
                            description: String(form.get("description") ?? ""),
                            active: form.get("active") === "on",
                          },
                        }),
                      "Service updated",
                    );
                  }}
                >
                  <Field label="Service name" name="name" defaultValue={c.name} required />
                  <div className="field">
                    <label>Description</label>
                    <textarea name="description" maxLength={500} defaultValue={c.description} />
                  </div>
                  <label className="flex gap-2 text-sm">
                    <input type="checkbox" name="active" defaultChecked={c.active} />
                    Accepting requests
                  </label>
                  <Button type="submit" disabled={busy} size="sm">
                    <Save />
                    Save service
                  </Button>
                </form>
              ))}
            </div>
          )}
          {tab === "customers" && (
            <div className="overflow-x-auto bg-card border border-border rounded-lg">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Mobile</th>
                    <th>Address</th>
                    <th>Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {data.customers.map((c) => (
                    <tr key={c.id}>
                      <td>{c.full_name || "Profile not completed"}</td>
                      <td>{c.phone || "Not saved"}</td>
                      <td>{c.address || "Not saved"}</td>
                      <td>{new Date(c.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!data.customers.length && (
                <EmptyState
                  title="No customers yet"
                  text="Registered customer profiles will appear here."
                />
              )}
            </div>
          )}
          {tab === "contacts" && (
            <div className="space-y-4">
              {data.contacts.length ? (
                data.contacts.map((c) => (
                  <div className="form-panel" key={c.id}>
                    <h3 className="font-bold">{c.name}</h3>
                    <p className="text-xs text-muted-foreground mt-2">
                      {c.email} · {new Date(c.created_at).toLocaleString()}
                    </p>
                    <p className="text-sm whitespace-pre-wrap mt-4 leading-7">{c.message}</p>
                  </div>
                ))
              ) : (
                <EmptyState
                  title="No enquiries yet"
                  text="Contact form messages are saved here for your team to review."
                />
              )}
            </div>
          )}
        </div>
      </section>
      <Dialog
        open={!!selected}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selected && (
            <>
              <DialogTitle>{selected.reference}</DialogTitle>
              <DialogDescription>
                {categoryFor(selected.category_slug)?.name} · {selected.service_date} at{" "}
                {selected.pickup_time.slice(0, 5)}
              </DialogDescription>
              <Status status={selected.status} />
              <dl className="form-grid text-sm mt-2">
                {Object.entries({
                  Customer: selected.customer_name,
                  Mobile: selected.phone,
                  ...(selected.email ? { Email: selected.email } : {}),
                  ...(selected.service_option ? { Option: selected.service_option } : {}),
                  ...Object.fromEntries(
                    (categoryFor(selected.category_slug)?.extras ?? []).flatMap((field) => {
                      const value = (selected.details as Record<string, string>)[field.name];
                      return value ? [[field.label, value]] : [];
                    }),
                  ),
                  Address: selected.pickup,
                  ...(selected.drop_location ? { "Drop location": selected.drop_location } : {}),
                  ...(selected.vehicle ? { Vehicle: selected.vehicle } : {}),
                  Requirements: selected.requirements || "None",
                }).map(([key, val]) => (
                  <div key={key}>
                    <dt className="text-xs text-muted-foreground mb-1">{key}</dt>
                    <dd className="break-words">{val}</dd>
                  </div>
                ))}
              </dl>
              {!closed(selected.status) && (
                <div className="flex flex-wrap gap-3 border-t border-border pt-5 mt-3">
                  {mode === "admin" ? (
                    <>
                      {["accepted", "rejected", "cancelled"].map((status) => (
                        <Button
                          variant={status === "accepted" ? "default" : "outline"}
                          size="sm"
                          key={status}
                          disabled={busy}
                          onClick={() =>
                            action(async () => {
                              await mutate({
                                data: {
                                  id: selected.id,
                                  status: status as "accepted" | "rejected" | "cancelled",
                                },
                              });
                              setSelected(null);
                            }, `Booking ${status}`)
                          }
                        >
                          {status === "accepted"
                            ? "Accept"
                            : status === "rejected"
                              ? "Reject"
                              : "Cancel"}
                        </Button>
                      ))}
                      <select
                        aria-label="Assign provider"
                        className="text-sm border border-border rounded-md p-2"
                        defaultValue=""
                        disabled={busy}
                        onChange={(e) => {
                          if (e.target.value)
                            action(async () => {
                              await mutate({
                                data: {
                                  id: selected.id,
                                  status: "assigned",
                                  providerId: e.target.value,
                                },
                              });
                              setSelected(null);
                            }, "Provider assigned");
                        }}
                      >
                        <option value="">Assign a provider…</option>
                        {data.providers
                          .filter(
                            (p) =>
                              p.approval === "approved" &&
                              p.available &&
                              p.category_slug === selected.category_slug,
                          )
                          .map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.business_name}
                            </option>
                          ))}
                      </select>
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={busy}
                        onClick={() =>
                          action(async () => {
                            await mutate({ data: { id: selected.id, status: "completed" } });
                            setSelected(null);
                          }, "Booking completed")
                        }
                      >
                        Mark completed
                      </Button>
                    </>
                  ) : mode === "provider" ? (
                    <Button
                      disabled={busy || !["assigned", "in_progress"].includes(selected.status)}
                      onClick={() =>
                        action(async () => {
                          await mutate({
                            data: {
                              id: selected.id,
                              status: selected.status === "assigned" ? "in_progress" : "completed",
                            },
                          });
                          setSelected(null);
                        }, "Job updated")
                      }
                    >
                      {selected.status === "assigned" ? "Start job" : "Complete job"}
                    </Button>
                  ) : (
                    ["pending", "accepted"].includes(selected.status) && (
                      <Button
                        variant="outline"
                        disabled={busy}
                        onClick={() => {
                          if (window.confirm("Cancel this booking request?"))
                            action(async () => {
                              await mutate({ data: { id: selected.id, status: "cancelled" } });
                              setSelected(null);
                            }, "Booking cancelled");
                        }}
                      >
                        Cancel request
                      </Button>
                    )
                  )}
                </div>
              )}
              {mode !== "provider" && <BookingMessages bookingId={selected.id} />}
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
function BookingMessages({ bookingId }: { bookingId: string }) {
  const { data } = useSuspenseQuery(messageOptions(bookingId));
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const send = useServerFn(sendMessage);
  const queryClient = useQueryClient();
  const { user } = useAccount();
  return (
    <div className="border-t border-border mt-5 pt-5">
      <h3 className="font-bold text-sm flex gap-2 items-center">
        <MessageSquare size={16} />
        Messages with Quick Service
      </h3>
      <div className="space-y-3 mt-4 max-h-56 overflow-y-auto">
        {data.length ? (
          data.map((m) => (
            <div
              key={m.id}
              className={`p-3 rounded-md text-sm ${m.sender_id === user?.id ? "bg-accent" : "bg-muted"}`}
            >
              <span className="text-[10px] font-semibold text-muted-foreground block mb-1">
                {m.sender_id === user?.id ? "You" : "Quick Service / Customer"} ·{" "}
                {new Date(m.created_at).toLocaleString()}
              </span>
              <p className="whitespace-pre-wrap break-words">{m.body}</p>
            </div>
          ))
        ) : (
          <p className="text-xs text-muted-foreground">No messages yet.</p>
        )}
      </div>
      <form
        className="flex gap-3 items-end mt-4"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!body.trim() || busy) return;
          setBusy(true);
          try {
            await send({ data: { bookingId, body } });
            setBody("");
            await queryClient.invalidateQueries({ queryKey: ["messages", bookingId] });
          } catch (err) {
            toast.error(errorMessage(err));
          } finally {
            setBusy(false);
          }
        }}
      >
        <div className="field flex-1">
          <label htmlFor="booking-message">Your message</label>
          <textarea
            className="!min-h-20"
            id="booking-message"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
            maxLength={2000}
          />
        </div>
        <Button
          type="submit"
          disabled={busy || !body.trim()}
          size="icon"
          title="Send message"
          aria-label="Send booking message"
        >
          <Send />
        </Button>
      </form>
    </div>
  );
}
