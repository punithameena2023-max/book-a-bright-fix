import { createFileRoute, Link } from "@tanstack/react-router";
import { PageTitle } from "@/components/layout/page-hero";
import { ClosingCards } from "@/components/home/sections";
import { pageHead } from "@/lib/catalog";
import { tips } from "@/lib/content";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/tips")({
  head: () =>
    pageHead(
      "Local Service Guides for Aruppukottai",
      "How much tanker water to order, what to tell us when booking a vehicle, and planning wedding services in Aruppukottai.",
      undefined,
      "/tips",
    ),
  component: Tips,
});

function Tips() {
  const t = useT();
  return (
    <>
      <PageTitle
        title="Practical guides"
        description="Short, plain advice for booking local services."
        kicker="Guides"
        image="/images/marriage-pandhal.jpg"
      />
      <section className="section">
        <ul className="container-site guide-cards">
          {tips.map((tip) => (
            <li key={tip.slug}>
              <Link to="/tips/$slug" params={{ slug: tip.slug }}>
                <img src={tip.image} alt="" width={520} height={325} loading="lazy" />
                <h3>{t(tip.title)}</h3>
                <p>{t(tip.summary)}</p>
                <span>{t("Read guide")}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <ClosingCards />
    </>
  );
}
