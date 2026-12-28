import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroUrl, categories, pageHead } from "@/lib/catalog";
import { ServiceExplorer, SectionHeading, Steps } from "@/components/marketplace";
import {
  AreaSection,
  FaqSection,
  FeedbackSection,
  GuidesSection,
  ShowcaseSection,
  TrustSection,
} from "@/components/home-sections";
import { Gallery, Testimonials } from "@/components/business-sections";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Local services in Aruppukkottai",
      "Book water tankers, cars and vans, tractors, goods vehicles, wedding services and local tradespeople in Aruppukkottai from one page.",
      heroUrl,
      "/",
    ),
  component: Index,
});

const JUMP_LINKS: [string, string][] = [
  ["Water supply", "water"],
  ["Car, van & bus", "travel"],
  ["Tractor service", "tractor"],
  ["Acting drivers", "acting-drivers"],
];

function Index() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const t = useT();

  return (
    <>
      <section className="hero">
        <img
          className="hero-bg"
          src={heroUrl}
          alt="A local service professional showing a booking on a tablet to a customer at her home"
          width={1672}
          height={941}
          fetchPriority="high"
        />
        <div className="container-site hero-inner">
          <div className="hero-content fade-in">
            <p className="kicker">{t("Aruppukkottai, Tamil Nadu")}</p>

            <h1>
              {t("Local help for the whole town,")} <mark>{t("booked from one page.")}</mark>
            </h1>

            <p className="hero-lede">
              {t("Water tankers, cars and vans, tractors, wedding crews, mechanics. Tell us what you need and when. Our team reviews it and sends an approved local provider.")}
            </p>

            <form
              className="hero-search"
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                navigate({ to: "/services", search: { q: search.trim() } });
              }}
            >
              <input
                type="search"
                aria-label="Search services"
                placeholder={t("What do you need? e.g. tanker, taxi, painter")}
                maxLength={100}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <Button type="submit" className="bg-warm text-foreground hover:bg-warm/90">
                <Search aria-hidden="true" />
                {t("Search")}
              </Button>
            </form>

            <p className="hero-quick">
              <span>{t("Jump to")}</span>
              {JUMP_LINKS.map(([name, slug]) => (
                <Link key={slug} to="/services/$category" params={{ category: slug }}>
                  {t(name)}
                </Link>
              ))}
            </p>

            <p className="hero-call">
              {t("Prefer to talk? Call")}{" "}
              <a className="text-link" href="tel:+919080685844">
                +91 90806 85844
              </a>
              .
            </p>
          </div>

        </div>
      </section>

      <section className="section">
        <div className="container-site">
          <SectionHeading
            title="Everything we cover"
            description={t("{n} service categories, from a 1,000-litre water tanker to a full wedding setup.", { n: categories.length })}
            all
          />

          <ServiceExplorer categories={categories} />
        </div>
      </section>

      <section className="section steps">
        <div className="container-site">
          <SectionHeading
            title="How a booking works"
            description="Three steps, and you can follow the request from your account."
          />
          <Steps />
        </div>
      </section>

      <TrustSection />
      <ShowcaseSection />
      <Gallery />
      <Testimonials />
      <GuidesSection />
      <FaqSection />
      <AreaSection />
      <FeedbackSection />

      <section className="section provider-band">
        <div className="container-site provider-band-inner">
          <h2>{t("Run a local service? Get listed.")}</h2>
          <div>
            <p>
              {t("We are onboarding our first providers in Aruppukkottai. Apply, and our team will review your details before you take any jobs.")}
            </p>
            <Button asChild size="lg" className="mt-7 h-12 bg-background px-6 text-base text-foreground hover:bg-warm">
              <Link to="/provider">
                {t("Apply as a provider")}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
