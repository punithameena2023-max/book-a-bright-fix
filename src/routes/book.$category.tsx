import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState, useRef } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { ArrowRight, CheckCircle2, ClipboardCheck, MapPin, ShieldCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageTitle, Field } from "@/components/marketplace";
import { categoryFor, pageHead, vehicles } from "@/lib/catalog";
import { catalogOptions, workspaceOptions } from "@/lib/queries";
import { useAccount } from "@/lib/session";
import { submitBooking } from "@/lib/marketplace.functions";
import { bookingSchema, errorMessage, indiaToday, type BookingInput } from "@/lib/validation";
export const Route = createFileRoute("/book/$category")({
  validateSearch: z.object({
    vehicle: z.string().max(50).optional().default(""),
    service: z.string().max(100).optional().default(""),
  }),
  loader: async ({ params, context }) => {
    const c = categoryFor(params.category);
    const catalog = await context.queryClient.ensureQueryData(catalogOptions);
    if (!c || !catalog.categories.some((row) => row.slug === c.slug)) throw notFound();
    return c;
  },
  head: ({ loaderData }) =>
    pageHead(
      `Book ${loaderData?.name ?? "a Service"}`,
      "Request a local service in Aruppukkottai. Review your details and receive a unique booking reference.",
    ),
  component: Book,
});
function Book() {
  const category = Route.useLoaderData();
  const search = Route.useSearch();
  const { user } = useAccount();
  const [vehicle, setVehicle] = useState(
    vehicles.some((v) => v.name === search.vehicle) ? search.vehicle : "",
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [review, setReview] = useState<BookingInput | null>(null);
  const [draft, setDraft] = useState<BookingInput | null>(null);
  const [confirmed, setConfirmed] = useState<{ reference: string; id: string } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const requestKey = useRef<string | null>(null);
  const { data: workspace } = useQuery({ ...workspaceOptions(), enabled: !!user });
  const queryClient = useQueryClient();
  const submit = useServerFn(submitBooking);
  function useSaved() {
    const form = formRef.current;
    if (!form || !workspace?.profile) return;
    for (const [name, value] of Object.entries({
      customer_name: workspace.profile.full_name,
      phone: workspace.profile.phone,
      email: user?.email ?? "",
      pickup: workspace.profile.address,
    })) {
      const input = form.elements.namedItem(name);
      if (input instanceof HTMLInputElement) input.value = value;
    }
  }
  async function confirm() {
    if (!review || busy) return;
    setBusy(true);
    setError("");
    try {
      const result = await submit({ data: bookingSchema.parse(review) });
      setConfirmed({ reference: result.reference, id: result.id });
      queryClient.invalidateQueries({ queryKey: ["workspace"] });
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }
  if (confirmed)
    return (
      <>
        <PageTitle title="You're one step closer to getting it done." kicker="REQUEST RECEIVED" />
        <section className="section">
          <div className="container-site max-w-2xl text-center">
            <CheckCircle2 className="text-primary mx-auto" size={56} />
            <h2 className="text-2xl font-bold mt-6">Your booking request is saved.</h2>
            <p className="text-sm text-muted-foreground mt-3">
              Our team will review availability and your requirements.
            </p>
            <div className="my-7 py-6 border-y border-border">
              <p className="text-xs text-muted-foreground">YOUR BOOKING REFERENCE</p>
              <strong className="text-2xl font-extrabold block mt-2">{confirmed.reference}</strong>
            </div>
            <p className="notice mb-7">
              Your request is pending review, not yet a confirmed appointment. Track updates and
              message our team in your account.
            </p>
            <Button asChild>
              <Link to="/dashboard">
                View my bookings
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </section>
      </>
    );
  return (
    <>
      <PageTitle
        title={`Book ${category.name}`}
        description="A few details now. A little less on your to-do list."
        kicker="YOUR SERVICE REQUEST"
      />
      <section className="section">
        <div className="container-site grid grid-cols-[1fr_340px] gap-8 booking-layout">
          <div>
            {!user && (
              <div className="notice mb-6">
                You can explore the form below.{" "}
                <Link to="/auth" search={{ mode: "login" }} className="underline font-bold">
                  Log in
                </Link>{" "}
                or{" "}
                <Link to="/auth" search={{ mode: "signup" }} className="underline font-bold">
                  create an account
                </Link>{" "}
                to submit your booking.
              </div>
            )}
            {review ? (
              <div className="form-panel">
                <div className="flex items-center gap-3">
                  <ClipboardCheck className="text-primary" />
                  <h2 className="text-xl font-bold">One last look before we send it.</h2>
                </div>
                <dl className="form-grid text-sm mt-7">
                  {Object.entries({
                    Service: category.name,
                    Name: review.customer_name,
                    Mobile: review.phone,
                    Email: review.email,
                    [category.slug === "taxi" ? "Pickup" : "Service address"]: review.pickup,
                    ...(category.slug === "taxi"
                      ? { "Drop location": review.drop_location, Vehicle: review.vehicle }
                      : {}),
                    Date: review.service_date,
                    Time: review.pickup_time,
                    Requirements: review.requirements || "None",
                  }).map(([key, value]) => (
                    <div key={key}>
                      <dt className="text-xs text-muted-foreground mb-1">{key}</dt>
                      <dd className="break-words">{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="text-xs text-muted-foreground leading-6 mt-7">
                  Availability and the quote will be confirmed by our team. No payment is taken now.
                </p>
                {error && (
                  <div role="alert" className="alert-error mt-5">
                    {error}
                  </div>
                )}
                <div className="flex gap-3 mt-6">
                  <Button disabled={busy} onClick={confirm}>
                    {busy ? "Submitting…" : "Confirm booking request"}
                    <ArrowRight />
                  </Button>
                  <Button variant="outline" disabled={busy} onClick={() => setReview(null)}>
                    Edit details
                  </Button>
                </div>
              </div>
            ) : (
              <form
                ref={formRef}
                className="form-panel"
                onSubmit={(e) => {
                  e.preventDefault();
                  setError("");
                  if (!user) {
                    setError("Please log in before submitting your booking.");
                    return;
                  }
                  try {
                    requestKey.current ??= crypto.randomUUID();
                    const input = bookingSchema.parse({
                      ...Object.fromEntries(new FormData(e.currentTarget)),
                      category_slug: category.slug,
                      vehicle,
                      request_key: requestKey.current,
                    });
                    setDraft(input);
                    setReview(input);
                  } catch (err) {
                    setError(errorMessage(err));
                  }
                }}
              >
                {category.slug === "taxi" && (
                  <>
                    <h2 className="text-lg font-bold mb-5">Choose your ride</h2>
                    <div className="grid grid-cols-2 gap-4 mb-7">
                      {vehicles.map((v) => (
                        <Button
                          type="button"
                          key={v.name}
                          className="vehicle-card"
                          data-selected={vehicle === v.name}
                          onClick={() => setVehicle(v.name)}
                        >
                          <img src={v.image} alt={`${v.name} representative vehicle`} loading="lazy" />
                          <div className="vehicle-info">
                            <h3 className="font-bold text-sm">{v.name}</h3>
                            <span className="flex items-center gap-2 text-xs text-muted-foreground mt-2">
                              <Users size={15} />
                              {v.seats} seats
                              {vehicle === v.name && (
                                <CheckCircle2 size={17} className="text-primary ml-auto" />
                              )}
                            </span>
                          </div>
                        </Button>
                      ))}
                    </div>
                  </>
                )}
                <div className="flex items-center justify-between gap-3 mb-6">
                  <h2 className="text-lg font-bold">Your details</h2>
                  {workspace && (
                    <Button variant="outline" size="sm" type="button" onClick={useSaved}>
                      Use saved details
                    </Button>
                  )}
                </div>
                <div className="form-grid">
                  <Field
                    label="Full name"
                    name="customer_name"
                    required
                    defaultValue={draft?.customer_name ?? ""}
                  />
                  <Field
                    label="Mobile number"
                    name="phone"
                    required
                    type="tel"
                    maxLength={16}
                    defaultValue={draft?.phone ?? ""}
                  />
                  <div className="wide">
                    <Field
                      label="Email address"
                      name="email"
                      required
                      type="email"
                      maxLength={255}
                      defaultValue={draft?.email ?? user?.email ?? ""}
                    />
                  </div>
                  <div className="wide">
                    <Field
                      label={category.slug === "taxi" ? "Pickup location" : "Service address"}
                      name="pickup"
                      required
                      maxLength={500}
                      defaultValue={draft?.pickup ?? ""}
                    />
                  </div>
                  {category.slug === "taxi" && (
                    <div className="wide">
                      <Field
                        label="Drop location"
                        name="drop_location"
                        required
                        maxLength={500}
                        defaultValue={draft?.drop_location ?? ""}
                      />
                    </div>
                  )}
                  <Field
                    label={category.slug === "taxi" ? "Travel date" : "Preferred date"}
                    name="service_date"
                    required
                    type="date"
                    min={indiaToday()}
                    defaultValue={draft?.service_date ?? ""}
                  />
                  <Field
                    label={category.slug === "taxi" ? "Pickup time" : "Preferred time"}
                    name="pickup_time"
                    required
                    type="time"
                    defaultValue={draft?.pickup_time ?? ""}
                  />
                  <div className="wide field">
                    <label htmlFor="requirements">Additional requirements</label>
                    <textarea
                      id="requirements"
                      name="requirements"
                      maxLength={2000}
                      defaultValue={draft?.requirements ?? search.service}
                      placeholder="Anything you'd like us to know?"
                    />
                  </div>
                </div>
                {error && (
                  <div role="alert" className="alert-error mt-5">
                    {error}
                  </div>
                )}
                <Button type="submit" className="h-11 mt-6">
                  Review booking
                  <ArrowRight />
                </Button>
              </form>
            )}
          </div>
          <aside>
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-48 object-cover rounded-lg"
            />
            <h2 className="font-bold text-xl mt-5">{category.name}</h2>
            <p className="text-sm text-muted-foreground leading-7 mt-2">{category.description}</p>
            <div className="mt-5 flex gap-2 text-sm items-center">
              <MapPin size={17} className="text-primary" />
              Aruppukkottai, Tamil Nadu
            </div>
            <div className="border-t border-border mt-6 pt-6">
              <div className="flex gap-2 items-center text-sm font-semibold">
                <ShieldCheck size={18} className="text-primary" />A request, without the pressure.
              </div>
              <p className="text-xs text-muted-foreground leading-6 mt-3">
                Your request goes to our team. We'll confirm the provider, availability and quote
                before your service.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
