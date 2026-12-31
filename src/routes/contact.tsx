import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Send, CheckCircle2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/marketplace";
import { PageTitle } from "@/components/layout/page-hero";
import { ContactDetails } from "@/components/business-sections";
import { Visit } from "@/components/home/visit";
import { pageHead } from "@/lib/catalog";
import { business } from "@/lib/business";
import { useT } from "@/lib/i18n";
import { contactSchema, errorMessage } from "@/lib/validation";
import { submitContact } from "@/lib/marketplace.functions";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact Number & Address, Aruppukottai",
      "Quick Service contact number: +91 90806 85844. 59/2 Nethaji Street, Aruppukottai 626101. Call or WhatsApp for any local service.",
      undefined,
      "/contact",
    ),
  component: Contact,
});
function Contact() {
  const t = useT();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const submit = useServerFn(submitContact);

  // Works without the server: opens WhatsApp with the form filled in.
  function sendOnWhatsApp() {
    const form = formRef.current;
    if (!form) return;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !message) {
      setError(t("Please write your name and message first."));
      return;
    }
    const text = `${message}\n\n- ${name}`;
    window.open(`${business.whatsappUrl}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  }

  return (
    <>
      <PageTitle
        title="Let's talk. We're here to help."
        description="A question, a suggestion, or a service you're looking for? We'd love to hear from you."
        kicker="GET IN TOUCH"
        image="/images/qs-electrician.jpg"
        focus="50% 10%"
      />
      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <ContactDetails />
            <h2 className="mt-10 text-lg font-semibold">{t("Questions about a booking?")}</h2>
            <p className="mt-2 max-w-[48ch] text-base leading-7 text-muted-foreground">
              {t(
                "Open your booking in My account to message our team and keep everything together.",
              )}
            </p>
          </div>
          <div className="form-panel">
            {sent ? (
              <div className="py-8 text-center" role="status">
                <CheckCircle2 className="text-primary mx-auto" size={40} />
                <h2 className="text-xl font-bold mt-5">{t("Your message is with our team.")}</h2>
                <p className="text-sm text-muted-foreground mt-3">
                  {t("Your request has been saved for Quick Service to review.")}
                </p>
                <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>
                  {t("Send another message")}
                </Button>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (busy) return;
                  setError("");
                  setBusy(true);
                  let input;
                  try {
                    input = contactSchema.parse(Object.fromEntries(new FormData(e.currentTarget)));
                  } catch (err) {
                    setError(errorMessage(err));
                    setBusy(false);
                    return;
                  }
                  try {
                    await submit({ data: input });
                    setSent(true);
                  } catch {
                    setError(
                      t(
                        "We could not save your message just now. Send it to us on WhatsApp instead.",
                      ),
                    );
                  } finally {
                    setBusy(false);
                  }
                }}
                className="space-y-5"
              >
                <h2 className="text-xl font-bold">{t("Send us a message")}</h2>
                <Field
                  label={t("Your name")}
                  name="name"
                  required
                  maxLength={100}
                  autoComplete="name"
                />
                <Field
                  label={t("Email address")}
                  name="email"
                  type="email"
                  required
                  maxLength={255}
                  autoComplete="email"
                />
                <div className="field">
                  <label htmlFor="message">
                    {t("How can we help?")} <span className="text-primary">*</span>
                  </label>
                  <textarea name="message" id="message" required maxLength={2000} />
                </div>
                {error && (
                  <div role="alert" className="alert-error">
                    {error}
                  </div>
                )}
                <div className="flex flex-wrap gap-3">
                  <Button disabled={busy} type="submit" className="h-11">
                    {t(busy ? "Sending…" : "Send message")}
                    <Send />
                  </Button>
                  <Button type="button" variant="outline" className="h-11" onClick={sendOnWhatsApp}>
                    <MessageCircle />
                    {t("Send on WhatsApp instead")}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground leading-6">
                  {t(
                    "Your details are used to respond to your request and aren't shared with other customers.",
                  )}
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
      <Visit />
    </>
  );
}
