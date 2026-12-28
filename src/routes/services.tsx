import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Search, ArrowRight } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { PageTitle, ServiceExplorer, EmptyState } from "@/components/marketplace";
import { allOptions, categories, pageHead } from "@/lib/catalog";
import { useT } from "@/lib/i18n";
export const Route = createFileRoute("/services")({
  validateSearch: z.object({ q: z.string().max(100).optional().default("") }),
  head: () =>
    pageHead(
      "Explore Local Services",
      "Water supply, travel, autos, goods vehicles, heavy equipment, wedding services and local professionals in Aruppukkottai.",
      undefined,
      "/services",
    ),
  component: Services,
});
function Services() {
  const { q } = Route.useSearch();
  const t = useT();
  const [search, setSearch] = useState(q);
  const navigate = useNavigate();
  const filtered = categories.filter(
    (c) =>
      
      `${c.name} ${c.description} ${allOptions(c).join(" ")}`.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <>
      <PageTitle
        title="A service for every part of your day."
        description="Local expertise, a little closer to home. Find the right help in Aruppukkottai."
        kicker="EXPLORE OUR SERVICES"
      />
      <section className="section">
        <div className="container-site">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              navigate({ to: "/services", search: { q: search } });
            }}
            className="flex items-center gap-3 max-w-xl mb-8"
          >
            <div className="field flex-1">
              <input
                aria-label="Search all services"
                placeholder={t("Search for a service…")}
                value={search}
                maxLength={100}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Button type="submit">
              <Search />
              {t("Search")}
            </Button>
          </form>
          <div className="flex justify-between mb-6 text-sm text-muted-foreground">
            <span>
              {t("{n} services", { n: filtered.length })}{q ? ` · “${q}”` : ""}
            </span>
            <span className="hidden sm:block">{t("Aruppukkottai, Tamil Nadu")}</span>
          </div>
          {filtered.length ? (
            <ServiceExplorer categories={filtered} />
          ) : (
            <EmptyState
              title="Let's try another search"
              text="We couldn't find a matching service. Browse all services or tell us what you need."
              action={
                <Button asChild>
                  <Link to="/services" search={{ q: "" }}>
                    {t("All services")}
                    <ArrowRight />
                  </Link>
                </Button>
              }
            />
          )}
        </div>
      </section>
    </>
  );
}
