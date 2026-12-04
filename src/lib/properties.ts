export type PropertyType = "Estate" | "Villa" | "Penthouse" | "Modern" | "Townhouse" | "Waterfront";
export type PropertyStatus = "For Sale" | "New Listing" | "Under Offer" | "Exclusive";

export type Property = {
  slug: string;
  title: string;
  tagline: string;
  status: PropertyStatus;
  type: PropertyType;
  price: number;
  neighborhood: string;
  city: string;
  state: string;
  market: string;
  beds: number;
  baths: number;
  sqft: number;
  lotAcres?: number;
  yearBuilt: number;
  garage: number;
  images: string[];
  description: string[];
  highlights: string[];
  amenities: string[];
  agentId: string;
  featured?: boolean;
  collection: "Waterfront" | "Sky Residences" | "Grand Estates" | "Modern Architecture" | "Wine & Country";
};

export const properties: Property[] = [
  {
    slug: "the-halcyon-residence",
    title: "The Halcyon Residence",
    tagline: "Architectural calm above the canyon",
    status: "Exclusive",
    type: "Modern",
    price: 14850000,
    neighborhood: "Trousdale Estates",
    city: "Beverly Hills",
    state: "CA",
    market: "Los Angeles",
    beds: 6,
    baths: 8,
    sqft: 9400,
    lotAcres: 0.9,
    yearBuilt: 2022,
    garage: 4,
    images: [
      "1613490493576-7fde63acd811",
      "1600607687939-ce8a6c25118c",
      "1618221195710-dd6b41faaea6",
      "1552321554-5fefe8c9ef14",
      "1512917774080-9991f1c4c750",
    ],
    description: [
      "Set behind a private motor court in Trousdale Estates, The Halcyon Residence pairs disciplined modern lines with unusual warmth. Floor-to-ceiling glass dissolves the boundary between the great room and a 75-foot lap pool, while white oak and honed travertine soften every surface.",
      "The primary suite occupies its own wing with a sitting room, two dressing rooms and a spa bath that opens to a walled meditation garden. Below, a lower level offers a screening room, wellness studio and a temperature-controlled gallery for 900 bottles.",
    ],
    highlights: ["75-ft infinity lap pool", "Canyon and city light views", "Private motor court", "Smart-home automation"],
    amenities: ["Home cinema", "Wine gallery", "Wellness studio", "Chef's kitchen", "Outdoor kitchen", "Staff quarters", "EV charging", "Solar"],
    agentId: "james-holloway",
    featured: true,
    collection: "Modern Architecture",
  },
  {
    slug: "villa-serena",
    title: "Villa Serena",
    tagline: "Mediterranean grace on the water",
    status: "New Listing",
    type: "Villa",
    price: 9750000,
    neighborhood: "Gables Estates",
    city: "Coral Gables",
    state: "FL",
    market: "Miami",
    beds: 7,
    baths: 8,
    sqft: 8200,
    lotAcres: 1.1,
    yearBuilt: 2019,
    garage: 3,
    images: [
      "1613977257363-707ba9348227",
      "1560448204-e02f11c3d0e2",
      "1717429541792-5c59021d6ceb",
      "1540518614846-7eded433c457",
      "1599809275671-b5942cabc7a2",
    ],
    description: [
      "Villa Serena captures the slow luxury of Florida waterfront living. A loggia of limestone arches frames a resort-style pool and 120 feet of deep-water dockage with direct ocean access, minutes from Biscayne Bay.",
      "Inside, double-height living spaces are washed in light and finished with Italian marble, reclaimed oak and hand-plastered walls. A family kitchen, separate catering kitchen and summer dining room make large gatherings feel effortless.",
    ],
    highlights: ["120 ft deep-water dock", "No fixed bridges to the bay", "Hurricane-rated glass", "Guest house"],
    amenities: ["Resort pool", "Boat lift", "Summer kitchen", "Gym", "Guest casita", "Generator", "Elevator", "Gated entry"],
    agentId: "claire-donovan",
    featured: true,
    collection: "Waterfront",
  },
  {
    slug: "skyline-penthouse-52",
    title: "Skyline Penthouse 52",
    tagline: "Manhattan at your feet",
    status: "For Sale",
    type: "Penthouse",
    price: 18500000,
    neighborhood: "Tribeca",
    city: "New York",
    state: "NY",
    market: "New York",
    beds: 4,
    baths: 5,
    sqft: 5600,
    yearBuilt: 2021,
    garage: 2,
    images: [
      "1568115286680-d203e08a8be6",
      "1600573472550-8090b5e0745e",
      "1617806118233-18e1de247200",
      "1505693416388-ac5ce068fe85",
      "1776363116182-51694a04a1d5",
    ],
    description: [
      "Crowning a celebrated Tribeca tower, Penthouse 52 delivers 360-degree views from the Hudson to the Brooklyn Bridge. Twelve-foot ceilings and a 60-foot corner great room frame the skyline like a living artwork.",
      "A private terrace wraps three sides of the residence with an outdoor kitchen and plunge pool. Residents enjoy a full-service building with a 24-hour doorman, spa, 75-foot pool, private dining room and valet parking.",
    ],
    highlights: ["Full-floor penthouse", "2,100 sq ft wraparound terrace", "Private plunge pool", "Two deeded parking spaces"],
    amenities: ["24-hour concierge", "Residents' spa", "Indoor pool", "Private dining", "Fitness club", "Children's playroom", "Storage", "Valet"],
    agentId: "andre-coleman",
    featured: true,
    collection: "Sky Residences",
  },
  {
    slug: "buckhead-manor",
    title: "Buckhead Manor",
    tagline: "Southern stature, modern soul",
    status: "Exclusive",
    type: "Estate",
    price: 6295000,
    neighborhood: "Tuxedo Park",
    city: "Atlanta",
    state: "GA",
    market: "Atlanta",
    beds: 6,
    baths: 7,
    sqft: 10100,
    lotAcres: 2.3,
    yearBuilt: 2016,
    garage: 4,
    images: [
      "1505843513577-22bb7d21e455",
      "1635108197695-05184e426907",
      "1600210491892-03d54c0aaf87",
      "1560185893-a55cbc8c57e8",
      "1702441831852-669adb6e762f",
    ],
    description: [
      "Approached by a gated, tree-lined drive in Tuxedo Park, Buckhead Manor balances classic Georgian presence with the open, light-filled flow modern families love. More than two acres of landscaped grounds include a pool pavilion, sport court and kitchen garden.",
      "The main level centers on a chandelier-lit dining room that seats sixteen, a vaulted family room and a scullery kitchen. Upstairs, every bedroom has its own bath, and the primary suite opens to a private terrace above the gardens.",
    ],
    highlights: ["2.3 gated acres", "Pool pavilion with fireplace", "Sport court", "Minutes to Buckhead Village"],
    amenities: ["Pool & spa", "Outdoor kitchen", "Media room", "Wine cellar", "Home office", "Gym", "Elevator", "Four-car garage"],
    agentId: "marcus-whitfield",
    featured: true,
    collection: "Grand Estates",
  },
  {
    slug: "cedar-and-glass-house",
    title: "Cedar & Glass House",
    tagline: "Hill Country modernism",
    status: "New Listing",
    type: "Modern",
    price: 4650000,
    neighborhood: "Westlake Hills",
    city: "Austin",
    state: "TX",
    market: "Austin",
    beds: 5,
    baths: 5,
    sqft: 5300,
    lotAcres: 1.4,
    yearBuilt: 2023,
    garage: 3,
    images: [
      "1600585154340-be6161a56a0c",
      "1600210492486-724fe5c67fb0",
      "1484154218962-a197022b5858",
      "1522708323590-d24dbb6b0267",
      "1600607687920-4e2a09cf159d",
    ],
    description: [
      "Designed by an award-winning Austin studio, the Cedar & Glass House steps down a wooded hillside so every room meets the trees. Western red cedar, board-formed concrete and walls of glass give the home a calm, crafted feel.",
      "A floating staircase links the living levels, while a cantilevered deck with a cedar hot tub catches sunset over the hills. Top-rated Eanes ISD schools and downtown Austin are each about ten minutes away.",
    ],
    highlights: ["Award-winning architect", "Eanes ISD", "Cantilevered sunset deck", "1.4 wooded acres"],
    amenities: ["Chef's kitchen", "Hot tub", "Home office", "Wine wall", "Solar & battery", "Smart lighting", "Workshop", "EV charging"],
    agentId: "olivia-hart",
    featured: true,
    collection: "Modern Architecture",
  },
  {
    slug: "malibu-cliffside",
    title: "Malibu Cliffside",
    tagline: "Pacific sunsets, every evening",
    status: "For Sale",
    type: "Waterfront",
    price: 22900000,
    neighborhood: "Point Dume",
    city: "Malibu",
    state: "CA",
    market: "Los Angeles",
    beds: 5,
    baths: 7,
    sqft: 7800,
    lotAcres: 1.6,
    yearBuilt: 2020,
    garage: 3,
    images: [
      "1600596542815-ffad4c1539a9",
      "1776363497229-616cc7a541fe",
      "1502672260266-1c1ef2d93688",
      "1704040686487-a39bb894fc93",
      "1616594039964-ae9021a400a0",
    ],
    description: [
      "Perched on the bluffs of Point Dume with private beach access, Malibu Cliffside is a rare chance to own one of the coast's most dramatic settings. The infinity-edge pool appears to spill into the Pacific.",
      "Interiors are relaxed yet refined: wide-plank oak, linen-toned plaster and walls of glass that pocket away completely. A primary retreat with ocean-facing terrace, a guest house and a lawn made for long summer evenings complete the estate.",
    ],
    highlights: ["Private beach access", "Infinity-edge pool", "Whitewater ocean views", "Guest house"],
    amenities: ["Beach stairs", "Guest house", "Sauna", "Outdoor shower", "Fire pit", "Gym", "Wine room", "Gated"],
    agentId: "james-holloway",
    featured: true,
    collection: "Waterfront",
  },
  {
    slug: "palm-crest-estate",
    title: "Palm Crest Estate",
    tagline: "Classic Palm Beach elegance",
    status: "Under Offer",
    type: "Estate",
    price: 12400000,
    neighborhood: "Estate Section",
    city: "Palm Beach",
    state: "FL",
    market: "Miami",
    beds: 6,
    baths: 7,
    sqft: 8900,
    lotAcres: 0.8,
    yearBuilt: 2014,
    garage: 3,
    images: [
      "1756064173162-326c8e85215d",
      "1615873968403-89e068629265",
      "1600566753086-00f18fb6b3ea",
      "1704040686487-a39bb894fc93",
      "1778910554261-837b19e25c26",
    ],
    description: [
      "Steps from the ocean in Palm Beach's coveted Estate Section, Palm Crest pairs manicured topiaries and royal palms with interiors full of color and character.",
      "Formal rooms flow to a loggia and pool terrace, and a separate cabana with full bath makes entertaining easy. The residence was fully renovated in 2024 with new systems throughout.",
    ],
    highlights: ["Steps to the beach", "Renovated in 2024", "Pool cabana", "Mature tropical gardens"],
    amenities: ["Pool cabana", "Library", "Elevator", "Generator", "Wine room", "Staff suite", "Gym", "Gated"],
    agentId: "claire-donovan",
    collection: "Grand Estates",
  },
  {
    slug: "gold-coast-townhouse",
    title: "The Gold Coast Townhouse",
    tagline: "A limestone landmark, reimagined",
    status: "For Sale",
    type: "Townhouse",
    price: 3895000,
    neighborhood: "Gold Coast",
    city: "Chicago",
    state: "IL",
    market: "Chicago",
    beds: 5,
    baths: 5,
    sqft: 6100,
    yearBuilt: 1895,
    garage: 2,
    images: [
      "1494526585095-c41746248156",
      "1522708323590-d24dbb6b0267",
      "1617806118233-18e1de247200",
      "1477959858617-67f85cf4f1df",
      "1505693416388-ac5ce068fe85",
    ],
    description: [
      "A historic Gold Coast townhouse, sensitively restored and opened up for modern life. Original carved limestone and fireplaces sit alongside a new glass-backed kitchen and an elevator serving all five levels.",
      "The rooftop deck looks toward Lake Michigan, and Oak Street Beach and the Magnificent Mile are a short stroll away.",
    ],
    highlights: ["Five-level elevator", "Rooftop deck with lake views", "Original 1895 details", "Heated two-car garage"],
    amenities: ["Elevator", "Roof deck", "Wine cellar", "Library", "Gym", "Heated garage", "Smart home", "Laundry on two levels"],
    agentId: "andre-coleman",
    collection: "Sky Residences",
  },
  {
    slug: "desert-light-house",
    title: "Desert Light House",
    tagline: "Sonoran sunsets in sculpted white",
    status: "New Listing",
    type: "Modern",
    price: 5450000,
    neighborhood: "Paradise Valley",
    city: "Scottsdale",
    state: "AZ",
    market: "Scottsdale",
    beds: 5,
    baths: 6,
    sqft: 6400,
    lotAcres: 1.2,
    yearBuilt: 2022,
    garage: 4,
    images: [
      "1602343168117-bb8ffe3e2e9f",
      "1618221195710-dd6b41faaea6",
      "1600210492486-724fe5c67fb0",
      "1552321554-5fefe8c9ef14",
      "1783125127199-860da9744dcc",
    ],
    description: [
      "Clean white volumes and deep overhangs frame views of Camelback Mountain from almost every room. Disappearing walls of glass open the great room to a pool terrace built for year-round outdoor living.",
      "A guest casita, sport court and four-car gallery garage add to the appeal of this turnkey Paradise Valley retreat.",
    ],
    highlights: ["Camelback Mountain views", "Disappearing glass walls", "Guest casita", "Four-car gallery garage"],
    amenities: ["Pool & spa", "Casita", "Sport court", "Outdoor kitchen", "Fire pit", "Wine room", "Gym", "Solar"],
    agentId: "james-holloway",
    collection: "Modern Architecture",
  },
  {
    slug: "stone-vine-villa",
    title: "Stone & Vine Villa",
    tagline: "A private vineyard in Napa Valley",
    status: "Exclusive",
    type: "Villa",
    price: 8200000,
    neighborhood: "St. Helena",
    city: "Napa Valley",
    state: "CA",
    market: "Napa Valley",
    beds: 5,
    baths: 6,
    sqft: 6900,
    lotAcres: 12,
    yearBuilt: 2008,
    garage: 3,
    images: [
      "1794341396090-edf5f740e3ce",
      "1635108197695-05184e426907",
      "1616594039964-ae9021a400a0",
      "1560185893-a55cbc8c57e8",
      "1416331108676-a22ccb276e35",
    ],
    description: [
      "A stone villa set among twelve acres of producing Cabernet vines. Long tables beneath the olive trees, a pool facing the Mayacamas and a barrel-vaulted cellar make this a true wine-country home.",
      "The vineyard is professionally farmed under contract, providing both income and a ready-made estate label for the next owner.",
    ],
    highlights: ["12 acres of Cabernet vines", "Barrel-vaulted cellar", "Mayacamas views", "Vineyard income"],
    amenities: ["Wine cave", "Pool", "Outdoor dining", "Guest cottage", "Chef's kitchen", "Fireplaces", "Barn", "Well & solar"],
    agentId: "olivia-hart",
    collection: "Wine & Country",
  },
  {
    slug: "lakeview-contemporary",
    title: "Lakeview Contemporary",
    tagline: "Weekend calm, everyday comfort",
    status: "For Sale",
    type: "Waterfront",
    price: 3275000,
    neighborhood: "Reynolds Lake Oconee",
    city: "Lake Oconee",
    state: "GA",
    market: "Atlanta",
    beds: 4,
    baths: 5,
    sqft: 4800,
    lotAcres: 0.9,
    yearBuilt: 2021,
    garage: 3,
    images: [
      "1580587771525-78b9dba3b914",
      "1600607687939-ce8a6c25118c",
      "1484154218962-a197022b5858",
      "1540518614846-7eded433c457",
      "1600047509807-ba8f99d2cdde",
    ],
    description: [
      "Ninety minutes from Atlanta, this lakefront contemporary is built for slow weekends and long summers. A covered boathouse, swim dock and a lawn that rolls to the water set the tone.",
      "Inside, a bright open plan and four en-suite bedrooms make room for family and friends, with golf, spa and dining at the Reynolds clubs close by.",
    ],
    highlights: ["Covered boathouse", "Swim dock", "Golf community", "Turnkey furnished option"],
    amenities: ["Boathouse", "Pool", "Screened porch", "Fire pit", "Golf cart garage", "Generator", "Smart home", "Dock lift"],
    agentId: "marcus-whitfield",
    collection: "Wine & Country",
  },
  {
    slug: "harbor-light-residence",
    title: "Harbor Light Residence",
    tagline: "Hamptons summers, year-round",
    status: "New Listing",
    type: "Waterfront",
    price: 7950000,
    neighborhood: "Sag Harbor",
    city: "The Hamptons",
    state: "NY",
    market: "New York",
    beds: 6,
    baths: 6,
    sqft: 6200,
    lotAcres: 1.3,
    yearBuilt: 2018,
    garage: 2,
    images: [
      "1564013799919-ab600027ffc6",
      "1777997992081-f72db9eda8bd",
      "1600573472550-8090b5e0745e",
      "1776363116182-51694a04a1d5",
      "1600607687920-4e2a09cf159d",
    ],
    description: [
      "A light-filled shingle-and-glass home on a quiet cove in Sag Harbor, a short drive to the village and ocean beaches. A heated gunite pool, pool house and dock give summer everything it needs.",
      "Radiant heat and a cozy library make it equally lovely in winter. Gatherings of every size flow easily from the chef's kitchen to the terrace.",
    ],
    highlights: ["Private dock on the cove", "Heated gunite pool", "Pool house", "Walk to the village"],
    amenities: ["Pool house", "Dock", "Library", "Radiant heat", "Outdoor shower", "Gym", "Wine fridge", "Generator"],
    agentId: "andre-coleman",
    collection: "Waterfront",
  },
];

