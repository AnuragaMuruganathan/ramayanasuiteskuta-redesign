export const BOOKING_BASE =
  "https://www.swiftbook.io/inst/#home?propertyId=701Mzo95eIFdITlliJm4zHYnxz5ABcRSLvYf9UvjE1NDk=&JDRN=Y&m_currency=IDR";

export function bookingUrl(opts: { checkIn?: string; checkOut?: string; promo?: string } = {}) {
  const p = new URLSearchParams();
  p.set("checkIn", opts.checkIn ?? "");
  p.set("checkOut", opts.checkOut ?? "");
  p.set("promoCode", opts.promo ?? "");
  return `${BOOKING_BASE}&${p.toString()}`;
}

export const NAV = [
  { id: "rooms", label: "Rooms" },
  { id: "dining", label: "Dining" },
  { id: "experiences", label: "Experiences" },
  { id: "gallery", label: "Gallery" },
  { id: "facilities", label: "Facilities" },
  { id: "meetings", label: "Meetings" },
  { id: "offers", label: "Offers" },
  { id: "contact", label: "Contact" },
] as const;

export const CONTACT = {
  name: "Ramayana Suites & Resort",
  address: "Jl. Bakung Sari, Kuta, Badung, Bali 80361",
  phones: ["+62 361 751864", "+62 361 751866"],
  whatsapp: { label: "+62 878 5718 6056", href: "https://wa.me/6287857186056" },
  email: "reservations@ramayanasuiteskuta.com",
  map: "https://maps.google.com/maps?q=Ramayana%20Suites%20%26%20Resort%2C%20Jl.%20Bakung%20Sari%2C%20Kuta%2C%20Bali&z=16&output=embed",
  social: [
    { label: "Instagram", href: "https://instagram.com/ramayanasuites" },
    { label: "Facebook", href: "https://www.facebook.com/ramayanasuites/" },
    { label: "YouTube", href: "https://www.youtube.com/channel/UC5rP03JAc2FjvtDQ01H0lYw" },
    {
      label: "Tripadvisor",
      href: "https://www.tripadvisor.com/Hotel_Review-g297697-d17341165-Reviews-Ramayana_Suites_Resorts-Kuta_Kuta_District_Bali.html",
    },
  ],
};

export type Room = {
  slug: string;
  name: string;
  short: string;
  intro: string;
  view: string;
  beds: string;
  guests: string;
  size: string;
  extraBed: string;
  suite: boolean;
  features: string[];
  images: string[];
};

const BASE_FEATURES = [
  "Air conditioning",
  "High-speed Wi-Fi",
  "Sensatia amenities",
  "Mini bar",
  "Safe box",
  "Hairdryer",
  "Iron & ironing board",
  "In-room services",
];

