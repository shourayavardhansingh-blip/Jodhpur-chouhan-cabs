export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  iconName:
    | "Plane"
    | "Train"
    | "Compass"
    | "Map"
    | "Car"
    | "Sliders"
    | "Briefcase"
    | "Crown"
    | "Globe";
  image: string;
  imageAlt: string;
  imagePosition?: string;
  highlights: string[];
  journeyType: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: "airport-transfer",
    slug: "airport-pickup-drop",
    title: "Airport Pickup & Drop",
    shortDescription:
      "Punctual, courteous chauffeur-driven transfers to and from Jodhpur Airport and major Rajasthan airports.",
    description:
      "Start or conclude your Rajasthan journey stress-free. Our chauffeurs track your arrival window, assist with luggage and welcome you warmly for a smooth door-to-door transfer.",
    iconName: "Plane",
    image: "/images/gallery/gallery-05.webp",
    imageAlt: "Jodhpur Chouhan Cabs chauffeur welcoming international guests at airport departures",
    imagePosition: "center 20%",
    highlights: [
      "Timely pickup & drop-off",
      "Assistance with luggage",
      "Jodhpur, Jaipur & Udaipur airports",
      "Hindi & English speaking chauffeurs",
    ],
    journeyType: "Airport transfer",
  },
  {
    id: "railway-transfer",
    slug: "railway-station-transfers",
    title: "Railway Station Transfers",
    shortDescription:
      "Dependable pickups and drops at Jodhpur Junction and railway stations across Rajasthan.",
    description:
      "Avoid the rush outside crowded platforms. Pre-arrange a comfortable cab for yourself, your family or your group with a chauffeur ready when your train arrives.",
    iconName: "Train",
    image: "/images/gallery/gallery-08.webp",
    imageAlt: "Lineup of clean white chauffeur-driven cabs ready for station and hotel transfers",
    imagePosition: "center 55%",
    highlights: [
      "Door-to-door hotel or home drop",
      "Suitable for solo & group arrivals",
      "Early morning & late-night availability",
      "Clear pickup coordination",
    ],
    journeyType: "Railway station transfer",
  },
  {
    id: "local-sightseeing",
    slug: "jodhpur-local-sightseeing",
    title: "Jodhpur Local Sightseeing",
    shortDescription:
      "Explore Mehrangarh Fort, Umaid Bhawan Palace, Jaswant Thada, Mandore Gardens and the Old City at your own pace.",
    description:
      "Discover the Blue City with Jodhpur-based local experts who know the best viewpoints, heritage lanes, timings and authentic dining stops around the city.",
    iconName: "Compass",
    image: "/images/destinations/jodhpur.jpg",
    imageAlt: "Mehrangarh Fort overlooking the Blue City of Jodhpur",
    imagePosition: "center 40%",
    highlights: [
      "Flexible half-day & full-day options",
      "Covers major forts, palaces & markets",
      "Local Jodhpur-based chauffeurs",
      "Comfortable air-conditioned fleet",
    ],
    journeyType: "Local sightseeing",
  },
  {
    id: "rajasthan-tour-packages",
    slug: "rajasthan-tour-packages",
    title: "Rajasthan Tour Packages",
    shortDescription:
      "Carefully paced private cab tours covering Jaisalmer, Udaipur, Jaipur, Bikaner, Pushkar, Mount Abu and beyond.",
    description:
      "Travel seamlessly from golden desert dunes to serene lakes and royal hill forts. Our multi-day Rajasthan tour cabs include dedicated chauffeurs who stay with you throughout the journey.",
    iconName: "Map",
    image: "/images/destinations/jaisalmer-fort.jpg",
    imageAlt: "Golden sandstone Jaisalmer Fort at sunrise in Rajasthan",
    imagePosition: "center 50%",
    highlights: [
      "Entire Rajasthan coverage",
      "Dedicated chauffeur for full tour",
      "Custom stops & scenic photo breaks",
      "Sedan, SUV, Crysta & Tempo Traveller",
    ],
    journeyType: "Rajasthan tour package",
  },
  {
    id: "outstation-taxi",
    slug: "outstation-taxi-services",
    title: "Outstation Taxi Services",
    shortDescription:
      "One-way and round-trip highway cabs connecting Jodhpur with cities across Rajasthan and nearby states.",
    description:
      "Whether travelling for business, family visits or leisure, our experienced highway drivers ensure a calm, reliable and comfortable journey across long distances.",
    iconName: "Car",
    image: "/images/gallery/gallery-07.webp",
    imageAlt: "Fleet of white Toyota Innova Crysta cabs ready for outstation journeys across Rajasthan",
    imagePosition: "center 55%",
    highlights: [
      "One-way & round-trip options",
      "Rajasthan & nearby states",
      "Seasoned highway chauffeurs",
      "Comfortable long-distance seating",
    ],
    journeyType: "Outstation",
  },
  {
    id: "customised-tours",
    slug: "customised-rajasthan-tours",
    title: "Customised Rajasthan Tours",
    shortDescription:
      "Personalised itineraries built around your schedule, interests, pace and travel group size.",
    description:
      "No two travellers explore Rajasthan the same way. Share your preferred cities, travel dates and vehicle choice, and we will help shape a practical, relaxed driving route.",
    iconName: "Sliders",
    image: "/images/authentic/gb-03.jpg",
    imageAlt: "International family with Jodhpur Chouhan Cabs owner standing in front of tour vehicles",
    imagePosition: "center 22%",
    highlights: [
      "Flexible routes & durations",
      "Cultural & village detour options",
      "Ideal for families & photographers",
      "Direct phone & WhatsApp planning",
    ],
    journeyType: "Rajasthan tour package",
  },
  {
    id: "corporate-transportation",
    slug: "corporate-transportation",
    title: "Corporate Transportation",
    shortDescription:
      "Professional, punctual and discreet chauffeur-driven cars and coaches for business travellers and delegations.",
    description:
      "From airport pickups for visiting executives to multi-vehicle coordination for conferences and site visits across Rajasthan, our team delivers dependable service every time.",
    iconName: "Briefcase",
    image: "/images/authentic/gb-05.jpg",
    imageAlt: "Jodhpur Chouhan Cabs representative at a formal corporate travel gathering",
    imagePosition: "center 25%",
    highlights: [
      "Punctual executive pickups",
      "Well-groomed chauffeurs",
      "Single cars to group coaches",
      "Consistent Rajasthan-wide reliability",
    ],
    journeyType: "Outstation",
  },
  {
    id: "luxury-chauffeur",
    slug: "luxury-chauffeur-driven-cars",
    title: "Luxury Chauffeur-Driven Cars",
    shortDescription:
      "Elevated travel experiences featuring premium vehicles, senior chauffeurs and attentive Rajasthani hospitality.",
    description:
      "Make palace hotel arrivals, milestone celebrations, weddings and leisure journeys truly memorable with our premium SUV, luxury and heritage vehicle offerings.",
    iconName: "Crown",
    image: "/images/gallery/gallery-02.webp",
    imageAlt: "Luxury vehicle arrival hospitality outside Umaid Bhawan Palace in Jodhpur",
    imagePosition: "center 35%",
    highlights: [
      "Innova Crysta & luxury car options",
      "Heritage & Maharaja-style options",
      "Experienced senior chauffeurs",
      "Ideal for palace stays & weddings",
    ],
    journeyType: "Round trip",
  },
  {
    id: "international-tourists",
    slug: "transportation-for-international-tourists",
    title: "For International Tourists",
    shortDescription:
      "Warm, welcoming and trustworthy chauffeur-driven travel designed for guests visiting India and Rajasthan.",
    description:
      "With nearly three decades of hosting guests from around the world, our Hindi and English-speaking drivers provide local insight, patient pacing and genuine care throughout your trip.",
    iconName: "Globe",
    image: "/images/authentic/gb-01.jpg",
    imageAlt: "Smiling international guest riding comfortably with Jodhpur Chouhan Cabs chauffeur",
    imagePosition: "center 25%",
    highlights: [
      "Hindi & English communication",
      "~30 years of guest hospitality",
      "Authentic cultural & local guidance",
      "Safe, reliable private transport",
    ],
    journeyType: "Rajasthan tour package",
  },
];
