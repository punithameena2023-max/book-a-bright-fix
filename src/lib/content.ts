/**
 * Website copy that is true of how Quick Service works today.
 * Strings are written in English and translated in src/lib/ta.ts.
 */

export const faqs: [string, string][] = [
  [
    "Where is Quick Service available?",
    "Our initial service area is Aruppukkottai, Tamil Nadu, India. New locations will be announced as we expand.",
  ],
  [
    "Is my booking confirmed immediately?",
    "No. Submitting a request gives you a booking reference. Our team reviews availability and the scope, then updates your booking status.",
  ],
  [
    "How much will my service cost?",
    "Prices depend on the work or journey. The team confirms the scope and quote before the service. This platform does not collect payments online at this stage.",
  ],
  [
    "How are service providers approved?",
    "Providers submit their business and contact details. Only administrators can approve an application and make the provider active.",
  ],
  [
    "Can I cancel a request?",
    "You can cancel pending or accepted requests from your account. For an assigned or ongoing job, message our team. No cancellation fees are specified on the platform.",
  ],
  [
    "Can I save my details?",
    "Yes. Sign in and save your name, mobile number and address in your profile. You can use these for a new booking and review them before submitting.",
  ],
  [
    "How do I get booking updates?",
    "Your account displays your current booking status and in-app notifications. Booking emails and SMS are not enabled until the relevant integrations are configured.",
  ],
  [
    "How do I contact the team?",
    "Send a message from your booking, or use the Contact page for general enquiries.",
  ],
];

export const trustPoints = [
  {
    title: "Providers apply first",
    text: "Each provider sends their business and contact details. Only our administrators can approve them.",
  },
  {
    title: "A person reads every request",
    text: "A booking is not automatic. We check availability and the scope, then update your status.",
  },
  {
    title: "The quote comes before the work",
    text: "We agree the scope and price with you before the service. No payment is taken online.",
  },
];

export const workPhotos: { slug: string; src: string; title: string }[] = [
  { slug: "water", src: "/images/optimized/cat-water.webp", title: "Water Supply" },
  { slug: "travel", src: "/images/optimized/cat-travel.webp", title: "Car, Van & Bus Travel" },
  { slug: "marriage", src: "/images/optimized/marriage-shoot.webp", title: "Marriage Services" },
  { slug: "tractor", src: "/images/optimized/cat-tractor.webp", title: "Tractor Service" },
  { slug: "heavy", src: "/images/optimized/cat-heavy-equipment.webp", title: "Heavy Equipment" },
  { slug: "local", src: "/images/optimized/cat-local-services.webp", title: "Local Services" },
];

export type Tip = {
  slug: string;
  title: string;
  summary: string;
  image: string;
  category: string;
  sections: { heading: string; text: string }[];
};

export const tips: Tip[] = [
  {
    slug: "water-tanker-size",
    title: "How much water should you order?",
    summary: "Work out the tanker size from your household, and what to check before it arrives.",
    image: "/images/optimized/cat-water.webp",
    category: "water",
    sections: [
      {
        heading: "Count litres per day",
        text: "A common planning figure in India is about 135 litres per person a day. A family of four uses about 540 litres, so 1,000 litres lasts roughly two days.",
      },
      {
        heading: "Check your storage first",
        text: "Order no more than your sump or tank can hold. Tankers are listed from 1,000 to 10,000 litres.",
      },
      {
        heading: "Tell us about access",
        text: "Mention narrow lanes, gates, or an overhead tank in your booking, so we can plan for it before we confirm.",
      },
    ],
  },
  {
    slug: "booking-a-vehicle",
    title: "What to tell us when you book a vehicle",
    summary: "A few details up front mean a clearer quote and fewer phone calls.",
    image: "/images/optimized/cat-travel.webp",
    category: "travel",
    sections: [
      {
        heading: "Date, time and places",
        text: "Give the pickup time, pickup point and destination. Say whether it is one way or a return trip.",
      },
      {
        heading: "People and luggage",
        text: "The number of passengers and bags decides whether a car, a van or a bus fits.",
      },
      {
        heading: "Waiting and night stays",
        text: "If the driver needs to wait at a function or stay overnight, say so before the quote is agreed.",
      },
    ],
  },
  {
    slug: "wedding-planning-order",
    title: "Planning a wedding: what to book first",
    summary: "The services that fill up around auspicious dates, and a sensible order to arrange them.",
    image: "/images/optimized/marriage-shoot.webp",
    category: "marriage",
    sections: [
      {
        heading: "Fix the date and place",
        text: "Every other booking depends on the muhurtham date, the time and the venue.",
      },
      {
        heading: "Then pandhal and photography",
        text: "Arrange the tent or pandhal and the photographer next. Good dates are busy, so ask early.",
      },
      {
        heading: "Then makeup, mehendi and music",
        text: "Bridal makeup, mehendi, dancers and traditional drums can follow once the timings are clear.",
      },
    ],
  },
];