export type Agent = {
  id: string;
  name: string;
  role: string;
  region: string;
  image: string;
  phone: string;
  email: string;
  bio: string;
  sales: string;
};

export const agents: Agent[] = [
  {
    id: "danielle-brooks",
    name: "Danielle Brooks",
    role: "Founder & Principal Broker",
    region: "National",
    image: "1611432579402-7037e3e2c1e4",
    phone: "+1 (404) 555-0100",
    email: "danielle@keystonecrestrealty.com",
    bio: "Danielle founded Keystone Crest in 2009 with a simple belief: luxury service should feel personal. She has guided more than $900M in transactions.",
    sales: "$900M+ sold",
  },
  {
    id: "marcus-whitfield",
    name: "Marcus Whitfield",
    role: "Senior Partner, Southeast",
    region: "Atlanta & Lake Oconee",
    image: "1614023342667-6f060e9d1e04",
    phone: "+1 (404) 555-0131",
    email: "marcus@keystonecrestrealty.com",
    bio: "A Buckhead native, Marcus pairs a deep knowledge of Atlanta's estate market with sharp negotiation.",
    sales: "$420M+ sold",
  },
  {
    id: "james-holloway",
    name: "James Holloway",
    role: "Managing Director, West Coast",
    region: "Los Angeles & Scottsdale",
    image: "1560250097-0b93528c311a",
    phone: "+1 (310) 555-0122",
    email: "james@keystonecrestrealty.com",
    bio: "James represents architectural and coastal homes from Malibu to Paradise Valley, with a background in design-build.",
    sales: "$610M+ sold",
  },
  {
    id: "claire-donovan",
    name: "Claire Donovan",
    role: "Director, Florida & Coastal",
    region: "Miami & Palm Beach",
    image: "1494790108377-be9c29b29330",
    phone: "+1 (305) 555-0158",
    email: "claire@keystonecrestrealty.com",
    bio: "Claire specializes in waterfront property and has helped hundreds of families relocate to South Florida.",
    sales: "$380M+ sold",
  },
  {
    id: "andre-coleman",
    name: "Andre Coleman",
    role: "Luxury Advisor, Northeast & Midwest",
    region: "New York, Hamptons & Chicago",
    image: "1688120320082-f23f0c1425be",
    phone: "+1 (212) 555-0174",
    email: "andre@keystonecrestrealty.com",
    bio: "Andre advises buyers on penthouses, townhouses and Hamptons homes, and has a following among first-time luxury buyers.",
    sales: "$350M+ sold",
  },
  {
    id: "olivia-hart",
    name: "Olivia Hart",
    role: "Client Experience & Relocation Lead",
    region: "Austin & Napa Valley",
    image: "1544005313-94ddf0286df2",
    phone: "+1 (512) 555-0109",
    email: "olivia@keystonecrestrealty.com",
    bio: "Olivia makes moving across the country feel easy, from school tours to closing day, for every Keystone Crest client.",
    sales: "$260M+ sold",
  },
];

