export interface FleetVehicle {
  id: string;
  category:
    | "Sedan"
    | "SUV"
    | "Premium SUV"
    | "Tempo Traveller"
    | "Luxury Cars"
    | "Heritage Vehicles"
    | "Coaches & Buses";
  name: string;
  models: string;
  capacity: string;
  luggage: string;
  description: string;
  features: string[];
  idealFor: string;
  image: string;
  imageAlt: string;
  imageFit?: "contain" | "cover";
  imagePosition?: string;
  featured?: boolean;
}

export const FLEET_CATEGORIES = [
  "All",
  "Sedan",
  "SUV",
  "Premium SUV",
  "Tempo Traveller",
  "Luxury Cars",
  "Heritage Vehicles",
  "Coaches & Buses",
] as const;

export const fleetVehicles: FleetVehicle[] = [
  {
    id: "sedan",
    category: "Sedan",
    name: "Executive Sedan",
    models: "Maruti Dzire, Toyota Etios & similar vehicles",
    capacity: "Up to 4 Passengers",
    luggage: "Comfortable trunk space for standard luggage",
    description:
      "A smooth, practical and comfortable chauffeur-driven choice for solo travellers, couples and small families exploring Jodhpur or travelling between Rajasthan cities.",
    features: [
      "Chauffeur-driven",
      "Air-conditioned cabin",
      "Hindi & English speaking driver",
      "Clean, well-maintained interiors",
    ],
    idealFor: "Airport transfers, city sightseeing & intercity trips",
    image: "/images/fleet/sedan.jpg",
    imageAlt: "White executive sedan on studio white background",
    imageFit: "contain",
    imagePosition: "center",
    featured: true,
  },
  {
    id: "suv",
    category: "SUV",
    name: "Family SUV",
    models: "Maruti Ertiga, Toyota Innova & similar vehicles",
    capacity: "Up to 6–7 Passengers",
    luggage: "Generous space for family bags",
    description:
      "Spacious seating and reliable highway comfort make our SUV category ideal for family holidays, multi-day Rajasthan circuits and small groups.",
    features: [
      "Chauffeur-driven",
      "Air-conditioned cabin",
      "Extra legroom & luggage flexibility",
      "Hindi & English speaking driver",
    ],
    idealFor: "Family tours, outstation travel & railway transfers",
    image: "/images/fleet/suv.jpg",
    imageAlt: "White 7-seater family SUV/MPV on studio white background",
    imageFit: "contain",
    imagePosition: "center",
    featured: true,
  },
  {
    id: "innova-crysta",
    category: "Premium SUV",
    name: "Toyota Innova Crysta",
    models: "Toyota Innova Crysta",
    capacity: "Up to 6–7 Passengers",
    luggage: "Ample luggage room for long tours",
    description:
      "Our most preferred vehicle for long-distance Rajasthan touring. Known across India for superior ride comfort, supportive seating and calm highway poise.",
    features: [
      "Chauffeur-driven",
      "Dual-zone air conditioning",
      "Preferred for Rajasthan circuits",
      "Experienced highway chauffeur",
    ],
    idealFor: "Multi-day Rajasthan tours, international guests & corporate travel",
    image: "/images/fleet/innova-crysta.jpg",
    imageAlt: "White Toyota Innova Crysta 2.4 Z front three-quarter view",
    imageFit: "cover",
    imagePosition: "center",
    featured: true,
  },
  {
    id: "tempo-traveller",
    category: "Tempo Traveller",
    name: "Tempo Traveller",
    models: "9, 12, 17 & 20-Seater Options",
    capacity: "9 / 12 / 17 / 20 Passengers",
    luggage: "Dedicated luggage carrier & rear storage",
    description:
      "Keep your entire family, wedding party or travel group together in comfort with push-back seating, wide windows for sightseeing and generous headroom.",
    features: [
      "Chauffeur-driven",
      "Air-conditioned cabin",
      "Push-back comfortable seating",
      "9, 12, 17 & 20-seater configurations",
    ],
    idealFor: "Group tours, extended families & desert excursions",
    image: "/images/fleet/tempo-traveller.jpg",
    imageAlt: "White Force Tempo Traveller luxury tourist passenger van",
    imageFit: "cover",
    imagePosition: "center",
    featured: true,
  },
  {
    id: "luxury-cars",
    category: "Luxury Cars",
    name: "Luxury Chauffeur-Driven Cars",
    models: "Premium executive & luxury vehicles on request",
    capacity: "On Request (2–4 Passengers typical)",
    luggage: "Tailored executive comfort",
    description:
      "For discerning travellers, executives, dignitaries and special celebrations seeking refined comfort, discreet hospitality and immaculate presentation.",
    features: [
      "Experienced senior chauffeur",
      "Premium cabin ambience",
      "Ideal for corporate & VIP transfers",
      "Available on advance booking",
    ],
    idealFor: "Corporate executives, palace stays & special occasions",
    image: "/images/fleet/luxury.jpg",
    imageAlt: "Pearl-white luxury executive sedan on studio white background",
    imageFit: "contain",
    imagePosition: "center",
    featured: true,
  },
  {
    id: "heritage-vehicles",
    category: "Heritage Vehicles",
    name: "Heritage & Maharaja-Style Vehicles",
    models: "Maharaja-style & premium tourist vehicles",
    capacity: "Available in multiple configurations",
    luggage: "Designed for relaxed sightseeing",
    description:
      "Experience Rajasthan’s regal charm in specially curated heritage and Maharaja-style tourist vehicles — perfect for royal celebrations, heritage hotel arrivals and curated city tours.",
    features: [
      "Chauffeur-driven",
      "Distinctive Rajasthan heritage appeal",
      "Curated for special occasions",
      "Advance reservation recommended",
    ],
    idealFor: "Weddings, royal hospitality & memorable photo journeys",
    image: "/images/fleet/heritage.jpg",
    imageAlt: "Royal ivory-white Maharaja-style heritage vintage limousine on studio white background",
    imageFit: "contain",
    imagePosition: "center",
  },
  {
    id: "coaches-buses",
    category: "Coaches & Buses",
    name: "Tourist Coaches & Buses",
    models: "Mini buses & full-size tourist coaches on request",
    capacity: "Large Groups (on requirement)",
    luggage: "Dedicated undercarriage & cabin storage",
    description:
      "Coordinated group transportation for corporate delegations, wedding guests, educational trips and large family gatherings travelling across Rajasthan and nearby states.",
    features: [
      "Professional licensed crew",
      "Air-conditioned coach options",
      "Coordinated route planning",
      "Rajasthan & interstate coverage",
    ],
    idealFor: "Corporate events, weddings & large group tours",
    image: "/images/fleet/coach.jpg",
    imageAlt: "White luxury air-conditioned tourist coach bus on studio white background",
    imageFit: "contain",
    imagePosition: "center",
  },
];
