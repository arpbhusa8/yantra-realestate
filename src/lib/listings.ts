export type Listing = {
  slug: string;
  title: string;
  address: string;
  city: string;
  region: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  lotAcres?: number;
  yearBuilt: number;
  status: "new" | "featured" | "exclusive" | "available" | "sold";
  type: "Estate" | "Penthouse" | "Townhouse" | "Villa" | "Loft" | "Compound";
  hero: string;
  gallery: string[];
  blurb: string;
  description: string;
  features: string[];
  agent: string;
  coordinates: { lat: number; lng: number };
};

const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const LISTINGS: Listing[] = [
  {
    slug: "the-bridge-house-tribeca",
    title: "The Bridge House",
    address: "168 Hudson Street, PH",
    city: "Tribeca",
    region: "New York, NY",
    price: 24500000,
    beds: 5,
    baths: 6,
    sqft: 7240,
    yearBuilt: 2021,
    status: "exclusive",
    type: "Penthouse",
    hero: img("photo-1600585154340-be6161a56a0c"),
    gallery: [
      img("photo-1600585154340-be6161a56a0c"),
      img("photo-1600566753190-17f0baa2a6c3"),
      img("photo-1505691938895-1758d7feb511"),
      img("photo-1600607687939-ce8a6c25118c"),
      img("photo-1600585152915-d208bec867a1"),
    ],
    blurb:
      "A 7,240 sqft penthouse with private elevator landing and four exposures over the river.",
    description:
      "Rising above the cobbled streets of Tribeca, The Bridge House is a singular full-floor residence whose proportions and provenance are quietly without peer. Limewashed walls, smoked-oak floors, and a continuous 110-foot terrace anchor the home in an architecture of restraint.",
    features: [
      "Private elevator landing",
      "110-ft wraparound terrace",
      "Limewashed plaster walls",
      "Custom Molteni kitchen",
      "Cinema and wellness suite",
      "Two-car private parking",
    ],
    agent: "Eleanor Vance",
    coordinates: { lat: 40.7211, lng: -74.0086 },
  },
  {
    slug: "casa-arenal-la-jolla",
    title: "Casa Arenal",
    address: "5780 Camino de la Costa",
    city: "La Jolla",
    region: "California",
    price: 17800000,
    beds: 6,
    baths: 7,
    sqft: 9100,
    lotAcres: 1.1,
    yearBuilt: 2019,
    status: "featured",
    type: "Villa",
    hero: img("photo-1613490493576-7fde63acd811"),
    gallery: [
      img("photo-1613490493576-7fde63acd811"),
      img("photo-1600596542815-ffad4c1539a9"),
      img("photo-1600210492486-724fe5c67fb0"),
      img("photo-1582268611958-ebfd161ef9cf"),
    ],
    blurb:
      "An oceanfront villa carved into the bluff, with a 60-ft infinity edge over the Pacific.",
    description:
      "Casa Arenal is a study in horizontal light. The home opens entirely to the ocean across pocketing walls of glass; a 60-foot infinity edge dissolves the property into the Pacific beyond.",
    features: [
      "Direct beach access",
      "60-ft infinity pool",
      "Guest casita",
      "Wine cellar (1,400 bottles)",
      "Olive grove and citrus garden",
    ],
    agent: "Marcus Hale",
    coordinates: { lat: 32.832, lng: -117.281 },
  },
  {
    slug: "the-mews-knightsbridge",
    title: "The Mews at No. 4",
    address: "4 Wilton Crescent",
    city: "Knightsbridge",
    region: "London",
    price: 32000000,
    beds: 6,
    baths: 7,
    sqft: 6800,
    yearBuilt: 1830,
    status: "exclusive",
    type: "Townhouse",
    hero: img("photo-1564013799919-ab600027ffc6"),
    gallery: [
      img("photo-1564013799919-ab600027ffc6"),
      img("photo-1600585154526-990dced4db0d"),
      img("photo-1600573472556-5b8e85a2acec"),
    ],
    blurb:
      "A Belgravia stucco-fronted house, restored across five floors with a private mews garage.",
    description:
      "Set behind the white columns of Wilton Crescent, this Grade II-listed townhouse has been quietly reimagined by Studio Reed across five floors.",
    features: [
      "Grade II listed façade",
      "Private mews garage",
      "Walled garden",
      "Cinema and sauna",
      "Lift to all floors",
    ],
    agent: "Imogen Carr",
    coordinates: { lat: 51.4994, lng: -0.1564 },
  },
  {
    slug: "the-cypress-residence-aspen",
    title: "The Cypress Residence",
    address: "1212 Red Mountain Road",
    city: "Aspen",
    region: "Colorado",
    price: 41500000,
    beds: 7,
    baths: 9,
    sqft: 14200,
    lotAcres: 4.6,
    yearBuilt: 2022,
    status: "new",
    type: "Estate",
    hero: img("photo-1600047509807-ba8f99d2cdde"),
    gallery: [
      img("photo-1600047509807-ba8f99d2cdde"),
      img("photo-1600585152915-d208bec867a1"),
      img("photo-1505691938895-1758d7feb511"),
    ],
    blurb:
      "A contemporary mountain compound on 4.6 acres with uninterrupted Maroon Bells views.",
    description:
      "Composed of stone, blackened steel, and reclaimed timber, The Cypress Residence reads as an extension of the mountain itself.",
    features: [
      "4.6 private acres",
      "Heated drive and motor court",
      "Spa wing with 25m pool",
      "Ski-in / ski-out",
      "Caretaker's residence",
    ],
    agent: "Theo Lin",
    coordinates: { lat: 39.1911, lng: -106.8175 },
  },
  {
    slug: "the-orchid-house-miami",
    title: "The Orchid House",
    address: "100 Star Island Drive",
    city: "Star Island",
    region: "Miami",
    price: 58000000,
    beds: 8,
    baths: 11,
    sqft: 18600,
    lotAcres: 1.4,
    yearBuilt: 2023,
    status: "featured",
    type: "Compound",
    hero: img("photo-1582268611958-ebfd161ef9cf"),
    gallery: [
      img("photo-1582268611958-ebfd161ef9cf"),
      img("photo-1613490493576-7fde63acd811"),
      img("photo-1600596542815-ffad4c1539a9"),
    ],
    blurb:
      "A 200-foot waterfront compound on Star Island with deepwater dockage and helipad.",
    description:
      "Conceived by Strang Design, The Orchid House is a glass-and-coral pavilion on 1.4 waterfront acres.",
    features: [
      "200 ft of deep waterfrontage",
      "Two yacht berths",
      "Helipad",
      "Spa, wellness, and salon",
      "Staff quarters and offices",
    ],
    agent: "Sofia Reyes",
    coordinates: { lat: 25.7741, lng: -80.1638 },
  },
  {
    slug: "the-quiet-house-malibu",
    title: "The Quiet House",
    address: "33000 Pacific Coast Highway",
    city: "Malibu",
    region: "California",
    price: 28900000,
    beds: 5,
    baths: 6,
    sqft: 8200,
    lotAcres: 0.9,
    yearBuilt: 2020,
    status: "available",
    type: "Estate",
    hero: img("photo-1600210491892-03d54c0aaf87"),
    gallery: [
      img("photo-1600210491892-03d54c0aaf87"),
      img("photo-1600585154526-990dced4db0d"),
      img("photo-1600573472556-5b8e85a2acec"),
    ],
    blurb:
      "A monastic, ocean-facing residence by Vincent Van Duysen on Carbon Beach.",
    description:
      "Composed of pale limestone and unfilled travertine, The Quiet House is a precise, contemplative composition on the sand at Carbon Beach.",
    features: [
      "80 ft of private beachfront",
      "Designed by Vincent Van Duysen",
      "Outdoor lap pool",
      "Yoga and meditation pavilion",
    ],
    agent: "Eleanor Vance",
    coordinates: { lat: 34.0334, lng: -118.7081 },
  },
];

