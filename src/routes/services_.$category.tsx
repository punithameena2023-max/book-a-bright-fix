import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, ShieldCheck, MapPin, Clock3, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageTitle } from "@/components/marketplace";
import { categoryFor, pageHead, vehicles } from "@/lib/catalog";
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
          {category.slug === "taxi" ? (
            <>
              <div className="section-heading">
                <div>
                  <h2>Your journey. Your kind of ride.</h2>
                  <p>
                    Choose a vehicle, then share your travel details. Availability and fare are
                    confirmed by our team.
                  </p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {vehicles.map((v) => (
                  <Link
                    to="/book/$category"
                    params={{ category: category.slug }}
                    search={{ vehicle: v.name, service: "" }}
                    key={v.name}
                    className="service-card"
                  >
                    <img src={category.image} alt={`${v.name} travel category`} loading="lazy" />
                    <div className="p-5">
                      <h3>{v.name}</h3>
                      <span className="flex items-center gap-2 text-xs text-muted-foreground mt-3">
                        <Users size={15} />
                        {v.seats} seats · Air conditioned
                      </span>
                      <p>{v.description}</p>
                      <span className="service-card-arrow">
                        Select vehicle
                        <ArrowRight size={16} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                Vehicle images are representative. The assigned model and passenger capacity are
                confirmed before travel.
              </p>
            </>
          ) : (
            <div className="grid md:grid-cols-[1fr_1.2fr] gap-10">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-80 object-cover rounded-lg"
              />
              <div>
                <h2 className="text-2xl font-extrabold mb-5">What do you need a hand with?</h2>
                <div className="space-y-3">
                  {category.options.map((service) => (
                    <div
                      key={service}
                      className="flex justify-between items-center gap-4 border-b border-border py-4"
                    >
                      <div>
                        <h3 className="text-sm font-semibold">{service}</h3>
                        <p className="text-xs text-muted-foreground mt-1">
                          Quote confirmed after reviewing your request
                        </p>
                      </div>
                      <Button asChild variant="outline">
                        <Link
                          to="/book/$category"
                          params={{ category: category.slug }}
                          search={{ service, vehicle: "" }}
                        >
                          Book
                          <ArrowRight />
                        </Link>
                      </Button>
                    </div>
                  ))}
                </div>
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
