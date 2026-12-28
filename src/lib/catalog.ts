
import hero from "@/assets/home.asset.json";
import water from "@/assets/cat-water.asset.json";
import travel from "@/assets/cat-travel.asset.json";
import auto from "@/assets/cat-auto.asset.json";
import goods from "@/assets/cat-goods.asset.json";
import heavy from "@/assets/cat-heavy.asset.json";
import septic from "@/assets/cat-septic.asset.json";
import photo from "@/assets/cat-photo.asset.json";
import realestate from "@/assets/cat-realestate.asset.json";
import localImg from "@/assets/cat-local.asset.json";
import ac from "@/assets/ac.asset.json";
import plumbing from "@/assets/plumbing.asset.json";
import electrician from "@/assets/electrician.asset.json";
import painting from "@/assets/painting.asset.json";
import { business } from "./business";

export const heroUrl = "/images/quick-service-home.png";
export const BUSINESS_PHONE = "+91 90806 85844";
export const WHATSAPP_URL = "https://wa.me/919080685844";
export const PROVIDER_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScuWLPJMn8AnAwkRIwgFKSDLc2DJ6kBIK0C0V2xBRabcUGfGg/viewform?usp=publish-editor";
export const TAGLINE = "Trusted local services, one quick request away.";

export type ExtraField = {
  name: string;
  label: string;
  type?: "text" | "number" | "select" | "textarea";
  options?: string[];
  required?: boolean;
  placeholder?: string;
};

export type OptionGroup = {
  label: string;
  options: string[];
};

export type Category = {
  slug: string;
  name: string;
  description: string;
  image: string;
  optionLabel: string;
  groups: OptionGroup[];
  multi?: boolean;
  locationLabel: string;
  dropLabel?: string;
  timeLabel?: string;
  extras: ExtraField[];
  note?: string;
};

export const localServices = [
  {
    name: "Painting",
    image: "/images/qs-painting.jpg",
    description:
      "Professional house, building, interior and exterior painting services.",
  },
  {
    name: "Plumber",
    image: "/images/qs-plumber.jpg",
    description:
      "Plumbing assistance for pipe repairs, water leaks, taps and bathroom fittings.",
  },
  {
    name: "Electrician",
    image: "/images/qs-electrician.jpg",
    description:
      "Electrical repair, wiring, installation and maintenance services.",
  },
  {
    name: "Mehandi",
    image: "/images/qs-mehandi.jpg",
    description:
      "Beautiful mehandi designs for weddings, functions and special occasions.",
  },
  {
    name: "Makeup",
    image: "/images/qs-makeup.jpg",
    description:
      "Makeup services for weddings, functions and special occasions.",
  },
  {
    name: "AC Mechanic",
    image: "/images/qs-ac-mechanic.jpg",
    description:
      "Air conditioner servicing, maintenance and repair assistance.",
  },
];

