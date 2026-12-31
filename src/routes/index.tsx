import { createFileRoute } from "@tanstack/react-router";
import { heroUrl, categories, pageHead } from "@/lib/catalog";
import { ServiceExplorer, SectionHeading } from "@/components/marketplace";
import { useT } from "@/lib/i18n";
import { TownPhotos } from "@/components/town";
import { Hero } from "@/components/home/hero";
import { BookingFlow, ClosingCards, GuideCards } from "@/components/home/sections";
import { AreaSection, FaqSection } from "@/components/home-sections";
import { Gallery, Testimonials } from "@/components/business-sections";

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

function Index() {
  const t = useT();

  return (
    <div className="home-page">
      <Hero />
      <section className="section">
        <div className="container-site">
          <SectionHeading
            title="Everything we cover"
            description={t(
              "{n} service categories, from a 1,000-litre water tanker to a full wedding setup.",
              { n: categories.length },
            )}
            all
          />
          <ServiceExplorer categories={categories} />
        </div>
      </section>
      <BookingFlow />
      <TownPhotos />
      <Gallery />
      <Testimonials />
      <GuideCards />
      <FaqSection />
      <AreaSection />
      <ClosingCards />
    </div>
  );
}
