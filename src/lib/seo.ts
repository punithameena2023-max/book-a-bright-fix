/**
 * The words people search with, page by page, taken from Google's suggestions
 * for Aruppukottai. Everything said here must be true of the service: no prices,
 * opening hours or villages that the business has not confirmed.
 *
 * `metaTitle` and `metaDescription` are only read by search engines. The other
 * strings are visible on the page and translated in ta.ts.
 */

export type ServiceSeo = {
  metaTitle: string;
  metaDescription: string;
  heading: string;
  /** How a Tamil speaker would type it. */
  tamil: string;
  about: string;
  faqs: [question: string, answer: string][];
};

export const serviceSeo: Record<string, ServiceSeo> = {
  water: {
    metaTitle: "Water Tanker Supply in Aruppukottai",
    metaDescription:
      "Water tanker lorry supply in Aruppukottai, 1,000 to 10,000 litres, for homes, building work and functions. Call +91 90806 85844.",
    heading: "Water tanker supply in Aruppukottai",
    tamil: "அருப்புக்கோட்டை தண்ணீர் டேங்கர் லாரி",
    about:
      "Order a water tanker in Aruppukottai for your home, building site, shop or function. Tanker lorries are listed from 1,000 to 10,000 litres, so you can ask for a small water supply for a house or a large load for construction work.",
    faqs: [
      [
        "How do I order a water tanker in Aruppukottai?",
        "Choose the litres you need, add the delivery address and date, and send the request. You can also call our team.",
      ],
      [
        "Which tanker size do I need?",
        "A family of four uses about 540 litres a day, so 1,000 litres lasts roughly two days. Order no more than your sump or tank can hold.",
      ],
    ],
  },
  travel: {
    metaTitle: "Travels & Car Rental in Aruppukottai",
    metaDescription:
      "Travels in Aruppukottai: 5 and 7 seater cars, tempo traveller size vans and buses for local and outstation trips. Call +91 90806 85844.",
    heading: "Travels and car rental in Aruppukottai",
    tamil: "அருப்புக்கோட்டை டிராவல்ஸ் மற்றும் கார் வாடகை",
    about:
      "Book travels in Aruppukottai for local trips, temple visits, weddings, airport runs and outstation journeys. Choose a 5 or 7 seater car, a 19–20 seater van the size of a tempo traveller, or a 21–54 seater bus.",
    faqs: [
      [
        "What do I tell you when booking a vehicle?",
        "The pickup time and place, the destination, the number of passengers and whether it is one way or a round trip.",
      ],
      [
        "Can I book a van or bus for a wedding or tour?",
        "Yes. Choose the van or bus size and describe the trip. Our team confirms availability and the quote before you travel.",
      ],
    ],
  },
  auto: {
    metaTitle: "Auto Booking in Aruppukottai",
    metaDescription:
      "Book an auto in Aruppukottai for rides to the bus stand, railway station, hospital, school or shops. Call +91 90806 85844.",
    heading: "Auto booking in Aruppukottai",
    tamil: "அருப்புக்கோட்டை ஆட்டோ",
    about:
      "Book an auto in Aruppukottai for short rides around town: to the bus stand, the railway station, hospitals, schools and shops. Pick the distance, give your pickup point and destination, and say when you need it.",
    faqs: [
      [
        "How far can I travel by auto?",
        "Choose from 1–3 km, above 3 km to 5 km, or above 5 km. For long journeys, book a car instead.",
      ],
      [
        "How is the auto fare decided?",
        "It depends on the distance and the trip. Our team confirms it before the ride, and nothing is paid online.",
      ],
    ],
  },
  goods: {
    metaTitle: "Lorry & Mini Truck Transport, Aruppukottai",
    metaDescription:
      "Mini truck, semi truck and lorry booking in Aruppukottai for house shifting, building material and farm produce. Call +91 90806 85844.",
    heading: "Lorry and mini truck transport in Aruppukottai",
    tamil: "அருப்புக்கோட்டை லாரி, மினி லாரி போக்குவரத்து",
    about:
      "Book a mini truck, semi truck or lorry in Aruppukottai for house shifting, building materials, farm produce and shop stock. Loads range from under 1.5 tonnes, the size you would send in a Tata Ace, to above 40 tonnes.",
    faqs: [
      [
        "Which vehicle suits my load?",
        "Mini vehicles carry up to 3 tonnes, semi trucks 3 to 16 tonnes, and lorries above 16 tonnes.",
      ],
      [
        "Can I book a vehicle for house shifting?",
        "Yes. Choose the vehicle size and describe the goods, the loading point and the unloading point.",
      ],
    ],
  },
  heavy: {
    metaTitle: "JCB, Excavator & Crane in Aruppukottai",
    metaDescription:
      "JCB rental, excavator and hydra crane service in Aruppukottai for digging, levelling and lifting work. Call +91 90806 85844.",
    heading: "JCB, excavator and crane hire in Aruppukottai",
    tamil: "அருப்புக்கோட்டை ஜேசிபி, கிரேன் வாடகை",
    about:
      "Hire a JCB (backhoe loader), excavator or hydra crane in Aruppukottai for foundation digging, site levelling, demolition, drain work and lifting heavy material.",
    faqs: [
      [
        "How long can I hire a JCB for?",
        "Say how many hours or days you need in the booking. Our team confirms the rate before work starts.",
      ],
      [
        "What do you need to know about the site?",
        "The work location, what has to be done, and whether a large machine can get in.",
      ],
    ],
  },
  tractor: {
    metaTitle: "Tractor Rental in Aruppukottai",
    metaDescription:
      "Tractor rental in Aruppukottai for ploughing, rotavator, cultivator and trailer work. Call +91 90806 85844.",
    heading: "Tractor rental in Aruppukottai",
    tamil: "அருப்புக்கோட்டை டிராக்டர் வாடகை",
    about:
      "Rent a tractor in Aruppukottai for your farm or site: ploughing and land preparation, rotavator work, cultivator work, or a tractor with trailer to carry loads.",
    faqs: [
      [
        "Which tractor services can I book?",
        "Ploughing and land preparation, rotavator, cultivator, and tractor with trailer.",
      ],
      [
        "How is the tractor charge worked out?",
        "It depends on the work and the hours. Give the land size or duration and our team confirms the quote first.",
      ],
    ],
  },
  borewell: {
    metaTitle: "Borewell Cleaning in Aruppukottai",
    metaDescription:
      "Borewell cleaning service in Aruppukottai with small and large vehicles, for muddy water or low supply. Call +91 90806 85844.",
    heading: "Borewell cleaning in Aruppukottai",
    tamil: "அருப்புக்கோட்டை போர்வெல் சுத்தம்",
    about:
      "Book borewell cleaning in Aruppukottai when the water turns muddy, smells, or the motor draws less than before. Choose a small or large service vehicle and tell us the approximate depth.",
    faqs: [
      [
        "When should a borewell be cleaned?",
        "Common signs are muddy or sandy water, a bad smell, or a clear drop in water from the motor.",
      ],
      [
        "Which borewell cleaning vehicle should I choose?",
        "If you are not sure, tell us the depth and pipe size if you know them. The provider confirms the requirement before the price is final.",
      ],
    ],
  },
  septic: {
    metaTitle: "Septic Tank Cleaning in Aruppukottai",
    metaDescription:
      "Septic tank cleaning lorry in Aruppukottai, small and large vacuum tankers for houses, shops and halls. Contact +91 90806 85844.",
    heading: "Septic tank cleaning in Aruppukottai",
    tamil: "அருப்புக்கோட்டை செப்டிக் டேங்க் கிளீனிங் வண்டி",
    about:
      "Book a septic tank cleaning lorry in Aruppukottai for a house, shop, school or marriage hall. You can ask for a small or a large vacuum tanker vehicle.",
    faqs: [
      [
        "How do I know the septic tank is full?",
        "Slow-draining toilets, a bad smell near the tank, or water standing above it are common signs.",
      ],
      [
        "Should I ask for a small or large vehicle?",
        "Tell us the tank size if you know it. A house tank usually needs less than a school or hall.",
      ],
    ],
  },
  photography: {
    metaTitle: "Photographers & Videography, Aruppukottai",
    metaDescription:
      "Photographers in Aruppukottai for weddings, pre-wedding, baby shower and baby photoshoots, photo and video. Call +91 90806 85844.",
    heading: "Photographers in Aruppukottai",
    tamil: "அருப்புக்கோட்டை போட்டோ மற்றும் வீடியோ",
    about:
      "Book photographers and videographers in Aruppukottai for weddings, pre-wedding shoots, baby showers, baby photoshoots and events. Choose photography, videography or both.",
    faqs: [
      [
        "How early should I book a wedding photographer?",
        "Auspicious dates fill up, so book as soon as the date and venue are fixed.",
      ],
      [
        "Can I book only videography?",
        "Yes. Choose photography, videography or both when you send the request.",
      ],
    ],
  },
  "real-estate": {
    metaTitle: "Real Estate in Aruppukottai",
    metaDescription:
      "House for sale or land for sale in Aruppukottai? Tell us what you want to buy or sell and reach a local agent. Call +91 90806 85844.",
    heading: "Real estate help in Aruppukottai",
    tamil: "அருப்புக்கோட்டை வீடு, நிலம் வாங்க விற்க",
    about:
      "Looking for a house or land for sale in Aruppukottai, or want to sell one? Send your requirement and we will help connect you with a local real estate agent.",
    faqs: [
      [
        "What should I include in a property request?",
        "The area, the property type, such as a 2BHK house or a 5 cent plot, and your budget or expected price.",
      ],
      [
        "Are my property details made public?",
        "No. Your property details stay private and are never published without your permission.",
      ],
    ],
  },
  "acting-drivers": {
    metaTitle: "Acting Driver in Aruppukottai",
    metaDescription:
      "Acting driver in Aruppukottai to drive your own car, for local and outstation trips or a full day. Contact +91 90806 85844.",
    heading: "Acting drivers in Aruppukottai",
    tamil: "அருப்புக்கோட்டை ஆக்டிங் டிரைவர்",
    about:
      "Hire an acting driver in Aruppukottai to drive your own car: local one-way or round trips, outstation journeys, or a full day.",
    faqs: [
      [
        "Does an acting driver bring a car?",
        "No. This service provides a driver for your own car.",
      ],
      [
        "Can I book a driver for an outstation trip?",
        "Yes. Choose outstation one way or round trip, and give the dates and destination.",
      ],
    ],
  },
  marriage: {
    metaTitle: "Wedding Services in Aruppukottai",
    metaDescription:
      "Wedding photography, bridal makeup, mehendi, marriage pandhal, dancers and drums in Aruppukottai. Call +91 90806 85844.",
    heading: "Wedding services in Aruppukottai",
    tamil: "அருப்புக்கோட்டை திருமண சேவைகள்",
    about:
      "Plan your wedding in Aruppukottai with marriage photography and videography, bridal makeup, mehendi, pandhal and tent, dance performers and traditional drums, all requested from one place.",
    faqs: [
      [
        "What should I book first for a wedding?",
        "Fix the date, time and venue, then arrange the pandhal and photographer, and then makeup, mehendi and music.",
      ],
      [
        "Can I ask for several wedding services?",
        "Yes. Send a request for each one you need with the same date, and our team will follow up.",
      ],
    ],
  },
  local: {
    metaTitle: "Plumber, Electrician & Painter, Aruppukottai",
    metaDescription:
      "Plumber, electrician, painter, AC service, mehandi and makeup artist in Aruppukottai. Contact number: +91 90806 85844.",
    heading: "Plumber, electrician and painter in Aruppukottai",
    tamil: "அருப்புக்கோட்டை பிளம்பர், எலக்ட்ரீஷியன், பெயிண்டர்",
    about:
      "Find a plumber, electrician, painter, AC mechanic, mehandi artist or makeup artist in Aruppukottai. Plumbing covers pipe leaks, taps and bathroom fittings. Electrical work covers wiring, repairs and installation. AC mechanics handle servicing and repair.",
    faqs: [
      [
        "Can I book a painter for a whole house?",
        "Yes. Describe the rooms or area, and whether it is interior or exterior painting.",
      ],
      [
        "Can I book AC service in Aruppukottai?",
        "Yes. You can ask for an AC mechanic for servicing, maintenance and repair.",
      ],
    ],
  },
};
