import { createFileRoute, Link } from "@tanstack/react-router";
import { PageTitle } from "@/components/marketplace";
import { FeedbackSection } from "@/components/home-sections";
import { pageHead } from "@/lib/catalog";
import { tips } from "@/lib/content";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/tips")({
  head: () =>
    pageHead(
      "Guides to booking local services",
      "Plain advice on ordering tanker water, booking a vehicle and planning wedding services in Aruppukkottai.",
      undefined,
      "/tips",
    ),
  component: Tips,
});

function Tips() {
  const t = useT();
  return (
    <>
      <PageTitle title="Practical guides" description="Short, plain advice for booking local services." kicker="Guides" />
      <section className="section">
        <ul className="container-site grid gap-x-8 gap-y-12 md:grid-cols-3">
          {tips.map((tip) => (
            <li key={tip.slug}>
              <Link to="/tips/$slug" params={{ slug: tip.slug }} className="guide-card">
                <img src={tip.image} alt="" width={1040} height={585} loading="lazy" decoding="async" />
                <h2>{t(tip.title)}</h2>
                <p>{t(tip.summary)}</p>
                <span className="text-link">{t("Read guide")}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <FeedbackSection />
    </>
  );
}
