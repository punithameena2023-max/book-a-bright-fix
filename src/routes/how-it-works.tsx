import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { pageHead } from "@/lib/catalog";
import { PageTitle, Steps } from "@/components/marketplace";
import { Button } from "@/components/ui/button";
import { FaqSection, TrustSection } from "@/components/home-sections";
import { useT } from "@/lib/i18n";
export const Route = createFileRoute("/how-it-works")({
  head: () =>
    pageHead(
      "How It Works",
      "Choose a local service, submit your booking and follow its progress with Quick Service.",
      undefined,
      "/how-it-works",
    ),
  component: HowItWorks,
});
function HowItWorks() {
  const t = useT();
  return (
    <>
      <PageTitle
        title="A simpler way to get things done."
        description="A few details from you. A helping hand from your neighbourhood."
      />
      <section className="section">
        <div className="container-site">
          <Steps />
          <div className="mt-14 border-t border-border pt-9 max-w-2xl">
            <h2 className="text-xl font-bold">{t("What happens after you book?")}</h2>
            <p className="text-sm text-muted-foreground leading-8 mt-3">
              {t("Your request goes directly to our team for review. We confirm availability, discuss the scope and quote, and assign an approved professional. Your booking reference and status stay in your account. You can message our team there, too.")}
            </p>
            <p className="text-sm text-muted-foreground leading-8 mt-2">
              {t("A submitted request is not a confirmed appointment. Wait for an accepted status and the agreed details before making plans.")}
            </p>
            <Button asChild size="lg" className="mt-6">
              <Link to="/services" search={{ q: "" }}>
                {t("Find your service")}
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <TrustSection />
      <FaqSection />
    </>
  );
}
