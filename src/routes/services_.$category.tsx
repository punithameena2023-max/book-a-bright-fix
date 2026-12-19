
import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Droplets,
  MapPin,
  Sparkles,
  Truck,
} from "lucide-react";

import { categoryFor, localServices, pageHead } from "@/lib/catalog";

export const Route = createFileRoute("/services_/$category")({
  loader: async ({ params }) => {
    const category = categoryFor(params.category);

    if (!category) {
      throw notFound();
    }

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
    options: [
      "2,000 Litres",
      "3,000 Litres",
      "4,000 Litres",
      "5,000 Litres",
      "6,000 Litres",
    ],
  },
  {
    name: "Large Water Tanker",
    range: "6,000–10,000 Litres",
    image: "/images/water-6000-10000.jpg",
    options: [
      "6,000 Litres",
      "7,000 Litres",
      "8,000 Litres",
      "9,000 Litres",
      "10,000 Litres",
    ],
  },
];

const serviceImages: Record<string, Record<string, string>> = {
  travel: {
    "5-Seater Car": "/images/car-5-seater.jpg",
    "7-Seater Car": "/images/car-7-seater.jpg",
    "19–20 Seater Van": "/images/van-passenger.jpg",
    "21–54 Seater Bus": "/images/bus-passenger.jpg",
  },

  goods: {
    "Mini Vehicle – Up to 1.5 tons (0–1.5 tons)":
      "/images/mini-vehicle-0-to-1-5-ton.jpg",
    "Mini Vehicle – Above 1.5 tons to 2 tons":
      "/images/mini-vehicle-1-5-to-2-ton.jpg",
    "Mini Vehicle – Above 2 tons to 3 tons":
      "/images/mini-vehicle-2-to-3-ton.jpg",
    "Semi Truck – Above 3 tons to 7 tons":
      "/images/semi-truck-3-to-7-ton.jpg",
    "Semi Truck – Above 7 tons to 16 tons":
      "/images/semi-truck-7-to-16-ton.jpg",
    "Lorry – Above 16 tons to 40+ tons":
      "/images/lorry-16-to-40-ton.jpg",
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
    "Borewell Cleaning – Small Vehicle":
      "/images/borewell-small-vehicle.jpg",
    "Borewell Cleaning – Large Vehicle":
      "/images/borewell-large-vehicle.jpg",
  },

  septic: {
    "Septic Tank Cleaning – Small Vehicle":
      "/images/septic-small-vehicle.jpg",
    "Septic Tank Cleaning – Large Vehicle":
      "/images/septic-large-vehicle.jpg",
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

function getServiceImage(
  categorySlug: string,
  service: string,
  fallback: string,
) {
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
      "Rotavator Service":
        "Prepare and loosen agricultural soil using a tractor rotavator.",
      "Tractor with Trailer":
        "Tractor trailer service for agricultural and goods transportation.",
      "Cultivator Service":
        "Cultivator service for soil preparation and farming activities.",
    };

    return descriptions[service] ?? "Tractor service for your agricultural needs.";
  }

  const descriptions: Record<string, string> = {
    auto: "Local auto travel based on your selected distance.",
    water: "Choose the water quantity that suits your requirement.",
    borewell: "Borewell cleaning service for your selected vehicle requirement.",
    septic: "Septic tank cleaning for your selected vehicle requirement.",
    marriage: "Professional assistance for your wedding and celebrations.",
    photography: "Photography and videography for your special moments.",
    "real-estate": "Connect with a local property service for your requirement.",
    "acting-drivers": "Driver service for local and outstation travel requirements.",
    local: "Find local assistance for your selected service requirement.",
  };

  return (
    descriptions[categorySlug] ??
    "Choose this service to continue with your request."
  );
}

function SafeServiceImage({
  src,
  fallback,
  alt,
}: {
  src: string;
  fallback: string;
  alt: string;
}) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden bg-slate-950">
      {!failed ? (
        <img
          src={currentSrc}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-300"
          onError={() => {
            if (currentSrc !== fallback) {
              setCurrentSrc(fallback);
            } else {
              setFailed(true);
            }
          }}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950">
          <Sparkles className="h-10 w-10 text-white/40" />
        </div>
      )}
    </div>
  );
}

