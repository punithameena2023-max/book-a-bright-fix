import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { pageHead } from "@/lib/catalog";
import { PageTitle } from "@/components/layout/page-hero";
import { ClosingCards } from "@/components/home/sections";
import { Journey } from "@/components/home/journey";
import { Button } from "@/components/ui/button";
import { FaqSection } from "@/components/content-sections";
import { useT } from "@/lib/i18n";
export const Route = createFileRoute("/how-it-works")({
  head: () =>
    pageHead(
      "How to Book a Service in Aruppukottai",
      "Choose a water tanker, vehicle or tradesperson in Aruppukottai, send your request and get the quote before the work starts.",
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
        kicker="How It Works"
        image="/images/street/scene.webp"
      />
      <Journey link={false} />
      <section className="section">
        <div className="container-site">
          <div className="paper max-w-3xl mx-auto">
            <h2 className="text-xl font-bold">{t("What happens after you book?")}</h2>
            <p className="text-sm text-muted-foreground leading-7 mt-3">
              {t(
                "Your request goes directly to our team for review. We confirm availability, discuss the scope and quote, and assign an approved professional. Your booking reference and status stay in your account. You can message our team there, too.",
              )}
            </p>
            <p className="text-sm text-muted-foreground leading-7 mt-2">
              {t(
                "A submitted request is not a confirmed appointment. Wait for an accepted status and the agreed details before making plans.",
              )}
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
      <FaqSection />
      <ClosingCards />
    </>
  );
}
