import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { categories, categoryFor, localServices, pageHead } from "@/lib/catalog";
import { business } from "@/lib/business";
import { serviceSeo } from "@/lib/seo";
import { ServiceAbout } from "@/components/service-seo";
import { CallBand, PageTitle } from "@/components/layout/page-hero";
import { ClosingCards } from "@/components/home/sections";
import { priceLabel } from "@/lib/business";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/services_/$category")({
  loader: async ({ params }) => {
    const category = categoryFor(params.category);

    if (!category) {
      throw notFound();
    }

    return category;
  },

  head: ({ loaderData }) => {
    const seo = loaderData ? serviceSeo[loaderData.slug] : undefined;
    if (!loaderData || !seo)
      return pageHead("Service unavailable", "Explore local services with Quick Service.");
    const url = `${business.siteUrl}/services/${loaderData.slug}`;
    return {
      ...pageHead(
        seo.metaTitle,
        seo.metaDescription,
        loaderData.image,
        `/services/${loaderData.slug}`,
      ),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Service",
                name: seo.heading,
                serviceType: loaderData.name,
                url,
                areaServed: business.locality,
                provider: { "@id": `${business.siteUrl}/#business` },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  ["Home", `${business.siteUrl}/`],
                  ["Services", `${business.siteUrl}/services`],
                  [loaderData.name, url],
                ].map(([name, item], index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  name,
                  item,
                })),
              },
            ],
          }),
        },
      ],
    };
  },

  component: ServiceDetail,
});

type ServiceItem = {
  name: string;
  image: string;
  description: string;
};

const waterTankers = [
  {
    name: "Small Water Tanker",
    range: "1,000–2,000 Litres",
    image: "/images/water-1000-2000.jpg",
    options: ["1,000 Litres", "2,000 Litres"],
  },
  {
    name: "Medium Water Tanker",
    range: "2,000–6,000 Litres",
    image: "/images/water-2000-6000.jpg",
    options: ["2,000 Litres", "3,000 Litres", "4,000 Litres", "5,000 Litres", "6,000 Litres"],
  },
  {
    name: "Large Water Tanker",
    range: "6,000–10,000 Litres",
    image: "/images/water-6000-10000.jpg",
    options: ["6,000 Litres", "7,000 Litres", "8,000 Litres", "9,000 Litres", "10,000 Litres"],
  },
];

/** The services that go with each one, for "Other services" under the options. */
const RELATED: Record<string, string[]> = {
  water: ["borewell", "septic", "tractor", "local"],
  travel: ["acting-drivers", "auto", "goods", "marriage"],
  auto: ["travel", "acting-drivers", "goods", "local"],
  goods: ["heavy", "tractor", "auto", "acting-drivers"],
  heavy: ["tractor", "borewell", "goods", "septic"],
  tractor: ["heavy", "borewell", "water", "goods"],
  borewell: ["water", "septic", "heavy", "tractor"],
  septic: ["water", "borewell", "local", "heavy"],
  photography: ["marriage", "travel", "local", "acting-drivers"],
  "real-estate": ["local", "borewell", "water", "heavy"],
  "acting-drivers": ["travel", "auto", "goods", "marriage"],
  marriage: ["photography", "travel", "local", "water"],
  local: ["water", "septic", "borewell", "real-estate"],
};

/** Plain photographs for the small cards: the banners with lettering cannot be read that size. */
const SMALL_PHOTO: Record<string, string> = {
  water: "/images/water-2000-6000.jpg",
  travel: "/images/van-passenger.jpg",
};

