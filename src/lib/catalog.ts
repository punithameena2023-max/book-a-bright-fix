import taxi from "@/assets/taxi.asset.json";
import cleaning from "@/assets/cleaning.asset.json";
import electrician from "@/assets/electrician.asset.json";
import plumbing from "@/assets/plumbing.asset.json";
import ac from "@/assets/ac.asset.json";
import appliance from "@/assets/appliance.asset.json";
import painting from "@/assets/painting.asset.json";
import carpenter from "@/assets/carpenter.asset.json";
import local from "@/assets/local.asset.json";
import hero from "@/assets/home.asset.json";
import compact from '@/assets/vehicle-compact.asset.json';
import sedan from '@/assets/vehicle-sedan.asset.json';
import mpv from '@/assets/vehicle-mpv.asset.json';
import premium from '@/assets/vehicle-premium.asset.json';
export const heroUrl = hero.url;
export const categories = [
  {
    slug: "taxi",
    name: "Car & Taxi Booking",
    description: "Comfortable rides, around town and beyond.",
    image: taxi.url,
    options: ["Local ride", "Outstation trip", "Airport transfer"],
  },
  {
    slug: "cleaning",
    name: "Home Cleaning",
    description: "A fresh start for every corner.",
    image: cleaning.url,
    options: ["Full home cleaning", "Kitchen cleaning", "Bathroom cleaning"],
  },
  {
    slug: "electrician",
    name: "Electrician",
    description: "Expert help, safe connections.",
    image: electrician.url,
    options: ["Electrical repairs", "Wiring & installation", "Fixtures & lighting"],
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    description: "Leave the leaks to the experts.",
    image: plumbing.url,
    options: ["Leak repairs", "Tap & fitting installation", "Drain cleaning"],
  },
  {
    slug: "ac",
    name: "AC Repair & Maintenance",
    description: "Stay cool. Stay comfortable.",
    image: ac.url,
    options: ["AC service", "AC repair", "Installation & removal"],
  },
  {
    slug: "appliance",
    name: "Appliance Repair",
    description: "Bring your essentials back to life.",
    image: appliance.url,
    options: ["Washing machine repair", "Refrigerator repair", "Other appliance repair"],
  },
  {
    slug: "painting",
    name: "Painting",
    description: "A new colour. A fresh beginning.",
    image: painting.url,
    options: ["Interior painting", "Exterior painting", "Touch-ups"],
  },
  {
    slug: "carpenter",
    name: "Carpenter",
    description: "Craftsmanship that feels like home.",
    image: carpenter.url,
    options: ["Furniture repair", "Custom woodwork", "Door & fitting repair"],
  },
  {
    slug: "local",
    name: "Other Local Services",
    description: "A helping hand, close to home.",
    image: local.url,
    options: ["General assistance", "Maintenance", "Other request"],
  },
];
export const vehicles = [
  {
    name: "4-Seater Car",
    image: compact.url,
    seats: 4,
    type: "Compact & convenient",
    description: "For everyday rides and quick trips.",
  },
  {
    name: "5-Seater Car",
    image: sedan.url,
    seats: 5,
    type: "Room for a little more",
    description: "A comfortable choice for family travel.",
  },
  {
    name: "7-Seater Car",
    image: mpv.url,
    seats: 7,
    type: "Together, wherever you go",
    description: "Space for your group and luggage.",
  },
  {
    name: "Premium Car",
    image: premium.url,
    seats: 4,
    type: "An elevated ride",
    description: "Extra comfort for special journeys.",
  },
];
export function categoryFor(slug: string) {
  return categories.find((c) => c.slug === slug);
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
      ...(image
        ? [
            { property: "og:image", content: image },
            { name: "twitter:image", content: image },
          ]
        : []),
    ],
  };
}
