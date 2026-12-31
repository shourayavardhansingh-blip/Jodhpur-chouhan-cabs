export interface TourPackage {
  slug: string;
  title: string;
  subtitle: string;
  category: "City & Day Tours" | "Intercity Routes" | "Multi-Day Circuits" | "Custom";
  suggestedDuration: string;
  route: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  overview: string;
  highlights: string[];
  itinerary: {
    day: string;
    title: string;
    description: string;
  }[];
  recommendedVehicles: string[];
}

export const tourPackagesData: TourPackage[] = [
  {
    slug: "jodhpur-local-sightseeing",
    title: "Jodhpur Local Sightseeing",
    subtitle: "Forts, Palaces, Gardens & Marwar Culture",
    category: "City & Day Tours",
    suggestedDuration: "1 Day (Half or Full Day)",
    route: "Jodhpur Local",
    image: "/images/authentic/gb-04.jpg",
    imageAlt: "Jodhpur Chouhan Cabs representative with traditional Rajasthani turban hosts at a heritage archway",
    imagePosition: "center 20%",
    overview:
      "Discover the finest landmarks and living traditions of Jodhpur with a dedicated local chauffeur who knows the city’s best routes, viewpoints and heritage gems.",
    highlights: [
      "Mehrangarh Fort & Museum",
      "Jaswant Thada marble cenotaph",
      "Umaid Bhawan Palace",
      "Mandore Gardens",
      "Clock Tower & Sardar Market",
    ],
    itinerary: [
      {
        day: "Morning",
        title: "Forts & Royal Cenotaphs",
        description:
          "Begin with hotel pickup for a relaxed visit to Mehrangarh Fort, followed by the serene white marble Jaswant Thada nearby.",
      },
      {
        day: "Afternoon",
        title: "Palace & Gardens",
        description:
          "Explore Umaid Bhawan Palace and continue to the historic gardens and cenotaphs at Mandore.",
      },
      {
        day: "Evening",
        title: "Old City & Clock Tower",
        description:
          "Stroll through Sardar Market around the Clock Tower for handicrafts, spices and local flavours before returning to your hotel.",
      },
    ],
    recommendedVehicles: ["Sedan", "SUV", "Innova Crysta", "Tempo Traveller"],
  },
  {
    slug: "jodhpur-to-jaisalmer",
    title: "Jodhpur to Jaisalmer",
    subtitle: "Golden Fort & Thar Desert Experience",
    category: "Intercity Routes",
    suggestedDuration: "2–3 Days (or One-Way Transfer)",
    route: "Jodhpur → Osian → Jaisalmer → Sam Sand Dunes",
    image: "/images/destinations/jaisalmer-fort.jpg",
    imageAlt: "Golden Jaisalmer Fort (Sonar Quila) at sunrise",
    imagePosition: "center 55%",
    overview:
      "Travel comfortably across the scenic desert highway from the Blue City to the Golden City, with optional stops at Osian and Sam Sand Dunes.",
    highlights: [
      "Scenic Thar highway drive",
      "Optional Osian temple stop",
      "Jaisalmer Fort & Patwon Ki Haveli",
      "Gadisar Lake",
      "Sam Sand Dunes sunset visit",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Jodhpur to Jaisalmer",
        description:
          "Depart Jodhpur in a comfortable chauffeur-driven vehicle with an optional stop at Osian temples. Arrive in Jaisalmer and enjoy Gadisar Lake in the evening.",
      },
      {
        day: "Day 2",
        title: "Golden City & Sam Dunes",
        description:
          "Explore Jaisalmer Fort and Patwon Ki Haveli in the morning, then head out to Sam Sand Dunes for golden-hour desert views.",
      },
      {
        day: "Day 3",
        title: "Return or Onward Journey",
        description:
          "Enjoy a relaxed morning before your return drive to Jodhpur or onward drop to your next Rajasthan destination.",
      },
    ],
    recommendedVehicles: ["Sedan", "Innova Crysta", "SUV", "Tempo Traveller"],
  },
  {
    slug: "jodhpur-to-udaipur",
    title: "Jodhpur to Udaipur",
    subtitle: "Aravalli Hills, Ranakpur & City of Lakes",
    category: "Intercity Routes",
    suggestedDuration: "2–3 Days (or One-Way Transfer)",
    route: "Jodhpur → Ranakpur → Kumbhalgarh → Udaipur",
    image: "/images/destinations/udaipur-lake-palace-closeup.jpg",
    imageAlt: "Taj Lake Palace on Lake Pichola in Udaipur, Rajasthan",
    imagePosition: "center 40%",
    overview:
      "One of Rajasthan’s most scenic road journeys — crossing the lush Aravalli hills with optional heritage stops at Ranakpur Jain Temple and Kumbhalgarh Fort.",
    highlights: [
      "Ranakpur Jain Temple stopover",
      "Optional Kumbhalgarh Fort detour",
      "Udaipur City Palace & Lake Pichola",
      "Sajjangarh Palace sunset view",
      "Saheliyon Ki Bari gardens",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Jodhpur to Udaipur via Ranakpur",
        description:
          "Drive through the Aravalli hills stopping at the intricately carved marble Jain temples at Ranakpur (and optionally Kumbhalgarh Fort) before reaching Udaipur.",
      },
      {
        day: "Day 2",
        title: "Udaipur Sightseeing",
        description:
          "Visit City Palace, Saheliyon Ki Bari, Lake Pichola and enjoy an evening view from Sajjangarh Palace.",
      },
      {
        day: "Day 3",
        title: "Return or Onward Drop",
        description:
          "Transfer to Udaipur Airport, Railway Station or continue your customised Rajasthan journey.",
      },
    ],
    recommendedVehicles: ["Sedan", "Innova Crysta", "Luxury Cars", "Tempo Traveller"],
  },
  {
    slug: "jodhpur-to-jaipur",
    title: "Jodhpur to Jaipur",
    subtitle: "Marwar to the Pink City via Pushkar",
    category: "Intercity Routes",
    suggestedDuration: "2–3 Days (or One-Way Transfer)",
    route: "Jodhpur → Pushkar / Ajmer → Jaipur",
    image: "/images/destinations/jaipur.jpg",
    imageAlt: "Amber Fort overlooking the hills of Jaipur, Rajasthan",
    imagePosition: "center 45%",
    overview:
      "Connect Jodhpur with Rajasthan’s royal capital effortlessly. Pause along the way at sacred Pushkar Lake or Ajmer before discovering Jaipur’s forts and palaces.",
    highlights: [
      "Optional Pushkar & Ajmer stopover",
      "Amber Fort & Nahargarh Fort",
      "Hawa Mahal & City Palace",
      "Pink City heritage markets",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Jodhpur to Jaipur",
        description:
          "Enjoy a smooth highway drive with an optional visit to Pushkar Lake and the Brahma Temple along the way.",
      },
      {
        day: "Day 2",
        title: "Pink City Heritage",
        description:
          "Explore Amber Fort, Hawa Mahal, City Palace and end the day watching the lights of Jaipur from Nahargarh Fort.",
      },
      {
        day: "Day 3",
        title: "Departure or Extension",
        description:
          "Airport/station transfer in Jaipur, return to Jodhpur or continue toward Ranthambore and nearby states.",
      },
    ],
    recommendedVehicles: ["Sedan", "SUV", "Innova Crysta", "Tempo Traveller"],
  },
  {
    slug: "rajasthan-heritage-tour",
    title: "Rajasthan Heritage Tour",
    subtitle: "Forts, Palaces & Mewar Hills",
    category: "Multi-Day Circuits",
    suggestedDuration: "7–9 Days (Customisable)",
    route: "Jaipur → Pushkar → Jodhpur → Ranakpur → Udaipur",
    image: "/images/authentic/gb-06.jpg",
    imageAlt: "International guests with our chauffeur at a serene heritage hill resort in Rajasthan",
    imagePosition: "center 25%",
    overview:
      "A classic multi-day chauffeur-driven circuit linking Rajasthan’s iconic royal cities, hilltop citadels, marble temples and serene lakes.",
    highlights: [
      "Dedicated chauffeur throughout",
      "Covers Jaipur, Pushkar, Jodhpur & Udaipur",
      "En-route Ranakpur & Kumbhalgarh options",
      "Flexible daily sightseeing pace",
    ],
    itinerary: [
      { day: "Days 1–2", title: "Jaipur", description: "Amber Fort, Hawa Mahal, City Palace & local markets." },
      { day: "Day 3", title: "Pushkar & Ajmer", description: "Sacred Pushkar Lake, Brahma Temple and heritage lanes." },
      { day: "Days 4–5", title: "Jodhpur", description: "Mehrangarh Fort, Jaswant Thada, Umaid Bhawan & Blue City." },
      { day: "Day 6", title: "Ranakpur to Udaipur", description: "Scenic Aravalli drive via Ranakpur marble temples." },
      { day: "Days 7–8", title: "Udaipur & Departure", description: "City Palace, Lake Pichola, Saheliyon Ki Bari & onward transfer." },
    ],
    recommendedVehicles: ["Innova Crysta", "SUV", "Luxury Cars", "Tempo Traveller"],
  },
  {
    slug: "rajasthan-desert-tour",
    title: "Rajasthan Desert Tour",
    subtitle: "The Golden Circuit of the Thar",
    category: "Multi-Day Circuits",
    suggestedDuration: "5–7 Days (Customisable)",
    route: "Jodhpur → Osian → Jaisalmer → Bikaner",
    image: "/images/gallery/gallery-07.webp",
    imageAlt: "Toyota Innova Crysta fleet parked at the Thar Desert sand dunes",
    imagePosition: "center 55%",
    overview:
      "Immerse yourself in western Rajasthan’s desert charm — majestic sandstone forts, ancient temples, vast dunes and warm Marwari hospitality.",
    highlights: [
      "Jodhpur forts & old city",
      "Osian desert oasis",
      "Jaisalmer Fort & Sam Sand Dunes",
      "Bikaner’s Junagarh Fort",
    ],
    itinerary: [
      { day: "Day 1", title: "Jodhpur Arrival & Sightseeing", description: "Explore Mehrangarh Fort, Jaswant Thada and Clock Tower." },
      { day: "Day 2", title: "Jodhpur to Jaisalmer via Osian", description: "Scenic drive across desert landscapes with an Osian stop." },
      { day: "Day 3", title: "Jaisalmer & Sam Sand Dunes", description: "Visit Jaisalmer Fort, Patwon Ki Haveli, Gadisar Lake and desert dunes." },
      { day: "Day 4", title: "Jaisalmer to Bikaner", description: "Travel north to the royal desert city of Bikaner." },
      { day: "Day 5", title: "Bikaner & Return", description: "Explore Junagarh Fort and Karni Mata Temple before onward travel." },
    ],
    recommendedVehicles: ["Innova Crysta", "SUV", "Sedan", "Tempo Traveller"],
  },
  {
    slug: "rajasthan-complete-exploration",
    title: "Rajasthan Complete Exploration",
    subtitle: "The Grand Royal Rajasthan Journey",
    category: "Multi-Day Circuits",
    suggestedDuration: "10–14 Days (Customisable)",
    route: "Jaipur → Ranthambore → Pushkar → Bikaner → Jaisalmer → Jodhpur → Udaipur",
    image: "/images/destinations/kumbhalgarh-walls.jpg",
    imageAlt: "Monumental fortification walls of Kumbhalgarh Fort in Rajasthan",
    imagePosition: "center 45%",
    overview:
      "Experience the full sweep of Rajasthan in one unhurried chauffeur-driven tour — uniting desert forts, wildlife reserves, sacred lakes, palaces and vibrant culture.",
    highlights: [
      "All major Rajasthan regions covered",
      "Flexible start from Jodhpur, Jaipur or Udaipur",
      "Experienced Hindi & English speaking chauffeur",
      "Option to extend to nearby states",
    ],
    itinerary: [
      { day: "Days 1–3", title: "Jaipur & Ranthambore", description: "Palaces of the Pink City and forested wilderness of Ranthambore." },
      { day: "Days 4–5", title: "Pushkar & Bikaner", description: "Sacred lakeside calm followed by Junagarh Fort in Bikaner." },
      { day: "Days 6–7", title: "Jaisalmer", description: "Golden Fort, carved havelis and Sam Sand Dunes." },
      { day: "Days 8–9", title: "Jodhpur", description: "Blue City heritage, Umaid Bhawan Palace and local culture." },
      { day: "Days 10–12", title: "Ranakpur, Kumbhalgarh & Udaipur", description: "Aravalli hills, carved marble temples and Lake Pichola." },
    ],
    recommendedVehicles: ["Innova Crysta", "Tempo Traveller", "Luxury Cars", "Coaches & Buses"],
  },
  {
    slug: "customised-rajasthan-tour",
    title: "Customised Rajasthan Tour",
    subtitle: "Designed Around Your Dates & Interests",
    category: "Custom",
    suggestedDuration: "Flexible (1 Day to 2+ Weeks)",
    route: "Your Choice Across Rajasthan & Nearby States",
    image: "/images/authentic/gb-03.jpg",
    imageAlt: "International family enjoying a personalised Rajasthan tour with Jodhpur Chouhan Cabs",
    imagePosition: "center 22%",
    overview:
      "Prefer a slower pace, extra desert time, wildlife sanctuaries or visits to nearby states? Tell us your destinations, dates and group size, and we’ll tailor the perfect driving itinerary.",
    highlights: [
      "Choose your own cities & stops",
      "Select preferred vehicle category",
      "Ideal for families, photographers & international guests",
      "Direct quote via WhatsApp or Email",
    ],
    itinerary: [
      { day: "Step 1", title: "Share Your Plan", description: "Send your pickup city, preferred destinations, dates and passenger count." },
      { day: "Step 2", title: "Route & Vehicle Suggestion", description: "Our Jodhpur team suggests a practical schedule and suitable vehicle category." },
      { day: "Step 3", title: "Travel Your Way", description: "Enjoy relaxed chauffeur-driven travel across Rajasthan and nearby states." },
    ],
    recommendedVehicles: ["Sedan", "SUV", "Innova Crysta", "Tempo Traveller", "Luxury Cars", "Coaches & Buses"],
  },
];

export const getTourBySlug = (slug: string) =>
  tourPackagesData.find((t) => t.slug === slug);