export const testimonials = [
  {
    quote:
      "Marcus understood what we wanted before we could put it into words. We saw four homes, fell in love with one, and closed under asking in a competitive market.",
    name: "Tasha & Jerome Williams",
    detail: "Bought in Buckhead, Atlanta",
    image: "1534308143481-c55f00be8bd7",
  },
  {
    quote:
      "Selling our Malibu home was emotional. James and the team handled everything, from staging to the final signature, with real care. We had three offers in ten days.",
    name: "Michael Harrington",
    detail: "Sold in Malibu, California",
    image: "1500648767791-00dcc994a43e",
  },
  {
    quote:
      "We relocated from Chicago with two kids and a tight timeline. Olivia arranged video tours, school visits and inspections. We felt looked after the whole way.",
    name: "Dr. Aisha Grant",
    detail: "Relocated to Austin, Texas",
    image: "1595152772835-219674b2a8a6",
  },
  {
    quote:
      "Discreet, informed and quick. Andre found us an off-market penthouse that never went public. I would not use anyone else in New York.",
    name: "Robert Klein",
    detail: "Bought in Tribeca, New York",
    image: "1472099645785-5658abf4ff4e",
  },
  {
    quote:
      "Claire got us 11% above the neighborhood average and made a stressful process feel calm. The marketing film for our home was beautiful.",
    name: "Darnell Jackson",
    detail: "Sold in Coral Gables, Florida",
    image: "1522529599102-193c0d76b5b6",
  },
];

export const propertyTypes: PropertyType[] = ["Estate", "Villa", "Penthouse", "Modern", "Townhouse", "Waterfront"];
export const markets = Array.from(new Set(properties.map((p) => p.market))).sort();

export function getProperty(slug: string) {
  return properties.find((p) => p.slug === slug);
}
export function getAgent(id: string) {
  return agents.find((a) => a.id === id);
}
export function formatPrice(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
}
export function formatCompactPrice(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 2).replace(/\.?0+$/, "")}M`;
  return `$${Math.round(n / 1000)}K`;
}
