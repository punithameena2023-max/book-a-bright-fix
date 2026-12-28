import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { pageHead, heroUrl } from "@/lib/catalog";
import { PageTitle } from "@/components/marketplace";
import { Button } from "@/components/ui/button";
import { ServiceAreas, Team } from "@/components/business-sections";
import { AreaSection, TrustSection } from "@/components/home-sections";
import { useT } from "@/lib/i18n";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Our Community",
      "Quick Service brings trusted local professionals and customers together in Aruppukkottai.",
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
      />
      <div className="container-site">
        <div className="prose-content">
          <h2>{t("Aruppukkottai first. Our community always.")}</h2>
          <p>
            {t("Finding the right person for a repair, a clean home, or a ride shouldn't mean endless phone calls. Quick Service brings local service requests into one place, connecting customers with approved professionals through a team that cares.")}
          </p>
          <p>
            {t("We're beginning in Aruppukkottai, Tamil Nadu, India. As our community grows, we'll bring the same care and local understanding to more towns and cities.")}
          </p>
        </div>
        <img
          src={heroUrl}
          alt="A service professional meeting a customer at home"
          width={1672}
          height={941}
          className="mb-14 aspect-[4/3] w-full max-w-3xl rounded-[14px] border border-border object-cover object-[100%_45%]"
        />
        <Team />
        <ServiceAreas />
        <Button asChild className="mb-12">
          <Link to="/services" search={{ q: "" }}>
            {t("Explore services")}
            <ArrowRight />
          </Link>
        </Button>
      </div>
      <TrustSection />
      <AreaSection />
    </>
  );
}
