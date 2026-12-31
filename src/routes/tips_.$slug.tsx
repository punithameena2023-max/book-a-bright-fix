import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GuideList } from "@/components/content-sections";
import { PageTitle } from "@/components/layout/page-hero";
import { pageHead } from "@/lib/catalog";
import { tips } from "@/lib/content";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/tips_/$slug")({
  loader: ({ params }) => {
    const tip = tips.find((item) => item.slug === params.slug);
    if (!tip) throw notFound();
    return tip;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.title ?? "Guide",
      loaderData?.summary ?? "Guides from Quick Service.",
      loaderData?.image,
      loaderData ? `/tips/${loaderData.slug}` : "/tips",
    ),
  component: TipPage,
});

function TipPage() {
  const tip = Route.useLoaderData();
  const t = useT();
  return (
    <>
      <PageTitle
        title={tip.title}
        description={tip.summary}
        kicker="Guides"
        image={tip.image}
        crumb={{ to: "/tips", label: "All guides" }}
      />
      <section className="section">
        <article className="container-site max-w-3xl">
          <div className="paper prose-content mb-10">
            {tip.sections.map((section) => (
              <section key={section.heading}>
                <h2>{t(section.heading)}</h2>
                <p>{t(section.text)}</p>
              </section>
            ))}
            <Button asChild size="lg" className="mt-8 h-12 px-6 text-base">
              <Link to="/services/$category" params={{ category: tip.category }}>
                {t("Book this service")}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <GuideList />
        </article>
      </section>
    </>
  );
}
