export const site = {
  name: "Keystone Crest Realty",
  shortName: "Keystone Crest",
  tagline: "Luxury homes, personally curated.",
  description:
    "Keystone Crest Realty is a boutique luxury real estate agency representing exceptional estates, penthouses and waterfront homes across America's most sought-after markets.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.keystonecrestrealty.com",
  phone: "+1 (404) 555-0182",
  phoneHref: "tel:+14045550182",
  email: "hello@keystonecrestrealty.com",
  hours: "Mon–Sat, 8am – 8pm · Sunday by appointment",
  hq: {
    line1: "1200 Crest Avenue, Suite 400",
    line2: "Atlanta, GA 30305",
  },
  offices: [
    { city: "Atlanta", label: "Headquarters", address: "1200 Crest Avenue, Suite 400, Atlanta, GA 30305", phone: "+1 (404) 555-0182" },
    { city: "Miami", label: "Florida & Coastal", address: "88 Bayfront Plaza, Floor 12, Miami, FL 33131", phone: "+1 (305) 555-0147" },
    { city: "Los Angeles", label: "West Coast", address: "9400 Canyon View Drive, Beverly Hills, CA 90210", phone: "+1 (310) 555-0119" },
    { city: "New York", label: "Northeast", address: "250 Hudson Square, Floor 30, New York, NY 10013", phone: "+1 (212) 555-0163" },
  ],
  socials: {
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
  },
  nav: [
    { href: "/properties", label: "Properties" },
    { href: "/sell", label: "Sell" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
  markets: [
    "Beverly Hills",
    "Malibu",
    "Coral Gables",
    "Palm Beach",
    "Buckhead",
    "Tribeca",
    "Gold Coast",
    "Scottsdale",
    "Napa Valley",
    "The Hamptons",
    "Westlake Hills",
    "Lake Oconee",
  ],
};

/** Unsplash image helper. Every id used on the site has been checked to load. */
export function img(id: string, w = 2000) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
}

/** Curated, verified Unsplash photo ids grouped by purpose. */
export const photos = {
  hero: "1600585154526-990dced4db0d",
  heroAlt: "1600596542815-ffad4c1539a9",
  interiorStair: "1600607687920-4e2a09cf159d",
  modernPool: "1613490493576-7fde63acd811",
  whiteVilla: "1600596542815-ffad4c1539a9",
  cityGlass: "1486406146926-c627a92ad1ab",
  nyc: "1534430480872-3498386e7856",
  chicago: "1477959858617-67f85cf4f1df",
  skylineWater: "1506146332389-18140dc7b2fb",
  keys: "1741156386380-0236c72eb6f9",
  keyHandover: "1782332315764-2f010d2a4974",
  handshake: "1521791136064-7986c2920216",
  houseModel: "1560518883-ce09059eeffa",
  // People
  blackCoupleEmbrace: "1745231991466-19d41014cc66",
  blackCoupleHome: "1602780765205-532dc7f6ded3",
  blackFamily: "1596510914965-9ae08acae566",
  blackMotherDaughter: "1647616927583-1d44a79a38a5",
  whiteCoupleMoving: "1758523671826-d7f8217ffac3",
  whiteCoupleBoxes: "1758523671087-b256bbbca475",
  blackWomanLaptop: "1573164574397-dd250bc8a598",
  teamMeeting: "1600880292203-757bb62b4baf",
  womanDogPool: "1777997992081-f72db9eda8bd",
};
