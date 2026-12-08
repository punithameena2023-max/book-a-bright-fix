import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { pageHead } from "@/lib/catalog";
import { PageTitle, Steps } from "@/components/marketplace";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/how-it-works")({
  head: () =>
    pageHead(
      "How It Works",
      "Choose a local service, submit your booking and follow its progress with Quick Service.",
    ),
  component: HowItWorks,
});
function HowItWorks() {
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
            <h2 className="text-xl font-bold">What happens after you book?</h2>
            <p className="text-sm text-muted-foreground leading-8 mt-3">
              Your request goes directly to our team for review. We confirm availability, discuss
              the scope and quote, and assign an approved professional. Your booking reference and
              status stay in your account. You can message our team there, too.
            </p>
            <p className="text-sm text-muted-foreground leading-8 mt-2">
              A submitted request is not a confirmed appointment. Wait for an accepted status and
              the agreed details before making plans.
            </p>
            <Button asChild size="lg" className="mt-6">
              <Link to="/services" search={{ q: "" }}>
                Find your service
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