export const ROOMS: Room[] = [
  {
    slug: "grand-deluxe-room",
    name: "Grand Deluxe Room",
    short: "Balinese décor with a balcony or terrace over the garden or town.",
    intro:
      "Adorned with traditional Balinese décor, with urban or garden views from your balcony or terrace and interiors that pair modern comfort with cultural heritage.",
    view: "Garden or city",
    beds: "King or twin beds",
    guests: "2 adults + 1 child",
    size: "35 sqm",
    extraBed: "1 single bed (charged)",
    suite: false,
    features: ["42-inch LCD TV", ...BASE_FEATURES],
    images: ["grand-deluxe-1", "grand-deluxe-2", "grand-deluxe-3"],
  },
  {
    slug: "family-room",
    name: "Family Room",
    short: "A king and two twins under locally sourced wooden architecture.",
    intro:
      "Ample space for four, with a king-sized bed and two twins, wrapped in Balinese décor and locally sourced wooden architecture.",
    view: "Resort",
    beds: "1 king + 2 single beds",
    guests: "4 adults",
    size: "65 sqm",
    extraBed: "Not available",
    suite: false,
    features: ["42-inch LCD smart TV", "Bathtub", ...BASE_FEATURES],
    images: ["family-room-1", "family-room-2", "family-room-3"],
  },
  {
    slug: "family-deluxe-interconnecting",
    name: "Family Deluxe Interconnecting",
    short: "Connecting rooms so the family stays close, each with its own retreat.",
    intro:
      "Connecting doors keep the family close while everyone enjoys their own retreat, with modern amenities and Balinese-inspired décor.",
    view: "Garden or city",
    beds: "1 king + 2 single beds",
    guests: "4 adults",
    size: "72 sqm",
    extraBed: "Not available",
    suite: false,
    features: ["42-inch LCD TV", ...BASE_FEATURES],
    images: ["family-deluxe-1", "family-deluxe-2", "family-deluxe-3"],
  },
  {
    slug: "premier-suite",
    name: "Premier Suite",
    short: "A separate bedroom and a thoughtfully designed bathroom.",
    intro:
      "A spacious layout with a separate bedroom, well-appointed amenities and a thoughtfully designed bathroom for a relaxing stay.",
    view: "Garden or city",
    beds: "King or twin beds",
    guests: "2 adults + 1 child",
    size: "35 sqm",
    extraBed: "Sofa bed (charged)",
    suite: false,
    features: ["42-inch LCD smart TV", "Water dispenser", ...BASE_FEATURES],
    images: ["premier-suite-1", "premier-suite-2", "premier-suite-3"],
  },
  {
    slug: "resort-suite",
    name: "Resort Suite",
    short: "Glimpses of the ocean or garden from a private balcony.",
    intro:
      "A tranquil suite with glimpses of the sparkling ocean or garden from your private balcony, and a welcome fruit platter on arrival.",
    view: "Partial ocean or garden",
    beds: "King bed",
    guests: "2 guests",
    size: "50 sqm",
    extraBed: "Not available",
    suite: true,
    features: ["Welcome Bintang beers", "42-inch LCD TV", "Bathtub", "Balcony", ...BASE_FEATURES],
    images: ["resort-suite-1", "resort-suite-2", "resort-suite-3"],
  },
  {
    slug: "family-premier-suite",
    name: "Family Premier Suite",
    short: "A kitchenette and a generous living area for family holidays.",
    intro:
      "A king bed, twin beds, a kitchenette and a spacious living area: room for everyone to relax in refined Balinese style.",
    view: "Resort",
    beds: "1 king + 2 single beds",
    guests: "4 adults",
    size: "65 sqm",
    extraBed: "Not available",
    suite: true,
    features: ["42-inch LCD smart TV", "Kitchenette", "Water dispenser", ...BASE_FEATURES],
    images: ["family-premier-1", "family-premier-2", "family-premier-3"],
  },
  {
    slug: "honeymoon-suite",
    name: "Honeymoon Suite",
    short: "A four-poster bed and a free-standing bathtub, made for two.",
    intro:
      "A romantic sanctuary for two, with an inviting four-poster bed and a free-standing bathtub where your Balinese love story begins.",
    view: "Garden and pool",
    beds: "King bed",
    guests: "2 adults",
    size: "55 sqm",
    extraBed: "Not available",
    suite: true,
    features: ["Welcome Bintang beers", "Android TV", "Bathtub", "Kitchenette", "Balcony", ...BASE_FEATURES],
    images: ["honeymoon-suite-1", "honeymoon-suite-2", "honeymoon-suite-3", "honeymoon-suite-4"],
  },
  {
    slug: "prestige-suite",
    name: "Prestige Suite",
    short: "Spacious living, a serene bedroom and balcony views.",
    intro:
      "Modern comfort and Balinese design, with spacious living areas, serene bedrooms and rejuvenating balcony views.",
    view: "Garden",
    beds: "King or twin beds",
    guests: "2 adults + 1 child",
    size: "65 sqm",
    extraBed: "Sofa bed (charged)",
    suite: true,
    features: ["Welcome Bintang beers", "Android TV", "Kitchenette", "Balcony", ...BASE_FEATURES],
    images: ["prestige-suite-1", "prestige-suite-2", "prestige-suite-3", "prestige-suite-4", "prestige-suite-5", "prestige-suite-6"],
  },
  {
    slug: "royal-family-suite",
    name: "Royal Family Suite",
    short: "Interconnecting suites balancing privacy and togetherness.",
    intro:
      "Interconnecting suites with a king bed and two singles, modern bedrooms and shared living areas for a heritage-inspired family holiday.",
    view: "Garden",
    beds: "1 king + 2 single beds",
    guests: "4 adults",
    size: "100 sqm",
    extraBed: "Sofa bed (charged)",
    suite: true,
    features: ["Android TV", "Kitchenette", "Balcony", ...BASE_FEATURES],
    images: ["royal-family-1", "royal-family-2", "royal-family-3"],
  },
  {
    slug: "two-bedroom-suite",
    name: "Two Bedroom Suite",
    short: "Two bedrooms, a kitchenette and a private balcony.",
    intro:
      "A haven for families or groups: two well-appointed bedrooms, a kitchenette and a private balcony amid Kuta's vibrant atmosphere.",
    view: "Garden",
    beds: "1 king + 2 single beds",
    guests: "4 adults",
    size: "90 sqm",
    extraBed: "Sofa bed (charged)",
    suite: true,
    features: ["Welcome Bintang beers", "Android TV", "Bathtub and rain shower", "Kitchenette", "Balcony", ...BASE_FEATURES],
    images: ["two-bedroom-1", "two-bedroom-2", "two-bedroom-3", "two-bedroom-4", "two-bedroom-5", "two-bedroom-6"],
  },
  {
    slug: "presidential-suite",
    name: "Presidential Suite",
    short: "A private terrace with panoramic views over the gardens.",
    intro:
      "Panoramic views of the resort's green landscape from a private terrace, with Balinese architecture, lavish details and spacious living areas.",
    view: "Garden and pool",
    beds: "King bed",
    guests: "2 adults",
    size: "95 sqm",
    extraBed: "Not available",
    suite: true,
    features: ["42-inch LCD TV", "Bathtub and rain shower", "Kitchenette", "Balcony", ...BASE_FEATURES],
    images: ["presidential-1", "presidential-2", "presidential-3", "presidential-4"],
  },
];