function ServiceBanner({
  name,
  description,
  image,
}: {
  name: string;
  description: string;
  image?: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="relative mb-10 overflow-hidden rounded-3xl border border-border bg-slate-950 shadow-xl">
      <div className="relative min-h-[270px] sm:min-h-[340px] lg:min-h-[410px]">
        {image && !imageFailed && (
          <img
            src={image}
            alt={`${name} services`}
            className="absolute inset-0 h-full w-full object-cover"
            onError={() => setImageFailed(true)}
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        <div className="relative z-10 flex min-h-[270px] max-w-3xl flex-col justify-end p-6 sm:min-h-[340px] sm:p-10 lg:min-h-[410px] lg:p-14">
          <span className="mb-4 flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md">
            <Sparkles size={14} />
            Quick Service
          </span>

          <h1 className="max-w-2xl text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            {name}
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-white/85 sm:text-base">
            {description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm font-semibold text-white/90">
            <span className="flex items-center gap-2">
              <MapPin size={16} className="text-emerald-400" />
              Local service
            </span>
            <span className="h-1 w-1 rounded-full bg-white/60" />
            <span>Local help. Expert hands.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicePhotoCard({
  service,
  categorySlug,
  fallbackImage,
  index,
}: {
  service: ServiceItem;
  categorySlug: string;
  fallbackImage: string;
  index: number;
}) {
  return (
    <Link
      to="/book/$category"
      params={{ category: categorySlug }}
      search={{ service: service.name }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl"
    >
      <div className="relative h-60 w-full overflow-hidden bg-slate-950 sm:h-64 lg:h-72">
        <SafeServiceImage
          src={service.image}
          fallback={fallbackImage}
          alt={service.name}
        />

        <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-black/55 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-lg font-extrabold leading-snug text-foreground sm:text-xl">
          {service.name}
        </h3>

        <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
          {service.description}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <span className="inline-flex items-center gap-2 text-sm font-bold text-primary">
            Select service
            <ArrowRight size={16} />
          </span>

          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-primary transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-white">
            <ArrowUpRight size={18} />
          </span>
        </div>
      </div>
    </Link>
  );
}

function ServiceOptionCard({
  service,
  categorySlug,
  index,
}: {
  service: string;
  categorySlug: string;
  index: number;
}) {
  return (
    <Link
      to="/book/$category"
      params={{ category: categorySlug }}
      search={{ service }}
      className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:border-primary/50 hover:shadow-lg sm:p-6"
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-base font-extrabold text-primary">
        {String(index + 1).padStart(2, "0")}
      </span>

      <span className="min-w-0 flex-1">
        <span className="block text-base font-bold text-foreground">
          {service}
        </span>
        <span className="mt-1 block text-sm text-muted-foreground">
          {categorySlug === "auto"
            ? "Select your travel distance"
            : "Select your driver trip option"}
        </span>
      </span>

      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-primary transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-white">
        <ArrowRight size={18} />
      </span>
    </Link>
  );
}

function WaterTankerOptions() {
  const [selectedTanker, setSelectedTanker] = useState<number | null>(null);

  const selectedTankerData =
    selectedTanker === null ? undefined : waterTankers[selectedTanker];

  return (
    <>
      <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
        {waterTankers.map((tanker, index) => (
          <button
            key={tanker.name}
            type="button"
            onClick={() => setSelectedTanker(index)}
            aria-pressed={selectedTanker === index}
            className={`group overflow-hidden rounded-2xl border-2 bg-card text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
              selectedTanker === index
                ? "border-primary shadow-lg"
                : "border-border hover:border-primary/50"
            }`}
          >
            <div className="relative h-60 overflow-hidden bg-slate-950 sm:h-64 lg:h-72">
              <SafeServiceImage
                src={tanker.image}
                fallback="/images/cat-water.png"
                alt={tanker.name}
              />

              <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                {String(index + 1).padStart(2, "0")}
              </span>

              {selectedTanker === index && (
                <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white shadow-lg">
                  <Check size={19} />
                </span>
              )}
            </div>

            <div className="p-5 sm:p-6">
              <h3 className="text-lg font-extrabold text-foreground">
                {tanker.name}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {tanker.range}
              </p>
              <p className="mt-4 flex items-center gap-2 text-sm font-bold text-primary">
                {selectedTanker === index ? "Selected" : "Choose tanker"}
                <ArrowRight size={16} />
              </p>
            </div>
          </button>
        ))}
      </div>

      {selectedTankerData && (
        <div className="mt-8 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Droplets size={22} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground sm:text-2xl">
                Select Water Quantity
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {selectedTankerData.name} – {selectedTankerData.range}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {selectedTankerData.options.map((quantity) => (
              <Link
                key={quantity}
                to="/book/$category"
                params={{ category: "water" }}
                search={{ service: quantity }}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-primary/40 px-3 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
              >
                {quantity}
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
            image: getServiceImage(
              category.slug,
              service,
              category.image,
            ),
            description: getServiceDescription(category.slug, service),
          })),
        );

  const isWater = category.slug === "water";
  const useTextOptions =
    category.slug === "auto" || category.slug === "acting-drivers";

  const serviceCount = isWater
    ? waterTankers.length
    : services.length;

  return (
    <section className="section">
      <div className="container-site">
        <ServiceBanner
          name={category.name}
          description={category.description}
          image={category.image}
        />

        <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">
              <Sparkles size={14} />
              Explore our services
            </p>

            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              {isWater
                ? "Choose Your Water Tanker"
                : `Choose Your ${category.name}`}
            </h2>

            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Select an option below to continue with your booking.
            </p>
          </div>

          <span className="w-fit rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-muted-foreground">
            {serviceCount} options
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
          <div className="mt-8 rounded-2xl border border-border bg-card/70 p-5 text-sm leading-6 text-muted-foreground sm:p-6">
            {category.note}
          </div>
        )}

        <div className="mt-10 rounded-2xl border border-border bg-card/70 p-6 text-center sm:p-8">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Truck size={22} />
          </div>

          <p className="mt-4 text-base font-bold text-foreground">
            Need help choosing a service?
          </p>

          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Select the option that matches your requirement to continue.
          </p>
        </div>
      </div>
    </section>
  );
}