const serviceImages: Record<string, Record<string, string>> = {
  travel: {
    "5-Seater Car": "/images/car-5-seater.jpg",
    "7-Seater Car": "/images/car-7-seater.jpg",
    "19–20 Seater Van": "/images/van-passenger.jpg",
    "21–54 Seater Bus": "/images/bus-passenger.jpg",
  },

  goods: {
    "Mini Vehicle – 800 kg to 1.5 tons": "/images/mini-vehicle-0-to-1-5-ton.jpg",
    "Mini Vehicle – Above 1.5 tons to 2 tons": "/images/mini-vehicle-1-5-to-2-ton.jpg",
    "Mini Vehicle – Above 2 tons to 3 tons": "/images/mini-vehicle-2-to-3-ton.jpg",
    "Semi Truck – Above 3 tons to 7 tons": "/images/semi-truck-3-to-7-ton.jpg",
    "Semi Truck – Above 7 tons to 16 tons": "/images/semi-truck-7-to-16-ton.jpg",
    "Lorry – Above 16 tons to 40+ tons": "/images/lorry-16-to-40-ton.jpg",
  },

  heavy: {
    "Backhoe Loader": "/images/backhoe-loader.jpg",
    Excavator: "/images/excavator.jpg",
    "Hydra Crane": "/images/hydra-crane.jpg",
  },

  tractor: {
    "Ploughing & Land Preparation": "/images/tractor-ploughing.jpg",
    "Rotavator Service": "/images/tractor-rotavator.jpg",
    "Tractor with Trailer": "/images/tractor-trailer.jpg",
    "Cultivator Service": "/images/tractor-cultivator.jpg",
  },

  borewell: {
    "Borewell Drilling – Small Vehicle": "/images/borewell-small-vehicle.jpg",
    "Borewell Drilling – Large Vehicle": "/images/borewell-large-vehicle.jpg",
  },

  septic: {
    "Septic Tank Cleaning – Small Vehicle": "/images/septic-small-vehicle.jpg",
    "Septic Tank Cleaning – Large Vehicle": "/images/septic-large-vehicle.jpg",
  },

  photography: {
    "Marriage Shoot": "/images/marriage-shoot.jpg",
    "Baby Shower": "/images/baby-shower.jpg",
    "Pre-Wedding Shoot": "/images/pre-wedding-shoot.jpg",
    "Baby Photoshoot": "/images/baby-photoshoot.jpg",
    Events: "/images/events-photography.jpg",
  },

  "real-estate": {
    "House Buying": "/images/house-buying.jpg",
    "House Selling": "/images/house-selling.jpg",
    "Land Buying": "/images/land-buying.jpg",
    "Land Selling": "/images/land-selling.jpg",
  },

  marriage: {
    "Marriage Photography & Videography": "/images/marriage-shoot.jpg",
    "Pre-Wedding Photoshoot": "/images/pre-wedding-shoot.jpg",
    "Bridal Makeup": "/images/bridal-makeup.jpg",
    "Mehendi Services": "/images/bridal-mehendi.jpg",
    "Marriage Dance Performers": "/images/marriage-dance.jpg",
    "Marriage Pandhal & Tent Services": "/images/marriage-pandhal.jpg",
    "Traditional Drums & Music Services": "/images/traditional-drums.jpg",
  },

  local: {
    Painting: "/images/qs-painting.jpg",
    Plumber: "/images/qs-plumber.jpg",
    Electrician: "/images/qs-electrician.jpg",
    Mehandi: "/images/qs-mehandi.jpg",
    Makeup: "/images/qs-makeup.jpg",
    "AC Mechanic": "/images/qs-ac-mechanic.jpg",
  },
};

function getServiceImage(categorySlug: string, service: string, fallback: string) {
  return serviceImages[categorySlug]?.[service] ?? fallback;
}

function getServiceDescription(categorySlug: string, service: string) {
  const name = service.toLowerCase();

  if (categorySlug === "travel") {
    if (name.includes("5-seater")) {
      return "Comfortable travel for individuals and small families.";
    }
    if (name.includes("7-seater")) {
      return "Spacious travel for families and small groups.";
    }
    if (name.includes("van")) {
      return "Convenient group travel for family trips and outings.";
    }
    if (name.includes("bus")) {
      return "Group transportation for events, functions and journeys.";
    }
  }

  if (categorySlug === "goods") {
    return "Choose a suitable vehicle for your goods transportation needs.";
  }

  if (categorySlug === "heavy") {
    if (name.includes("backhoe")) {
      return "Equipment for digging, loading and construction work.";
    }
    if (name.includes("excavator")) {
      return "Equipment for excavation and site preparation.";
    }
    if (name.includes("hydra")) {
      return "Lifting and material-handling equipment for work sites.";
    }
  }

  if (categorySlug === "tractor") {
    const descriptions: Record<string, string> = {
      "Ploughing & Land Preparation":
        "Tractor service for agricultural land preparation and ploughing.",
      "Rotavator Service": "Prepare and loosen agricultural soil using a tractor rotavator.",
      "Tractor with Trailer": "Tractor trailer service for agricultural and goods transportation.",
      "Cultivator Service": "Cultivator service for soil preparation and farming activities.",
    };

    return descriptions[service] ?? "Tractor service for your agricultural needs.";
  }

  const descriptions: Record<string, string> = {
    auto: "Local auto travel based on your selected distance.",
    water: "Choose the water quantity that suits your requirement.",
    borewell: "Borewell drilling service for your selected vehicle requirement.",
    septic: "Septic tank cleaning for your selected vehicle requirement.",
    marriage: "Professional assistance for your wedding and celebrations.",
    photography: "Photography and videography for your special moments.",
    "real-estate": "Connect with a local property service for your requirement.",
    "acting-drivers": "Driver service for local and outstation travel requirements.",
    local: "Find local assistance for your selected service requirement.",
  };

  return descriptions[categorySlug] ?? "Choose this service to continue with your request.";
}