export const SUITE_BENEFITS = [
  "Suite Lounge access before check-in and after check-out",
  "Daily afternoon tea",
  "Buffet breakfast at Gabah",
  "15% off Taman Safari Bali, Jungle Hopper Legend package",
];

export type Venue = {
  id: string;
  name: string;
  cuisine: string;
  hours: string;
  openFor: string;
  phone: string;
  text: string;
  images: string[];
};

export const VENUES: Venue[] = [
  {
    id: "gabah",
    name: "Gabah Restaurant",
    cuisine: "Indonesian & international",
    hours: "6:30 – 12:00",
    openFor: "Breakfast & lunch",
    phone: "+62 361 751864",
    text: "Bebek Betutu, Nasi Campur and fresh Jamu. Travelers' Choice Best of the Best 2026.",
    images: ["gabah-1", "gabah-2", "gabah-3", "gabah-4", "gabah-5"],
  },
  {
    id: "aldente",
    name: "Al Dente",
    cuisine: "Italian",
    hours: "11:00 – 24:00",
    openFor: "Lunch, dinner & high tea",
    phone: "+62 813 2603 4458",
    text: "Handmade pasta, cheese-wheel classics and pizza, with live music in the lounge.",
    images: ["aldente-1", "aldente-2", "aldente-3", "aldente-4"],
  },
  {
    id: "kinthai",
    name: "Kin Thai Kitchen",
    cuisine: "Thai",
    hours: "11:00 – 23:00",
    openFor: "Lunch & dinner",
    phone: "+62 815 2948 4716",
    text: "Pad Thai, Tom Yum and fragrant curries with bold, fresh flavour.",
    images: ["kinthai-1", "kinthai-2", "kinthai-3", "kinthai-4"],
  },
  {
    id: "poolbar",
    name: "Pool Bar",
    cuisine: "Cocktails & refreshments",
    hours: "6:30 – 22:00",
    openFor: "Light meals, snacks & drinks",
    phone: "+62 361 751864",
    text: "Cocktails and light bites on the warm wooden deck by the water.",
    images: ["poolbar-1", "poolbar-2", "poolbar-3", "poolbar-4"],
  },
];

