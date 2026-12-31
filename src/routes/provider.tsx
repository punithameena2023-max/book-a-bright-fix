import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Status } from "@/components/marketplace";
import { PageTitle } from "@/components/layout/page-hero";
import { pageHead, categories } from "@/lib/catalog";
import { useAccount } from "@/lib/session";
import { workspaceOptions } from "@/lib/queries";
import { applyProvider } from "@/lib/marketplace.functions";
import { providerSchema, errorMessage } from "@/lib/validation";
import { OutageNotice } from "@/components/layout/outage-notice";
import { useBackendDown } from "@/lib/backend";
import { useT } from "@/lib/i18n";
export const Route = createFileRoute("/provider")({
  head: () =>
    pageHead(
      "Register as a Provider in Aruppukottai",
      "Tanker, vehicle, tractor and JCB owners, plumbers, electricians and photographers in Aruppukottai: apply to get bookings.",
      undefined,
      "/provider",
    ),
  component: Provider,
});
const PROVIDER_STEPS = [
  { title: "Apply", text: "Tell us about your services from your account." },
  {
    title: "Our team reviews it",
    text: "We check each application before a provider becomes active.",
  },
  { title: "Take jobs", text: "Receive assigned bookings and update their progress." },
];

function Provider() {
  const t = useT();
  const down = useBackendDown();
  const { user } = useAccount();
  const { data } = useQuery({ ...workspaceOptions(), enabled: !!user });
  const queryClient = useQueryClient();
  const apply = useServerFn(applyProvider);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return (
    <>
      <PageTitle
        title="Your skills. Your community. Your next opportunity."
        description="Join Quick Service and help people in Aruppukottai get their everyday jobs done."
        kicker="FOR LOCAL PROFESSIONALS"
        image="/images/qs-painting.jpg"
        focus="50% 16%"
      />
      <section className="section pb-0">
        <ol className="container-site step-cards">
          {PROVIDER_STEPS.map((step, index) => (
            <li key={step.title} className="sign-card">
              <span aria-hidden="true">{index + 1}</span>
              <h3>{t(step.title)}</h3>
              <p>{t(step.text)}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="section">
        <div className="container-site grid md:grid-cols-[1fr_1.2fr] gap-12">
          <div>
            <ShieldCheck size={38} className="text-primary" />
            <h2 className="text-2xl font-bold mt-5">{t("Good work deserves to be found.")}</h2>
            <p className="text-sm leading-7 text-muted-foreground mt-4">
              {t(
                "Tell us about your services. Our team reviews each application before providers become active. Approved providers can receive assigned bookings and update their job progress.",
              )}
            </p>
            <p className="notice mt-6">
              {t(
                "Applications are reviewed by the Quick Service team. Signing up does not automatically approve a provider.",
              )}
            </p>
          </div>
          <div className="form-panel">
            {down ? (
              <OutageNotice message="Applications cannot be saved right now. Call or message us to apply." />
            ) : !user ? (
              <>
                <h2 className="text-xl font-bold">{t("Start with your account")}</h2>
                <p className="text-sm text-muted-foreground mt-3 leading-7">
                  {t("Create an account or log in to send your provider application.")}
                </p>
                <Button asChild className="mt-6">
                  <Link to="/auth" search={{ mode: "signup" }}>
                    {t("Create an account")}
                    <ArrowRight />
                  </Link>
                </Button>
              </>
            ) : data?.provider ? (
              <>
                <CheckCircle2 size={35} className="text-primary" />
                <h2 className="text-xl font-bold mt-4">{data.provider.business_name}</h2>
                <div className="mt-4">
                  <Status status={data.provider.approval} />
                </div>
                <p className="text-sm text-muted-foreground leading-7 mt-4">
                  {t(
                    data.provider.approval === "approved"
                      ? "Your application is approved. Open your workspace to manage assigned jobs."
                      : data.provider.approval === "pending"
                        ? "Your application is saved and awaiting review. Your status will update here."
                        : "Your application was not approved. Contact our team if you would like to discuss it.",
                  )}
                </p>
                <Button asChild className="mt-6">
                  <Link to="/jobs">
                    {t("Provider workspace")}
                    <ArrowRight />
                  </Link>
                </Button>
              </>
            ) : (
              <form
                className="space-y-5"
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (busy) return;
                  setBusy(true);
                  setError("");
                  try {
                    const input = providerSchema.parse({
                      ...Object.fromEntries(new FormData(e.currentTarget)),
                      city: "Aruppukottai",
                    });
                    await apply({ data: input });
                    await queryClient.invalidateQueries({ queryKey: ["workspace"] });
                  } catch (err) {
                    setError(errorMessage(err));
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                <h2 className="text-xl font-bold">{t("Tell us about your business")}</h2>
                <Field label="Business / professional name" name="business_name" required />
                <Field
                  label="Mobile number"
                  name="phone"
                  type="tel"
                  required
                  maxLength={16}
                  defaultValue={data?.profile.phone ?? ""}
                />
                <div className="field">
                  <label htmlFor="category_slug">{t("Service category")} *</label>
                  <select id="category_slug" name="category_slug" required>
                    {categories.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {t(c.name)}
                      </option>
                    ))}
                  </select>
                </div>
                <Field label="Service location" name="city" defaultValue="Aruppukottai" />
                <div className="field">
                  <label htmlFor="bio">{t("Experience and services")}</label>
                  <textarea name="bio" id="bio" maxLength={1000} />
                </div>
                {error && (
                  <div role="alert" className="alert-error">
                    {t(error)}
                  </div>
                )}
                <Button disabled={busy} type="submit">
                  {t(busy ? "Submitting…" : "Submit application")}
                  <ArrowRight />
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