export function getListing(slug: string) {
  return LISTINGS.find((l) => l.slug === slug);
}

export const NEIGHBORHOODS = [
  {
    name: "Tribeca",
    region: "New York",
    image: "photo-1496442226666-8d4d0e62e6e9",
    blurb:
      "Cast-iron warehouses, cobbled streets, and the most discreet residential blocks in Manhattan.",
    listings: 24,
  },
  {
    name: "Knightsbridge",
    region: "London",
    image: "photo-1486325212027-8081e485255e",
    blurb:
      "Belgravia-adjacent. Stucco-fronted townhouses, garden squares, and the address of choice for the discreetly wealthy.",
    listings: 18,
  },
  {
    name: "Star Island",
    region: "Miami",
    image: "photo-1602002418082-a4443e081dd1",
    blurb:
      "A private island with thirty-five residences and deepwater dockage at the heart of Biscayne Bay.",
    listings: 6,
  },
  {
    name: "Aspen",
    region: "Colorado",
    image: "photo-1500382017468-9049fed747ef",
    blurb:
      "From Red Mountain to Castle Creek. Year-round residences for the seasonally inclined.",
    listings: 31,
  },
] as const;

export const ADVISORS = [
  {
    slug: "eleanor-vance",
    name: "Eleanor Vance",
    title: "Senior Director, New York",
    avatar: "photo-1573496359142-b8d87734a5a2",
    bio: "Twenty-two years in Manhattan with a quiet specialism in pre-war and full-floor sales above $20m. Former senior advisor at Christie's International.",
    sold: "$2.4B",
    languages: "English, French",
  },
  {
    slug: "marcus-hale",
    name: "Marcus Hale",
    title: "Senior Director, Southern California",
    avatar: "photo-1560250097-0b93528c311a",
    bio: "Specialist in oceanfront and architecturally significant residences from Newport Coast to Santa Barbara.",
    sold: "$1.9B",
    languages: "English, Spanish",
  },
  {
    slug: "imogen-carr",
    name: "Imogen Carr",
    title: "Partner, London",
    avatar: "photo-1580489944761-15a19d654956",
    bio: "Twenty years of prime central London transactions across Belgravia, Mayfair, and Knightsbridge.",
    sold: "£1.1B",
    languages: "English, Italian",
  },
  {
    slug: "sofia-reyes",
    name: "Sofia Reyes",
    title: "Senior Director, Miami",
    avatar: "photo-1544005313-94ddf0286df2",
    bio: "Waterfront and island specialist. Trusted by founders, athletes, and families relocating from the northeast.",
    sold: "$1.6B",
    languages: "English, Spanish, Portuguese",
  },
  {
    slug: "theo-lin",
    name: "Theo Lin",
    title: "Senior Director, Mountain West",
    avatar: "photo-1507003211169-0a1dd7228f2d",
    bio: "Aspen, Telluride, and Jackson Hole. Trusted with the most discreet mountain assemblages of the past decade.",
    sold: "$1.3B",
    languages: "English, Mandarin",
  },
  {
    slug: "ariella-cohen",
    name: "Ariella Cohen",
    title: "Director, Private Office",
    avatar: "photo-1487412720507-e7ab37603c6f",
    bio: "Leads concierge engagements for clients holding multi-city portfolios. Twelve years across UHNW family offices.",
    sold: "$900M",
    languages: "English, Hebrew, French",
  },
];

export const PRESS = [
  "The Wall Street Journal",
  "Financial Times",
  "Architectural Digest",
  "Robb Report",
  "Forbes",
  "Vogue Living",
];