export type Facility = { id: string; name: string; text: string; images: string[] };

export const FACILITIES: Facility[] = [
  {
    id: "pool",
    name: "Pool",
    text: "The heart of the resort, ringed by sunbeds and tropical green.",
    images: ["pool-curve", "pool-loungers", "pool-aerial"],
  },
  {
    id: "suite-lounge",
    name: "Suite Lounge",
    text: "For suite guests: early arrival, late departure, snacks and quiet.",
    images: ["suite-lounge-1", "suite-lounge-2", "suite-lounge-3"],
  },
  {
    id: "ritual-spa",
    name: "Ritual Spa",
    text: "Balinese massage and reflexology with natural oils.",
    images: ["spa-suite", "spa-bath", "spa-reception"],
  },
  {
    id: "gym",
    name: "Gym",
    text: "Cardio and free weights in natural light.",
    images: ["gym-1", "gym-2", "gym-3"],
  },
  {
    id: "kids",
    name: "Kids Playground",
    text: "Games and room to play for younger guests.",
    images: ["kids-1", "kids-2", "kids-3"],
  },
  {
    id: "business",
    name: "Business Center",
    text: "Workstations, printing and fast internet.",
    images: ["business-1", "business-2", "business-3"],
  },
  {
    id: "laundrette",
    name: "Laundrette",
    text: "Self-service, open 24 hours.",
    images: ["laundry-1", "laundry-2", "laundry-3"],
  },
];

export const ACTIVITIES = [
  { day: "Monday", name: "Sate Lilit", image: "sate-lilit" },
  { day: "Tuesday", name: "Coconut leaf weaving", image: "weaving" },
  { day: "Wednesday", name: "Costume photoshoot", image: "costume" },
  { day: "Thursday", name: "Canang Sari making", image: "canang" },
  { day: "Friday", name: "Traditional Jamu", image: "jamu" },
  { day: "Saturday", name: "Balinese dance", image: "dance-lesson-2" },
];

export const TREATMENTS = [
  {
    name: "Ritual Traditional Massage",
    text: "Our signature Balinese full-body massage: gentle stretching, acupressure and soothing strokes.",
  },
  {
    name: "Asian Foot Reflexology",
    text: "Pressure on the reflex points rebalances the body and soothes aching muscles. House frangipani oil.",
  },
];

export const BALLROOM = {
  name: "Laksmana Ballroom",
  size: "200 sqm",
  height: "10 m",
  capacity: [
    { style: "Theatre", pax: "130" },
    { style: "Reception", pax: "165" },
    { style: "Banquet", pax: "100" },
    { style: "Round table", pax: "88" },
    { style: "Classroom", pax: "80" },
    { style: "U-shape", pax: "60" },
  ],
  facilities:
    "Sound system with 2 wireless microphones, Wi-Fi, projector, LCD screen, flip chart, stationery and mineral water.",
};

export type Offer = {
  id: string;
  title: string;
  text: string;
  points: string[];
  image: string;
  promo?: string;
};

