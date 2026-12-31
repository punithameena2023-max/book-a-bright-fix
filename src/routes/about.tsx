import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { pageHead, heroUrl } from "@/lib/catalog";
import { PageTitle } from "@/components/layout/page-hero";
import { ClosingCards } from "@/components/home/sections";
import { Street } from "@/components/home/street";
import { Visit } from "@/components/home/visit";
import { Button } from "@/components/ui/button";
import { ServiceAreas, Team } from "@/components/business-sections";
import { TrustSection } from "@/components/content-sections";
import { useT } from "@/lib/i18n";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Quick Service, Aruppukottai",
      "Quick Service is a local service booking team on Nethaji Street, Aruppukottai, Virudhunagar district. Call +91 90806 85844.",
      heroUrl,
      "/about",
    ),
  component: About,
});
function About() {
  const t = useT();
  return (
    <>
      <PageTitle
        title="Good service starts with good people."
        description="We're Quick Service. Born from a simple idea: everyday help should be easy to find, and closer to home."
        kicker="Our story"
        image="/images/optimized/quick-service-home.webp"
      />
      <section className="section">
        <div className="container-site">
          <div className="paper prose-content mb-10">
            <h2>{t("Aruppukottai first. Our community always.")}</h2>
            <p>
              {t(
                "Finding the right person for a repair, a clean home, or a ride shouldn't mean endless phone calls. Quick Service brings local service requests into one place, connecting customers with approved professionals through a team that cares.",
              )}
            </p>
            <p>
              {t(
                "We're beginning in Aruppukottai, Tamil Nadu, India. As our community grows, we'll bring the same care and local understanding to more towns and cities.",
              )}
            </p>
            <Button asChild className="mt-6">
              <Link to="/services" search={{ q: "" }}>
                {t("Explore services")}
                <ArrowRight />
              </Link>
            </Button>
          </div>
          <Team />
          <ServiceAreas />
        </div>
      </section>
      <Street />
      <TrustSection />
      <Visit />
      <ClosingCards />
    </>
  );
}
