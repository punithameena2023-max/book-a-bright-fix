import hero from "@/assets/home.asset.json";
import water from "@/assets/cat-water.asset.json";
import travel from "@/assets/cat-travel.asset.json";
import auto from "@/assets/cat-auto.asset.json";
import goods from "@/assets/cat-goods.asset.json";
import heavy from "@/assets/cat-heavy.asset.json";
import septic from "@/assets/cat-septic.asset.json";
import marriage from "@/assets/cat-marriage.asset.json";
import photo from "@/assets/cat-photo.asset.json";
import realestate from "@/assets/cat-realestate.asset.json";
import localImg from "@/assets/cat-local.asset.json";
import ac from "@/assets/ac.asset.json";
import appliance from "@/assets/appliance.asset.json";
import plumbing from "@/assets/plumbing.asset.json";
import carpenter from "@/assets/carpenter.asset.json";
import electrician from "@/assets/electrician.asset.json";
import painting from "@/assets/painting.asset.json";
import local from "@/assets/local.asset.json";

export const heroUrl = hero.url;
export const BUSINESS_PHONE = "+91 93457 26439";
export const WHATSAPP_URL = "https://wa.me/919345726439";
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
export type OptionGroup = { label: string; options: string[] };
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

const litres = Array.from({ length: 10 }, (_, i) => `${i + 1},000 Litres`);

export const localServices = [
  { name: "AC Mechanic", image: ac.url, description: "AC service, gas filling, repairs and installation." },
  { name: "Water Purifier Mechanic", image: appliance.url, description: "RO and purifier servicing, filters and repairs." },
  { name: "Plumber", image: plumbing.url, description: "Leaks, taps, fittings, tanks and drain work." },
  { name: "Carpenter", image: carpenter.url, description: "Furniture repair, doors, fittings and custom woodwork." },
  { name: "Electrician", image: electrician.url, description: "Wiring, fixtures, repairs and installations." },
  { name: "Mehendi Services", image: marriage.url, description: "Bridal and function mehendi designs." },
  { name: "Makeup Services", image: marriage.url, description: "Makeup for weddings, functions and events." },
  { name: "Dance Performers & Cultural Programmes", image: photo.url, description: "Performers for functions and celebrations." },
  { name: "Pandhal & Tent Services – Functions", image: local.url, description: "Pandhal, tents and seating for functions." },
  { name: "Pandhal & Tent Services – Funerals", image: local.url, description: "Respectful pandhal and tent arrangements for funerals." },
  { name: "Traditional Drums & Music Services", image: localImg.url, description: "Traditional drums and music for occasions." },
  { name: "Painting – House Painting", image: painting.url, description: "Complete house painting." },
  { name: "Painting – Building Painting", image: painting.url, description: "Painting for buildings and commercial spaces." },
  { name: "Painting – Interior Painting", image: painting.url, description: "Fresh interiors, walls and ceilings." },
  { name: "Painting – Exterior Painting", image: painting.url, description: "Weather-ready exterior painting." },
];

