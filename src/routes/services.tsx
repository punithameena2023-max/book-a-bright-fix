import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Search, ArrowRight } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { PageTitle, ServiceCard, EmptyState } from "@/components/marketplace";
import { allOptions, categories, pageHead } from "@/lib/catalog";
import { catalogOptions } from "@/lib/queries";
export const Route = createFileRoute("/services")({
  validateSearch: z.object({ q: z.string().max(100).optional().default("") }),
  head: () =>
    pageHead(
      "Explore Local Services",
      "Water supply, travel, autos, goods vehicles, heavy equipment, wedding services and local professionals in Aruppukkottai.",
    ),
  loader: ({ context }) => context.queryClient.ensureQueryData(catalogOptions),
  component: Services,
});
function Services() {
  const { q } = Route.useSearch();
  const [search, setSearch] = useState(q);
  const navigate = useNavigate();
  const { data } = useSuspenseQuery(catalogOptions);
  const filtered = categories.filter(
    (c) =>
      data.categories.some((row) => row.slug === c.slug) &&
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
                placeholder="Search for a service…"
                value={search}
                maxLength={100}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Button type="submit">
              <Search />
              Search
            </Button>
          </form>
          <div className="flex justify-between mb-6 text-sm text-muted-foreground">
            <span>
              {filtered.length} services{q ? ` matching “${q}”` : ""}
            </span>
            <span className="hidden sm:block">Aruppukkottai, Tamil Nadu</span>
          </div>
          {filtered.length ? (
            <div className="category-grid">
              {filtered.map((c) => (
                <ServiceCard key={c.slug} category={c} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="Let's try another search"
              text="We couldn't find a matching service. Browse all services or tell us what you need."
              action={
                <Button asChild>
                  <Link to="/services" search={{ q: "" }}>
                    All services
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
