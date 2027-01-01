/**
 * Business details shown across the website.
 *
 * HOW TO USE: fill in a value and the matching section appears on the site.
 * Anything left empty ("" or []) stays hidden, so no placeholder is ever shown.
 * Only add real information. Do not add sample reviews, prices or numbers.
 */

export type Testimonial = { name: string; area?: string; service?: string; quote: string };
export type Photo = { src: string; alt: string; caption?: string };
export type TeamMember = { name: string; role: string; photo?: string };
export type Credential = { label: string; value: string };

export const business = {
  name: "Quick Service",
  siteUrl: "https://quickservicesapk.in",
  phone: "+91 90806 85844",
  phoneHref: "tel:+919080685844",
  whatsappUrl: "https://wa.me/919080685844",
  locality: "Aruppukottai",
  region: "Tamil Nadu",

  /** e.g. "hello@yourdomain.in" */
  email: "quickservicesapk.in@gmail.com" as string,
  /** Street address, e.g. "12, Main Road, Aruppukottai 626101". Also shows a map. */
  address: "59/2 Nethaji Street, Deva Tex, Aruppukottai 626101" as string,
  /** e.g. "Monday to Saturday, 8 am to 8 pm" */
  hours: "" as string,
  /** Year the business started, e.g. "2024" */
  since: "" as string,

  /** Turn on once Supabase has its own email sender, so reset links reach customers. */
  passwordReset: false as boolean,

  socials: {
    facebook: "" as string,
    instagram: "" as string,
    youtube: "" as string,
  },
  /** Link to your Google Business Profile or Google reviews page. */
  googleProfileUrl: "" as string,

  /** e.g. { label: "GSTIN", value: "33ABCDE1234F1Z5" } */
  credentials: [] as Credential[],
  /** Towns and villages you actually cover, e.g. ["Kariapatti", "Pandalkudi"] */
  serviceAreas: [] as string[],
  /** A short notice shown above the header, e.g. a festival offer. */
  announcement: "" as string,

  /** Real quotes from real customers, with their permission. */
  testimonials: [] as Testimonial[],
  /** Photos of your own completed work. Put files in public/images/work/. */
  gallery: [] as Photo[],
  team: [] as TeamMember[],

  /** Starting price in rupees per category slug, e.g. { water: 600 } */
  priceFrom: {} as Record<string, number>,

  /** Google Analytics ID, e.g. "G-XXXXXXXXXX". Adds a consent banner too. */
  gaMeasurementId: "" as string,
};

/** Structured data so search engines know who and where this business is. */
export function localBusinessJsonLd(b: typeof business) {
  const sameAs = [
    b.socials.facebook,
    b.socials.instagram,
    b.socials.youtube,
    b.googleProfileUrl,
  ].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${b.siteUrl}/#business`,
    name: b.name,
    alternateName: ["QuickService", `${b.name} ${b.locality}`],
    description:
      "Water tanker, travels, auto, lorry, JCB, tractor, borewell drilling, septic tank cleaning, photography, wedding, plumber and electrician bookings in Aruppukottai.",
    url: b.siteUrl,
    telephone: b.phone.replaceAll(" ", ""),
    image: `${b.siteUrl}/images/quick-service-home.png`,
    areaServed: [b.locality, ...b.serviceAreas],
    address: {
      "@type": "PostalAddress",
      ...(b.address ? { streetAddress: b.address.replace(/,?\s*Aruppukottai\s*\d{6}$/, "") } : {}),
      ...(/\d{6}$/.test(b.address) ? { postalCode: b.address.slice(-6) } : {}),
      addressLocality: b.locality,
      addressRegion: b.region,
      addressCountry: "IN",
    },
    ...(b.email ? { email: b.email } : {}),
    ...(b.since ? { foundingDate: b.since } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function priceLabel(slug: string): string | null {
  const price = business.priceFrom[slug];
  return price ? `₹${price.toLocaleString("en-IN")}` : null;
}
