import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { MapPin, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageTitle, Field } from "@/components/marketplace";
import { pageHead } from "@/lib/catalog";
import { contactSchema, errorMessage } from "@/lib/validation";
import { submitContact } from "@/lib/marketplace.functions";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact Our Team",
      "Get in touch with the Quick Service team in Aruppukkottai about bookings, services or joining as a provider.",
    ),
  component: Contact,
});
function Contact() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const submit = useServerFn(submitContact);
  return (
    <>
      <PageTitle
        title="Let's talk. We're here to help."
        description="A question, a suggestion, or a service you're looking for? We'd love to hear from you."
        kicker="GET IN TOUCH"
      />
      <section className="section">
        <div className="container-site grid md:grid-cols-[1fr_1.4fr] gap-12">
          <div>
            <MapPin className="text-primary" size={30} />
            <h2 className="text-xl font-bold mt-4">Your neighbourhood. Our starting point.</h2>
            <p className="text-sm text-muted-foreground leading-7 mt-3">
              Aruppukkottai
              <br />
              Tamil Nadu, India
            </p>
            <h3 className="font-semibold mt-8">Questions about a booking?</h3>
            <p className="text-sm text-muted-foreground leading-7 mt-2">
              Open your booking in My account to message our team and keep everything together.
            </p>
          </div>
          <div className="form-panel">
            {sent ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="text-primary mx-auto" size={40} />
                <h2 className="text-xl font-bold mt-5">Your message is with our team.</h2>
                <p className="text-sm text-muted-foreground mt-3">
                  Your request has been saved for Quick Service to review.
                </p>
                <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>
                  Send another message
                </Button>
              </div>
            ) : (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (busy) return;
                  setError("");
                  setBusy(true);
                  try {
                    const input = contactSchema.parse(
                      Object.fromEntries(new FormData(e.currentTarget)),
                    );
                    await submit({ data: input });
                    setSent(true);
                  } catch (err) {
                    setError(errorMessage(err));
                  } finally {
                    setBusy(false);
                  }
                }}
                className="space-y-5"
              >
                <h2 className="text-xl font-bold">Send us a message</h2>
                <Field label="Your name" name="name" required maxLength={100} />
                <Field label="Email address" name="email" type="email" required maxLength={255} />
                <div className="field">
                  <label htmlFor="message">How can we help? *</label>
                  <textarea name="message" id="message" required maxLength={2000} />
                </div>
                {error && (
                  <div role="alert" className="alert-error">
                    {error}
                  </div>
                )}
                <Button disabled={busy} type="submit" className="h-11">
                  {busy ? "Sending…" : "Send message"}
                  <Send />
                </Button>
                <p className="text-xs text-muted-foreground leading-6">
                  Your details are used to respond to your request and aren't shared with other
                  customers.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
