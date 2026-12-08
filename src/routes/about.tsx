import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Handshake, ShieldCheck } from "lucide-react";
import { pageHead, heroUrl } from "@/lib/catalog";
import { PageTitle } from "@/components/marketplace";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Our Community",
      "Quick Service brings trusted local professionals and customers together in Aruppukkottai.",
      heroUrl,
    ),
  component: About,
});
function About() {
  return (
    <>
      <PageTitle
        title="Good service starts with good people."
        description="We're Quick Service. Born from a simple idea: everyday help should be easy to find, and closer to home."
        kicker="OUR STORY"
      />
      <div className="container-site">
        <div className="prose-content">
          <h2>Aruppukkottai first. Our community always.</h2>
          <p>
            Finding the right person for a repair, a clean home, or a ride shouldn't mean endless
            phone calls. Quick Service brings local service requests into one place, connecting
            customers with approved professionals through a team that cares.
          </p>
          <h2>Your Local Services, Just One Click Away.</h2>
          <p>
            We're beginning in Aruppukkottai, Tamil Nadu, India. As our community grows, we'll bring
            the same care and local understanding to more towns and cities.
          </p>
        </div>
        <img
          src={heroUrl}
          alt="A service professional meeting a customer at home"
          className="w-full h-80 object-cover rounded-lg mb-12"
        />
        <div className="grid md:grid-cols-3 gap-8 pb-12">
          {[
            {
              icon: MapPin,
              title: "Truly local",
              text: "Built around the people and needs of our town.",
            },
            {
              icon: ShieldCheck,
              title: "Trust comes first",
              text: "Providers are reviewed before they become active.",
            },
            {
              icon: Handshake,
              title: "A human connection",
              text: "A team to review your request and keep you informed.",
            },
          ].map((item) => (
            <div key={item.title}>
              <item.icon className="text-primary" />
              <h3 className="font-bold mt-4">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-7 mt-2">{item.text}</p>
            </div>
          ))}
        </div>
        <Button asChild className="mb-12">
          <Link to="/services" search={{ q: "" }}>
            Explore services
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </>
  );
}