export const categories: Category[] = [
  {
    slug: "water",
    name: "Water Supply",
    description: "Tanker water delivered to your home, site or function.",
    image: "/images/optimized/cat-water.webp",
    optionLabel: "Choose your water tanker capacity",
    groups: [
      {
        label: "Small Water Tanker (1,000–2,000 Litres)",
        options: ["1,000 Litres", "2,000 Litres"],
      },
      {
        label: "Medium Water Tanker (2,000–6,000 Litres)",
        options: [
          "2,000 Litres",
          "3,000 Litres",
          "4,000 Litres",
          "5,000 Litres",
          "6,000 Litres",
        ],
      },
      {
        label: "Large Water Tanker (6,000–10,000 Litres)",
        options: [
          "6,000 Litres",
          "7,000 Litres",
          "8,000 Litres",
          "9,000 Litres",
          "10,000 Litres",
        ],
      },
    ],
    locationLabel: "Delivery location",
    extras: [],
  },
  {
    slug: "travel",
    name: "Car, Van & Bus Travel",
    description:
      "Cars, vans and buses for local trips, outstation travel and groups.",
    image: "/images/optimized/cat-travel.webp",
    optionLabel: "Vehicle type",
    groups: [
      {
        label: "Cars",
        options: ["5-Seater Car", "7-Seater Car"],
      },
      {
        label: "Vans",
        options: ["19–20 Seater Van"],
      },
      {
        label: "Buses",
        options: ["21–54 Seater Bus"],
      },
    ],
    locationLabel: "Pickup location",
    dropLabel: "Destination",
    timeLabel: "Pickup time",
    extras: [
      {
        name: "passengers",
        label: "Number of passengers",
        type: "number",
        required: true,
      },
      {
        name: "trip_details",
        label: "Trip details",
        placeholder: "One way, round trip, number of days…",
      },
    ],
  },
  {
    slug: "auto",
    name: "Auto",
    description: "Quick auto rides around town.",
    image: "/images/optimized/cat-auto.webp",
    optionLabel: "Distance",
    groups: [
      {
        label: "Distance",
        options: ["1–3 km", "Above 3 km to 5 km", "Above 5 km"],
      },
    ],
    locationLabel: "Pickup location",
    dropLabel: "Destination",
    timeLabel: "Pickup time",
    extras: [],
  },
  {
    slug: "goods",
    name: "Mini Vehicles, Semi Trucks & Lorries",
    description: "Goods transport from small loads to full lorry loads.",
    image: "/images/optimized/cat-mini-trucks.webp",
    optionLabel: "Vehicle and weight capacity",
    groups: [
      {
        label: "Mini Vehicles",
        options: [
          "Mini Vehicle – Up to 1.5 tons (0–1.5 tons)",
          "Mini Vehicle – Above 1.5 tons to 2 tons",
          "Mini Vehicle – Above 2 tons to 3 tons",
        ],
      },
      {
        label: "Semi Trucks",
        options: [
          "Semi Truck – Above 3 tons to 7 tons",
          "Semi Truck – Above 7 tons to 16 tons",
        ],
      },
      {
        label: "Lorries",
        options: ["Lorry – Above 16 tons to 40+ tons"],
      },
    ],
    locationLabel: "Loading location",
    dropLabel: "Unloading location",
    extras: [
      {
        name: "goods",
        label: "Goods details",
        required: true,
        placeholder: "What are you transporting?",
      },
    ],
  },
  {
    slug: "heavy",
    name: "Heavy Equipment",
    description:
      "Backhoe loaders, excavators and hydra cranes for your work site.",
    image: "/images/optimized/cat-heavy-equipment.webp",
    optionLabel: "Required equipment",
    groups: [
      {
        label: "Equipment",
        options: ["Backhoe Loader", "Excavator", "Hydra Crane"],
      },
    ],
    locationLabel: "Work location",
    timeLabel: "Start time",
    extras: [
      {
        name: "work",
        label: "Work description",
        type: "textarea",
        required: true,
      },
      {
        name: "duration",
        label: "Working duration",
        required: true,
        placeholder: "e.g. 4 hours, 2 days",
      },
    ],
  },
  {
    slug: "tractor",
    name: "Tractor Service",
    description:
      "Tractor services for agricultural work, land preparation and transport.",
    image: "/images/optimized/cat-tractor.webp",
    optionLabel: "Required service",
    groups: [
      {
        label: "Tractor Services",
        options: [
          "Ploughing & Land Preparation",
          "Rotavator Service",
          "Tractor with Trailer",
          "Cultivator Service",
        ],
      },
    ],
    locationLabel: "Work location",
    timeLabel: "Required time",
    extras: [
      {
        name: "work",
        label: "Work details",
        type: "textarea",
        required: true,
      },
      {
        name: "duration",
        label: "Required duration",
        required: true,
        placeholder: "e.g. 2 hours, 1 day",
      },
    ],
  },
  {
    slug: "borewell",
    name: "Borewell Cleaning",
    description:
      "Professional borewell cleaning services with small and large service vehicles.",
    image: "/images/optimized/borewell-small-vehicle.webp",
    optionLabel: "Choose your borewell cleaning vehicle",
    groups: [
      {
        label: "Borewell Cleaning Vehicles",
        options: [
          "Borewell Cleaning – Small Vehicle",
          "Borewell Cleaning – Large Vehicle",
        ],
      },
    ],
    locationLabel: "Service location",
    extras: [
      {
        name: "size_details",
        label: "Borewell depth / details",
        placeholder: "Mention approximate borewell depth",
      },
    ],
    note:
      "The provider confirms the actual requirement before the price is finalised.",
  },
  {
    slug: "septic",
    name: "Septic Tank Cleaning",
    description:
      "Professional septic tank cleaning services with small and large vacuum tanker vehicles.",
    image: "/images/optimized/septic-small-vehicle.webp",
    optionLabel: "Choose your septic tank cleaning vehicle",
    groups: [
      {
        label: "Septic Tank Cleaning Vehicles",
        options: [
          "Septic Tank Cleaning – Small Vehicle",
          "Septic Tank Cleaning – Large Vehicle",
        ],
      },
    ],
    locationLabel: "Service location",
    extras: [
      {
        name: "size_details",
        label: "Septic tank size / details",
        placeholder: "Mention approximate tank size",
      },
    ],
    note:
      "The provider confirms the actual requirement before the price is finalised.",
  },
  {
    slug: "photography",
    name: "Photography & Videography",
    description: "Capture weddings, baby showers, shoots and events.",
    image: "/images/optimized/marriage-shoot.webp",
    optionLabel: "Occasion",
    groups: [
      {
        label: "Occasion",
        options: [
          "Marriage Shoot",
          "Baby Shower",
          "Pre-Wedding Shoot",
          "Baby Photoshoot",
          "Events",
        ],
      },
    ],
    locationLabel: "Event location",
    timeLabel: "Start time",
    extras: [
      {
        name: "coverage",
        label: "Coverage",
        type: "select",
        required: true,
        options: ["Photography", "Videography", "Both"],
      },
      {
        name: "duration",
        label: "Duration",
        required: true,
        placeholder: "e.g. 3 hours, full day",
      },
    ],
  },
  {
    slug: "real-estate",
    name: "Real Estate Agent",
    description: "Help buying or selling houses and land.",
    image: "/images/optimized/cat-real-estate.webp",
    optionLabel: "What do you need?",
    groups: [
      {
        label: "Requirement",
        options: [
          "House Buying",
          "House Selling",
          "Land Buying",
          "Land Selling",
        ],
      },
    ],
    locationLabel: "Property location / area",
    timeLabel: "Preferred call time",
    extras: [
      {
        name: "property_type",
        label: "Property type",
        required: true,
        placeholder: "e.g. 2BHK house, 5 cents plot",
      },
      {
        name: "budget",
        label: "Budget or expected price",
        required: true,
      },
    ],
    note:
      "Your property details stay private and are never published without your permission.",
  },
  {
    slug: "acting-drivers",
    name: "Acting Drivers",
    description:
      "Hire a professional driver to drive your own car for local trips and outstation journeys.",
    image: "/images/optimized/cat-acting-drivers.webp",
    optionLabel: "Trip type",
    groups: [
      {
        label: "Trip Options",
        options: [
          "Local One-Way Trip",
          "Local Round Trip",
          "Outstation One-Way Trip",
          "Outstation Round Trip",
          "Full-Day Driver",
        ],
      },
    ],
    locationLabel: "Pickup location",
    dropLabel: "Destination",
    timeLabel: "Required date and time",
    extras: [
      {
        name: "car_details",
        label: "Your car details",
        required: true,
        placeholder: "e.g. Swift, Innova, Hyundai i20",
      },
      {
        name: "duration",
        label: "Required duration",
        required: true,
        placeholder: "e.g. 3 hours, 1 day, 2 days",
      },
      {
        name: "trip_details",
        label: "Additional trip details",
        type: "textarea",
        placeholder: "Mention any additional requirements",
      },
    ],
    note:
      "This service provides a driver for your own car. A vehicle is not provided.",
  },
  {
    slug: "marriage",
    name: "Marriage Services",
    description:
      "Marriage photography, bridal makeup, mehendi, pandhal and traditional wedding arrangements.",
    image: "/images/optimized/cat-photography.webp",
    optionLabel: "Choose your marriage service",
    groups: [
      {
        label: "Marriage Services",
        options: [
          "Marriage Photography & Videography",
          "Pre-Wedding Photoshoot",
          "Bridal Makeup",
          "Mehendi Services",
          "Marriage Dance Performers",
          "Marriage Pandhal & Tent Services",
          "Traditional Drums & Music Services",
        ],
      },
    ],
    locationLabel: "Marriage venue / location",
    timeLabel: "Marriage date and time",
    extras: [
      {
        name: "event_date",
        label: "Marriage date",
        required: true,
        placeholder: "Enter marriage date",
      },
      {
        name: "guest_count",
        label: "Expected guest count",
        type: "number",
        required: true,
      },
      {
        name: "requirements",
        label: "Additional requirements",
        type: "textarea",
        placeholder:
          "Mention your marriage arrangements and requirements",
      },
    ],
    note:
      "Submit your requirements. Quick Service will review them and help connect you with an available local service provider.",
  },
  {
    slug: "local",
    name: "Local Services",
    description:
      "Painting, plumbing, electrical, mehandi, makeup and AC mechanic services.",
    image: "/images/optimized/cat-local-services.webp",
    optionLabel: "Service",
    groups: [{ label: "Service", options: localServices.map((s) => s.name) }],
    locationLabel: "Service address",
    extras: [],
  },
];

export function categoryFor(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function allOptions(c: Category) {
  return c.groups.flatMap((g) => g.options);
}

export function pageHead(
  title: string,
  description: string,
  image?: string,
  path?: string,
) {
  // Sharing previews need absolute URLs.
  const absolute = image?.startsWith("/") ? `${business.siteUrl}${image}` : image;
  return {
    ...(path !== undefined
      ? { links: [{ rel: "canonical", href: `${business.siteUrl}${path}` }] }
      : {}),
    meta: [
      { title: `${title} | Quick Service` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Quick Service` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(image
        ? [
            { property: "og:image", content: absolute! },
            { name: "twitter:image", content: absolute! },
          ]
        : []),
    ],
  };
}
