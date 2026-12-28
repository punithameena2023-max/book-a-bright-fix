import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GuideList } from "@/components/home-sections";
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
    <section className="section">
      <article className="container-site max-w-3xl">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/tips" className="text-link">
            {t("Guides")}
          </Link>
        </nav>
        <h1 className="mt-5 text-[clamp(32px,4.5vw,52px)] font-extrabold leading-[1.08] tracking-[-0.03em]">
          {t(tip.title)}
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">{t(tip.summary)}</p>
        <img
          src={tip.image}
          alt=""
          width={1040}
          height={585}
          className="mt-8 aspect-video w-full rounded-[14px] border border-border object-cover"
        />
        <div className="prose-content">
          {tip.sections.map((section) => (
            <section key={section.heading}>
              <h2>{t(section.heading)}</h2>
              <p>{t(section.text)}</p>
            </section>
          ))}
        </div>
        <Button asChild size="lg" className="mb-14 h-12 px-6 text-base">
          <Link to="/services/$category" params={{ category: tip.category }}>
            {t("Book this service")}
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
        <GuideList />
      </article>
    </section>
  );
}
