
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState, useRef } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageTitle, Field } from "@/components/marketplace";
import { categoryFor, pageHead, type Category, type ExtraField } from "@/lib/catalog";
import { OutageNotice } from "@/components/outage-notice";
import { useBackendDown } from "@/lib/backend";
import { business } from "@/lib/business";
import { useT } from "@/lib/i18n";
import { workspaceOptions } from "@/lib/queries";
import { useAccount } from "@/lib/session";
import { submitBooking } from "@/lib/marketplace.functions";
import {
  bookingSchema,
  errorMessage,
  indiaToday,
  type BookingInput,
} from "@/lib/validation";

export const Route = createFileRoute("/book/$category")({
  validateSearch: z.object({
    service: z.string().max(100).optional().default(""),
  }),

  loader: async ({ params }) => {
    const category = categoryFor(params.category);

    if (!category) {
      throw notFound();
    }

    return category;
  },

  head: ({ loaderData }) =>
    pageHead(
      `Book ${loaderData?.name ?? "a Service"}`,
      "Request a local service in Aruppukkottai. Review your details and receive a unique booking reference.",
    ),

  component: Book,
});

// Generate a valid UUID v4 even when randomUUID is unavailable.
function generateRequestKey(): string {
  const cryptoApi = globalThis.crypto;

  if (typeof cryptoApi?.randomUUID === "function") {
    return cryptoApi.randomUUID();
  }

  const bytes = new Uint8Array(16);

  if (typeof cryptoApi?.getRandomValues === "function") {
    cryptoApi.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }

  // Safely read indexed bytes for TypeScript.
  const byte6 = bytes[6] ?? 0;
  const byte8 = bytes[8] ?? 0;

  bytes[6] = (byte6 & 0x0f) | 0x40;
  bytes[8] = (byte8 & 0x3f) | 0x80;

  const hex = Array.from(bytes, (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("");

  return [
    hex.slice(0, 8),
    hex.slice(8, 12),
    hex.slice(12, 16),
    hex.slice(16, 20),
    hex.slice(20, 32),
  ].join("-");
}

function bookingSummary(category: Category, input: BookingInput): [string, string][] {
  const rows = {
    Service: category.name,
    [category.optionLabel]: input.service_option,
    Name: input.customer_name,
    Mobile: input.phone,
    Email: input.email,
    [category.locationLabel]: input.pickup,
    ...(category.dropLabel ? { [category.dropLabel]: input.drop_location } : {}),
    ...Object.fromEntries(
      category.extras
        .filter((field) => input.details?.[field.name])
        .map((field) => [field.label, input.details?.[field.name] ?? ""]),
    ),
    Date: input.service_date,
    [category.timeLabel ?? "Preferred time"]: input.pickup_time,
    "Additional notes": input.requirements || "None",
  };
  return Object.entries(rows).map(([label, value]) => [label, String(value ?? "")]);
}

function Book() {
  const category = Route.useLoaderData();
  const t = useT();
  const down = useBackendDown();
  const [sentOnWhatsApp, setSentOnWhatsApp] = useState(false);
  const search = Route.useSearch();
  const { user } = useAccount();

  const initialService = category.groups.some((group) =>
    group.options.includes(search.service),
  )
    ? search.service
    : "";

  const [chosen, setChosen] = useState<string[]>(
    initialService ? [initialService] : [],
  );

  function toggle(option: string) {
    setChosen((previous) =>
      category.multi
        ? previous.includes(option)
          ? previous.filter((item) => item !== option)
          : [...previous, option]
        : [option],
    );
  }

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [review, setReview] = useState<BookingInput | null>(null);
  const [draft, setDraft] = useState<BookingInput | null>(null);

  const [confirmed, setConfirmed] = useState<{
    reference: string;
    id: string;
  } | null>(null);

  const formRef = useRef<HTMLFormElement>(null);
  const requestKey = useRef<string | null>(null);

  const { data: workspace } = useQuery({
    ...workspaceOptions(),
    enabled: !!user,
  });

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

      if (input instanceof HTMLInputElement) {
        input.value = value;
      }
    }
  }

  async function confirm() {
    if (!review || busy) return;

    setBusy(true);
    setError("");

    try {
      const result = await submit({
        data: bookingSchema.parse(review),
      });

      setConfirmed({
        reference: result.reference,
        id: result.id,
      });

      queryClient.invalidateQueries({
        queryKey: ["workspace"],
      });
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  if (confirmed) {
    return (
      <>
        <PageTitle
          title="You're one step closer to getting it done."
          kicker="REQUEST RECEIVED"
        />

        <section className="section">
          <div className="container-site max-w-2xl text-center">
            <CheckCircle2 className="text-primary mx-auto" size={56} />

            <h2 className="text-2xl font-bold mt-6">
              {t("Your booking request is saved.")}
            </h2>

            <p className="text-sm text-muted-foreground mt-3">
              {t("Our team will review availability and your requirements.")}
            </p>

            <div className="my-7 py-6 border-y border-border">
              <p className="text-xs text-muted-foreground">
                {t("YOUR BOOKING REFERENCE")}
              </p>

              <strong className="text-2xl font-extrabold block mt-2">
                {confirmed.reference}
              </strong>
            </div>

            <p className="notice mb-7">
              {t("Your request is pending review, not yet a confirmed appointment. Track updates and message our team in your account.")}
            </p>

            <Button asChild>
              <Link to="/dashboard">
                {t("View my bookings")}
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageTitle
        title={t("Book {name}", { name: t(category.name) })}
        description="A few details now. A little less on your to-do list."
        kicker="YOUR SERVICE REQUEST"
      />

      <section className="section">
        <div className="container-site grid grid-cols-[1fr_340px] gap-8 booking-layout">
          <div>
            {down && (
              <OutageNotice
                className="mb-6"
                message="Fill in the form below and send it to our team on WhatsApp, or call us."
              />
            )}

            {!user && !down && (
              <div className="notice mb-6">
                {t("You can explore the form below.")}{" "}
                <Link
                  to="/auth"
                  search={{ mode: "login" }}
                  className="underline font-bold"
                >
                  {t("Log in")}
                </Link>{" "}
                {t("or")}{" "}
                <Link
                  to="/auth"
                  search={{ mode: "signup" }}
                  className="underline font-bold"
                >
                  {t("create an account")}
                </Link>{" "}
                {t("to submit your booking.")}
              </div>
            )}

            {review ? (
              <div className="form-panel">
                <div className="flex items-center gap-3">
                  <ClipboardCheck className="text-primary" />
                  <h2 className="text-xl font-bold">
                    {t("One last look before we send it.")}
                  </h2>
                </div>

                <dl className="form-grid text-sm mt-7">
                  {bookingSummary(category, review).map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-xs text-muted-foreground mb-1">{t(label)}</dt>
                      <dd className="break-words">
                        {label === "Service" || label === category.optionLabel || value === "None"
                          ? value.split(", ").map((part) => t(part)).join(", ")
                          : value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="text-xs text-muted-foreground leading-6 mt-7">
                  {t("Availability and the quote will be confirmed by our team. No payment is taken now.")}
                </p>

                {error && (
                  <div role="alert" className="alert-error mt-5">
                    {t(error)}
                  </div>
                )}

                <div className="flex gap-3 mt-6">
                  <Button disabled={busy} onClick={confirm}>
                    {t(busy ? "Submitting…" : "Confirm booking request")}
                    <ArrowRight />
                  </Button>

                  <Button
                    variant="outline"
                    disabled={busy}
                    onClick={() => setReview(null)}
                  >
                    {t("Edit details")}
                  </Button>
                </div>
              </div>
            ) : (
              <form
                ref={formRef}
                className="form-panel"
                onSubmit={(event) => {
                  event.preventDefault();
                  setError("");

                  if (!user && !down) {
                    setError(
                      "Please log in before submitting your booking.",
                    );
                    return;
                  }

                  if (chosen.length === 0) {
                    setError("Please select a service option.");
                    return;
                  }

                  try {
                    const formData = new FormData(event.currentTarget);

                    requestKey.current ??= generateRequestKey();

                    const input = bookingSchema.parse({
                      ...Object.fromEntries(
                        [...formData].filter(
                          ([key]) =>
                            !key.startsWith("x_") && key !== "opt",
                        ),
                      ),
                      category_slug: category.slug,
                      service_option: chosen.join(", "),
                      details: Object.fromEntries(
                        category.extras
                          .map((field) => [
                            field.name,
                            String(
                              formData.get(`x_${field.name}`) ?? "",
                            ).trim(),
                          ])
                          .filter(([, value]) => value),
                      ),
                      request_key: requestKey.current,
                    });

                    setDraft(input);

                    if (down) {
                      // No database to save to, so the request goes to the team directly.
                      const text = [
                        "Booking request from the website",
                        ...bookingSummary(category, input).map(
                          ([label, value]) => `${label}: ${value}`,
                        ),
                      ].join("\n");
                      window.open(
                        `${business.whatsappUrl}?text=${encodeURIComponent(text)}`,
                        "_blank",
                        "noopener",
                      );
                      setSentOnWhatsApp(true);
                      return;
                    }

                    setReview(input);
                  } catch (err) {
                    setError(errorMessage(err));
                  }
                }}
              >
                <h2 className="text-lg font-bold mb-1">
                  {t(category.optionLabel)}
                </h2>

                {category.note && (
                  <p className="text-xs text-muted-foreground mb-3">
                    {t(category.note)}
                  </p>
                )}

                {category.groups.map((group) => (
                  <fieldset key={group.label} className="mb-5">
                    {category.groups.length > 1 && (
                      <legend className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">
                        {t(group.label)}
                      </legend>
                    )}

                    <div className="option-grid">
                      {group.options.map((option) => (
                        <button
                          type="button"
                          key={option}
                          className="option-chip"
                          aria-pressed={chosen.includes(option)}
                          onClick={() => toggle(option)}
                        >
                          {chosen.includes(option) && (
                            <CheckCircle2 size={15} />
                          )}
                          {t(option)}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                ))}

                <div className="mb-7" />

                <div className="flex items-center justify-between gap-3 mb-6">
                  <h2 className="text-lg font-bold">{t("Your details")}</h2>

                  {workspace && (
                    <Button
                      variant="outline"
                      size="sm"
                      type="button"
                      onClick={useSaved}
                    >
                      {t("Use saved details")}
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
                      label={category.locationLabel}
                      name="pickup"
                      required
                      maxLength={500}
                      defaultValue={draft?.pickup ?? ""}
                    />
                  </div>

                  {category.dropLabel && (
                    <div className="wide">
                      <Field
                        label={category.dropLabel}
                        name="drop_location"
                        required
                        maxLength={500}
                        defaultValue={draft?.drop_location ?? ""}
                      />
                    </div>
                  )}

                  <Field
                    label="Date"
                    name="service_date"
                    required
                    type="date"
                    min={indiaToday()}
                    defaultValue={draft?.service_date ?? ""}
                  />

                  <Field
                    label={category.timeLabel ?? "Preferred time"}
                    name="pickup_time"
                    required
                    type="time"
                    defaultValue={draft?.pickup_time ?? ""}
                  />

                  {category.extras.map((field) => (
                    <ExtraInput
                      key={field.name}
                      field={field}
                      value={draft?.details?.[field.name] ?? ""}
                    />
                  ))}

                  <div className="wide field">
                    <label htmlFor="requirements">
                      {t("Additional notes")}
                    </label>

                    <textarea
                      id="requirements"
                      name="requirements"
                      maxLength={2000}
                      defaultValue={draft?.requirements ?? ""}
                      placeholder={t("Anything you'd like us to know?")}
                    />
                  </div>
                </div>

                {error && (
                  <div role="alert" className="alert-error mt-5">
                    {t(error)}
                  </div>
                )}

                <Button type="submit" className="h-11 mt-6">
                  {down && <MessageCircle />}
                  {t(down ? "Send request on WhatsApp" : "Review booking")}
                  {!down && <ArrowRight />}
                </Button>

                {down && sentOnWhatsApp && (
                  <p role="status" className="mt-3 text-sm font-semibold">
                    {t("WhatsApp opened with your details. Press send there to reach our team.")}
                  </p>
                )}
              </form>
            )}
          </div>

          <aside>
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-48 object-cover rounded-lg"
            />

            <h2 className="font-bold text-xl mt-5">
              {t(category.name)}
            </h2>

            <p className="text-sm text-muted-foreground leading-7 mt-2">
              {t(category.description)}
            </p>

            <div className="mt-5 flex gap-2 text-sm items-center">
              <MapPin size={17} className="text-primary" />
              {t("Aruppukkottai, Tamil Nadu")}
            </div>

            <div className="border-t border-border mt-6 pt-6">
              <div className="flex gap-2 items-center text-sm font-semibold">
                <ShieldCheck size={18} className="text-primary" />
                {t("A request, without the pressure.")}
              </div>

              <p className="text-xs text-muted-foreground leading-6 mt-3">
                {t("Your request goes to our team. We'll confirm the provider, availability and quote before your service.")}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function ExtraInput({
  field,
  value,
}: {
  field: ExtraField;
  value: string;
}) {
  const t = useT();
  const id = `x_${field.name}`;

  const label = (
    <label htmlFor={id}>
      {t(field.label)}
      {field.required && <span className="text-primary"> *</span>}
    </label>
  );

  if (field.type === "select") {
    return (
      <div className="field">
        {label}

        <select
          id={id}
          name={id}
          defaultValue={value}
          required={field.required}
        >
          {!field.required && !field.options?.includes("") && (
            <option value="">{t("Not specified")}</option>
          )}

          {field.required && <option value="">{t("Choose…")}</option>}

          {field.options?.map((option) => (
            <option key={option} value={option}>
              {t(option || "Prefer not to say")}
            </option>
          ))}
        </select>
      </div>
    );
  }

  if (field.type === "textarea") {
    return (
      <div className="wide field">
        {label}

        <textarea
          id={id}
          name={id}
          maxLength={500}
          defaultValue={value}
          required={field.required}
        />
      </div>
    );
  }

  return (
    <div className="field">
      {label}

      <input
        id={id}
        name={id}
        type={field.type === "number" ? "number" : "text"}
        min={field.type === "number" ? 1 : undefined}
        maxLength={500}
        defaultValue={value}
        required={field.required}
        placeholder={field.placeholder && t(field.placeholder)}
      />
    </div>
  );
}
