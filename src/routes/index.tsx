import { createFileRoute } from "@tanstack/react-router";
import { heroUrl, categories, pageHead } from "@/lib/catalog";
import { ServiceExplorer, SectionHeading } from "@/components/marketplace";
import { useT } from "@/lib/i18n";
import { Hero } from "@/components/home/hero";
import { Ticker } from "@/components/home/ticker";
import { WaterPicker } from "@/components/home/water-picker";
import { Journey } from "@/components/home/journey";
import { Street } from "@/components/home/street";
import { Visit } from "@/components/home/visit";
import { ClosingCards, GuideCards } from "@/components/home/sections";
import { FaqSection } from "@/components/content-sections";
import { Gallery, Testimonials } from "@/components/business-sections";
import { ServiceDirectory } from "@/components/service-seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Local Services in Aruppukottai",
      "Water tanker, travels, auto, JCB, tractor, septic tank cleaning, borewell drilling, photographers and plumbers in Aruppukottai. Call +91 90806 85844.",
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
      <Ticker />
      <WaterPicker />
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
      <Journey />
      <Street />
      <Gallery />
      <Testimonials />
      <GuideCards />
      <ServiceDirectory />
      <FaqSection />
      <Visit />
      <ClosingCards />
    </div>
  );
}