export const categories: Category[] = [
  {
    slug: "water", name: "Water Supply", description: "Tanker water delivered to your home, site or function.",
    image: water.url, optionLabel: "Water quantity", groups: [{ label: "Quantity", options: litres }],
    locationLabel: "Delivery location", extras: [],
  },
  {
    slug: "travel", name: "Car, Van & Bus Travel", description: "Cars, vans and buses for local trips, outstation travel and groups.",
    image: travel.url, optionLabel: "Vehicle type",
    groups: [
      { label: "Cars", options: ["5-Seater Car", "7-Seater Car"] },
      { label: "Vans", options: ["19-Seater Van", "20-Seater Van"] },
      { label: "Buses", options: ["21–60 Seater Bus"] },
    ],
    locationLabel: "Pickup location", dropLabel: "Destination", timeLabel: "Pickup time",
    extras: [
      { name: "passengers", label: "Number of passengers", type: "number", required: true },
      { name: "trip_details", label: "Trip details", placeholder: "One way, round trip, number of days…" },
    ],
  },
  {
    slug: "auto", name: "Auto", description: "Quick auto rides around town.",
    image: auto.url, optionLabel: "Distance", groups: [{ label: "Distance", options: ["1–3 km", "Above 3 km to 5 km", "Above 5 km"] }],
    locationLabel: "Pickup location", dropLabel: "Destination", timeLabel: "Pickup time", extras: [],
  },
  {
    slug: "goods", name: "Mini Vehicles, Semi Trucks & Lorries", description: "Goods transport from small loads to full lorry loads.",
    image: goods.url, optionLabel: "Vehicle and weight capacity",
    groups: [
      { label: "Mini Vehicles", options: ["Mini Vehicle – Up to 1.5 tons (0–1.5 tons)", "Mini Vehicle – Above 1.5 tons to 2 tons", "Mini Vehicle – Above 2 tons to 3 tons"] },
      { label: "Semi Trucks", options: ["Semi Truck – Above 3 tons to 7 tons", "Semi Truck – Above 7 tons to 16 tons"] },
      { label: "Lorries", options: ["Lorry – Above 16 tons to 40+ tons"] },
    ],
    locationLabel: "Loading location", dropLabel: "Unloading location",
    extras: [{ name: "goods", label: "Goods details", required: true, placeholder: "What are you transporting?" }],
  },
  {
    slug: "heavy", name: "Heavy Equipment", description: "Tractors, backhoe loaders, excavators and hydra cranes for your work site.",
    image: heavy.url, optionLabel: "Required equipment", groups: [{ label: "Equipment", options: ["Tractor", "Backhoe Loader", "Excavator", "Hydra Crane"] }],
    locationLabel: "Work location", timeLabel: "Start time",
    extras: [
      { name: "work", label: "Work description", type: "textarea", required: true },
      { name: "duration", label: "Working duration", required: true, placeholder: "e.g. 4 hours, 2 days" },
    ],
  },
  {
    slug: "septic", name: "Borewell & Septic Tank Cleaning", description: "Safe, hygienic cleaning for borewells and septic tanks.",
    image: septic.url, optionLabel: "Size",
    groups: [
      { label: "Borewell Cleaning", options: ["Borewell Cleaning – Small Size", "Borewell Cleaning – Large Size"] },
      { label: "Septic Tank Cleaning", options: ["Septic Tank Cleaning – Small Size", "Septic Tank Cleaning – Large Size"] },
    ],
    locationLabel: "Service location", extras: [{ name: "size_details", label: "Size / details", placeholder: "Approximate depth or tank size" }],
    note: "The provider confirms the actual requirement before the price is finalised.",
  },
  {
    slug: "marriage", name: "Marriage Setup", description: "Decoration, catering, makeup, photography and more for your wedding.",
    image: marriage.url, optionLabel: "Services needed (select one or more)", multi: true,
    groups: [{ label: "Wedding services", options: ["Wedding Decoration", "Wedding Stage Decoration", "Flower Decoration", "Lighting Decoration", "Wedding Planning", "Marriage Hall Booking Assistance", "Catering Services", "Bridal Makeup", "Hairstyling", "Saree Draping", "Mehendi", "Wedding Photography", "Wedding Videography", "Wedding Entertainment"] }],
    locationLabel: "Venue and location", timeLabel: "Event time",
    extras: [
      { name: "guests", label: "Expected guests", type: "number", required: true },
      { name: "budget", label: "Budget range (optional)", type: "select", options: ["", "Under ₹50,000", "₹50,000 – ₹2 lakh", "₹2 – 5 lakh", "Above ₹5 lakh"] },
    ],
  },
  {
    slug: "photography", name: "Photography & Videography", description: "Capture weddings, baby showers, shoots and events.",
    image: photo.url, optionLabel: "Occasion", groups: [{ label: "Occasion", options: ["Marriage Shoot", "Baby Shower", "Pre-Wedding Shoot", "Baby Photoshoot", "Events"] }],
    locationLabel: "Event location", timeLabel: "Start time",
    extras: [
      { name: "coverage", label: "Coverage", type: "select", required: true, options: ["Photography", "Videography", "Both"] },
      { name: "duration", label: "Duration", required: true, placeholder: "e.g. 3 hours, full day" },
    ],
  },
  {
    slug: "real-estate", name: "Real Estate Agent", description: "Help buying or selling houses and land.",
    image: realestate.url, optionLabel: "What do you need?", groups: [{ label: "Requirement", options: ["House Buying", "House Selling", "Land Buying", "Land Selling"] }],
    locationLabel: "Property location / area", timeLabel: "Preferred call time",
    extras: [
      { name: "property_type", label: "Property type", required: true, placeholder: "e.g. 2BHK house, 5 cents plot" },
      { name: "budget", label: "Budget or expected price", required: true },
    ],
    note: "Your property details stay private and are never published without your permission.",
  },
  {
    slug: "local", name: "Local Services", description: "Mechanics, plumbers, electricians, painters, function services and more.",
    image: localImg.url, optionLabel: "Service", groups: [{ label: "Service", options: localServices.map((s) => s.name) }],
    locationLabel: "Service address", extras: [],
  },
];
export function categoryFor(slug: string) {
  return categories.find((c) => c.slug === slug);
}
export function allOptions(c: Category) {
  return c.groups.flatMap((g) => g.options);
}
export function pageHead(title: string, description: string, image?: string) {
  return {
    meta: [
      { title: `${title} | Quick Service` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Quick Service` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(image ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : []),
    ],
  };
}