/** Which part of a tall photograph to keep, so faces and vehicles stay in view. */
const photoFocus: Record<string, string> = {
  "/images/qs-electrician.jpg": "50% 10%",
  "/images/qs-painting.jpg": "50% 14%",
  "/images/qs-plumber.jpg": "50% 8%",
  "/images/pre-wedding-shoot.jpg": "50% 18%",
  "/images/hydra-crane.jpg": "50% 75%",
  "/images/borewell-large-vehicle.jpg": "50% 85%",
};

function SafeServiceImage({ src, fallback, alt }: { src: string; fallback: string; alt: string }) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[3/2] w-full overflow-hidden bg-muted">
      {!failed && (
        <img
          src={currentSrc}
          alt={alt}
          width={768}
          height={512}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
          style={{ objectPosition: photoFocus[src] }}
          onError={() => {
            if (currentSrc !== fallback) {
              setCurrentSrc(fallback);
            } else {
              setFailed(true);
            }
          }}
        />
      )}
    </div>
  );
}

function ServicePhotoCard({
  service,
  categorySlug,
  fallbackImage,
}: {
  service: ServiceItem;
  categorySlug: string;
  fallbackImage: string;
  index?: number;
}) {
  const t = useT();
  return (
    <Link
      to="/book/$category"
      params={{ category: categorySlug }}
      search={{ service: service.name }}
      className="sign-card group flex h-full flex-col overflow-hidden"
    >
      <SafeServiceImage src={service.image} fallback={fallbackImage} alt={t(service.name)} />

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-semibold leading-snug">{t(service.name)}</h3>

        <p className="mt-2 flex-1 text-[15px] leading-6 text-muted-foreground">
          {t(service.description)}
        </p>

        <span className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold underline decoration-warm decoration-2 underline-offset-4 group-hover:decoration-primary">
          {t("Book this")}
          <ArrowRight size={16} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

function ServiceOptionCard({
  service,
  categorySlug,
}: {
  service: string;
  categorySlug: string;
  index?: number;
}) {
  const t = useT();
  return (
    <Link
      to="/book/$category"
      params={{ category: categorySlug }}
      search={{ service }}
      className="sign-card group flex items-center justify-between gap-4 p-5 sm:p-6"
    >
      <span className="min-w-0">
        <span className="block text-lg font-semibold">{t(service)}</span>
        <span className="mt-1 block text-[15px] text-muted-foreground">
          {t(
            categorySlug === "auto"
              ? "Select your travel distance"
              : "Select your driver trip option",
          )}
        </span>
      </span>

      <ArrowRight
        size={20}
        aria-hidden="true"
        className="shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground"
      />
    </Link>
  );
}

function WaterTankerOptions() {
  const t = useT();
  const [selectedTanker, setSelectedTanker] = useState<number | null>(null);

  const selectedTankerData = selectedTanker === null ? undefined : waterTankers[selectedTanker];

  return (
    <>
      <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
        {waterTankers.map((tanker, index) => (
          <button
            key={tanker.name}
            type="button"
            onClick={() => setSelectedTanker(index)}
            aria-pressed={selectedTanker === index}
            className="sign-card group overflow-hidden text-left"
          >
            <SafeServiceImage
              src={tanker.image}
              fallback="/images/optimized/cat-water.webp"
              alt={t(tanker.name)}
            />

            <div className="p-5">
              <h3 className="text-xl font-semibold">{t(tanker.name)}</h3>
              <p className="mt-1 text-[15px] text-muted-foreground">{t(tanker.range)}</p>
              <p className="mt-4 flex items-center gap-2 text-[15px] font-semibold">
                {selectedTanker === index ? (
                  <>
                    <Check size={16} aria-hidden="true" />
                    {t("Selected")}
                  </>
                ) : (
                  <>
                    {t("Choose size")}
                    <ArrowRight size={16} aria-hidden="true" />
                  </>
                )}
              </p>
            </div>
          </button>
        ))}
      </div>

      {selectedTankerData && (
        <div className="paper mt-10">
          <div className="mb-6">
            <h3 className="text-2xl font-semibold">{t("How much water?")}</h3>
            <p className="mt-1 text-[15px] text-muted-foreground">
              {t(selectedTankerData.name)}, {t(selectedTankerData.range)}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {selectedTankerData.options.map((quantity) => (
              <Link
                key={quantity}
                to="/book/$category"
                params={{ category: "water" }}
                search={{ service: quantity }}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-foreground/25 px-3 py-3 text-[15px] font-semibold transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                {t(quantity)}
                <ArrowRight size={15} />
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

function ServiceDetail() {
  const category = Route.useLoaderData();
  const t = useT();
  const price = priceLabel(category.slug);

  const services: ServiceItem[] =
    category.slug === "local"
      ? localServices.map((service) => ({
          name: service.name,
          image: service.image,
          description: service.description,
        }))
      : category.groups.flatMap((group) =>
          group.options.map((service) => ({
            name: service,
            image: getServiceImage(category.slug, service, category.image),
            description: getServiceDescription(category.slug, service),
          })),
        );

  const isWater = category.slug === "water";
  const useTextOptions = category.slug === "auto" || category.slug === "acting-drivers";

  const serviceCount = isWater ? waterTankers.length : services.length;

  const others = (RELATED[category.slug] ?? []).flatMap((slug) =>
    categories.filter((item) => item.slug === slug),
  );

  return (
    <>
      <PageTitle
        title={serviceSeo[category.slug]?.heading ?? category.name}
        description={category.description}
        kicker="Services"
        image={category.image}
        alt={serviceSeo[category.slug]?.heading}
        crumb={{ to: "/services", label: "All services" }}
      />
      <section className="section">
        <div className="container-site">
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {t(isWater ? "Choose a tanker size" : "Choose an option")}
              </h2>

              <p className="mt-2 text-base text-muted-foreground">
                {t("Pick one to start your booking.")}
                {price && (
                  <strong className="ml-2 text-foreground">{t("From {price}", { price })}</strong>
                )}
              </p>
            </div>

            <span className="text-[15px] text-muted-foreground">
              {t(serviceCount === 1 ? "{n} option" : "{n} options", { n: serviceCount })}
            </span>
          </div>

          {isWater ? (
            <WaterTankerOptions />
          ) : useTextOptions ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {services.map((service, index) => (
                <ServiceOptionCard
                  key={`${category.slug}-${service.name}`}
                  service={service.name}
                  categorySlug={category.slug}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {services.map((service, index) => (
                <ServicePhotoCard
                  key={`${category.slug}-${service.name}`}
                  service={service}
                  categorySlug={category.slug}
                  fallbackImage={category.image}
                  index={index}
                />
              ))}
            </div>
          )}

          {category.note && (
            <div className="mt-8 rounded-xl border border-dashed border-foreground/25 p-5 text-[15px] leading-6 text-muted-foreground sm:p-6">
              {t(category.note)}
            </div>
          )}

          <ServiceAbout slug={category.slug} />

          <div className="mt-12">
            <CallBand text="Not sure which to pick? Call" />
          </div>

          <h2 className="mt-14 mb-6 text-2xl font-extrabold sm:text-3xl">{t("Other services")}</h2>
          <ul className="related">
            {others.map((item) => (
              <li key={item.slug}>
                <Link
                  to="/services/$category"
                  params={{ category: item.slug }}
                  className="sign-card"
                >
                  <img
                    src={SMALL_PHOTO[item.slug] ?? item.image}
                    alt=""
                    width={400}
                    height={250}
                    loading="lazy"
                  />
                  <strong>{t(item.name)}</strong>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ClosingCards />
    </>
  );
}
