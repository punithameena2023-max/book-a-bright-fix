import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, ShieldCheck, MapPin, Clock3, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageTitle } from "@/components/marketplace";
import { categoryFor, localServices, pageHead } from "@/lib/catalog";
import { catalogOptions } from "@/lib/queries";
export const Route = createFileRoute("/services_/$category")({
  loader: async ({ params, context }) => {
    const catalog = await context.queryClient.ensureQueryData(catalogOptions);
    const category = categoryFor(params.category);
    if (!category || !catalog.categories.some((c) => c.slug === category.slug)) throw notFound();
    return category;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.name ?? "Service unavailable",
      loaderData?.description ?? "Explore local services with Quick Service.",
      loaderData?.image,
    ),
  component: ServiceDetail,
});
function ServiceDetail() {
  const category = Route.useLoaderData();
  useSuspenseQuery(catalogOptions);
  return (
    <>
      <PageTitle
        title={category.name}
        description={category.description}
        kicker="LOCAL HELP. EXPERT HANDS."
      />
      <section className="section">
        <div className="container-site">
          {category.slug === "local" ? (
            <>
              <div className="section-heading">
                <div>
                  <h2>Choose your local service</h2>
                  <p>Every request is reviewed and matched with an approved local professional.</p>
                </div>
              </div>
              <div className="category-grid">
                {localServices.map((sv) => (
                  <Link
                    key={sv.name}
                    to="/book/$category"
                    params={{ category: "local" }}
                    search={{ service: sv.name }}
                    className="service-card"
                  >
                    <img src={sv.image} alt={sv.name} loading="lazy" />
                    <div className="service-card-body">
                      <h3>{sv.name}</h3>
                      <p>{sv.description}</p>
                      <div className="service-card-arrow">
                        Book this service
                        <ArrowUpRight size={16} />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          ) : (
            <div className="grid md:grid-cols-[1fr_1.2fr] gap-10">
              <img
                src={category.image}
                alt={category.name}
                className="w-full aspect-[4/3] object-cover rounded-lg"
              />
              <div>
                <h2 className="text-2xl font-extrabold mb-2">{category.optionLabel}</h2>
                <p className="text-xs text-muted-foreground mb-4">
                  {category.note ?? "Price and availability are confirmed after we review your request."}
                </p>
                {category.groups.map((g) => (
                  <div key={g.label} className="mb-5">
                    {category.groups.length > 1 && (
                      <h3 className="text-xs font-semibold text-primary uppercase tracking-wide mt-4">{g.label}</h3>
                    )}
                    {g.options.map((service) => (
                      <div
                        key={service}
                        className="flex justify-between items-center gap-4 border-b border-border py-3"
                      >
                        <h4 className="text-sm font-semibold min-w-0">{service}</h4>
                        <Button asChild variant="outline" size="sm" className="shrink-0">
                          <Link
                            to="/book/$category"
                            params={{ category: category.slug }}
                            search={{ service: category.multi ? "" : service }}
                          >
                            {category.multi ? "Select" : "Book"}
                            <ArrowRight />
                          </Link>
                        </Button>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="mt-12 grid md:grid-cols-3 gap-6 border-y border-border py-7">
            {[
              {
                icon: ShieldCheck,
                title: "Reviewed local professionals",
                text: "Providers must be approved before receiving jobs.",
              },
              {
                icon: Clock3,
                title: "Your schedule comes first",
                text: "Tell us your preferred date and time.",
              },
              {
                icon: MapPin,
                title: "Right here in Aruppukkottai",
                text: "Local service, with a personal touch.",
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-3">
                <item.icon size={22} className="text-primary shrink-0" />
                <div>
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <p className="text-xs leading-6 text-muted-foreground mt-1">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