export const OFFERS: Offer[] = [
  {
    id: "early-year",
    title: "Early Year Deals 2027",
    text: "Direct booking rates across all room categories from IDR 1.1 million, with no minimum stay.",
    points: [
      "Daily breakfast",
      "Afternoon tea for selected rooms",
      "Poolside pizza for suite guests",
      "15-minute photo session",
      "Book 3 Dec 2026 – 28 Feb 2027, stay until 30 Jun 2027",
    ],
    image: "offer-early-year",
    promo: "EYD2027",
  },
  {
    id: "festive",
    title: "A Festive Stay, A Table to Remember",
    text: "A Christmas escape with festive dining, private moments and celebrations for the whole family.",
    points: ["Christmas Day brunch on 25 December 2026", "Daily breakfast for 2–4 persons", "Festive photo session", "Christmas activities for kids"],
    image: "offer-festive",
  },
  {
    id: "experience",
    title: "Your Experience Matters",
    text: "A thank-you Lucky Draw voucher with up to 20% off your next Ramayana experience.",
    points: ["5–20% off selected rooms", "Minimum stay of 5 nights applies"],
    image: "offer-experience",
  },
  {
    id: "ferry",
    title: "Ramayana x Ekajaya Fast Ferry",
    text: "15% off Ekajaya Fast Ferry for in-house guests: Gili, Nusa and Lombok made easy.",
    points: ["15% off ferry services", "For in-house guests"],
    image: "offer-ferry",
  },
  {
    id: "waterbom",
    title: "Ramayana x Waterbom Bali",
    text: "20% off the published rate at Asia's number one waterpark for in-house guests.",
    points: ["20% off published rates", "Valid 1 Oct 2026 – 31 Mar 2027"],
    image: "offer-waterbom",
  },
  {
    id: "safari",
    title: "Ramayana x Bali Safari Marine Park",
    text: "15% off Bali Safari & Marine Park entrance when you book direct.",
    points: ["15% off entrance fees", "Book direct on our website"],
    image: "offer-safari",
  },
  {
    id: "pepito",
    title: "Ramayana x Pepito Market",
    text: "Shop today, stay tomorrow: spend Rp 400,000 at selected Pepito Market outlets and earn stay rewards.",
    points: ["Minimum spend Rp 400,000 in one receipt", "Selected Pepito Market outlets"],
    image: "offer-pepito",
  },
  {
    id: "bca",
    title: "Suite Escape with BCA",
    text: "Stay 4, pay 3 in suites from the Resort Suite upward, paid with eligible BCA cards.",
    points: ["Stay 4, pay 3", "20% savings on food at Gabah and Al Dente", "Valid 3 Mar 2026 – 31 Jan 2027"],
    image: "offer-bca",
    promo: "BCA26",
  },
  {
    id: "atlas",
    title: "Atlas Beach Escape",
    text: "Complimentary entry to Atlas Beach Club and Atlas Super Club for groups of up to 10.",
    points: ["Complimentary entry", "15% off food & beverage or daybed minimum spend"],
    image: "offer-atlas",
  },
  {
    id: "kuta-stay",
    title: "Ramayana Kuta Stay Direct Special",
    text: "Special rates, daily breakfast and full resort access with no minimum stay.",
    points: ["Daily breakfast", "Special rates for all room types", "Complimentary daily resort activities"],
    image: "offer-kuta-stay",
  },
];

export const GALLERY: Record<string, string[]> = {
  Resort: ["resort-entrance", "pool-garden", "lumbung-suite", "lounge-garden", "pool-deck", "pool-curve", "lumbung-night", "suite-lounge-1", "pool-loungers"],
  Rooms: ["presidential-1", "honeymoon-suite-1", "prestige-suite-1", "two-bedroom-1", "resort-suite-1", "premier-suite-1", "prestige-suite-3", "honeymoon-suite-2", "presidential-3"],
  Dining: ["gabah-1", "aldente-1", "kinthai-1", "poolbar-1", "aldente-3", "feast-platter", "kinthai-3", "gabah-4", "buffet-fruit"],
  Culture: ["fire-dance", "gamelan", "dance-lesson", "canang", "weaving", "costume", "offering", "couple-pavilion", "sate-lilit"],
  Wellness: ["spa-suite", "spa-massage", "spa-bath", "spa-room", "singing-bowl", "bath-painting", "balcony-tea", "robe-window", "spa-tea"],
};

/** Partner and direct-booking perks, one line each, for the offers list. */
export const PERKS = [
  { name: "Waterbom Bali", perk: "20% off" },
  { name: "Bali Safari & Marine Park", perk: "15% off" },
  { name: "Ekajaya Fast Ferry", perk: "15% off" },
  { name: "Suite Escape with BCA", perk: "Stay 4, pay 3" },
  { name: "Atlas Beach Club", perk: "Free entry" },
  { name: "Your next stay", perk: "Up to 20% off" },
  { name: "Christmas Day brunch", perk: "25 December" },
];
