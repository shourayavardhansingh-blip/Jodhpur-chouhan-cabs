export interface DestinationItem {
  slug: string;
  name: string;
  tagline: string;
  region: "Marwar & Desert" | "Mewar & Lakes" | "Dhundhar & Heritage" | "Hadoti & Wildlife";
  image: string;
  imageAlt: string;
  imagePosition?: string;
  introduction: string;
  suggestedDuration: string;
  attractions: {
    name: string;
    description: string;
  }[];
  relatedSlugs: string[];
  availableServices: string[];
  distanceNote: string;
}

export const destinationsData: DestinationItem[] = [
  {
    slug: "jodhpur",
    name: "Jodhpur",
    tagline: "The Blue City & Our Home Base",
    region: "Marwar & Desert",
    image: "/images/destinations/jodhpur.jpg",
    imageAlt: "Mehrangarh Fort rising above the blue houses of Jodhpur",
    imagePosition: "center 40%",
    introduction:
      "Anchored by the towering Mehrangarh Fort, Jodhpur is the vibrant heart of Marwar and the proud headquarters of Jodhpur Chouhan Cabs. Spend unhurried days wandering indigo-painted lanes, exploring royal palaces, tasting local cuisine and discovering nearby desert villages.",
    suggestedDuration: "1–3 Days",
    attractions: [
      { name: "Mehrangarh Fort", description: "One of India’s grandest hilltop forts with sweeping views of the Blue City." },
      { name: "Jaswant Thada", description: "A serene white marble cenotaph surrounded by tranquil gardens and lake views." },
      { name: "Umaid Bhawan Palace", description: "An iconic sandstone palace showcasing royal heritage architecture and a museum." },
      { name: "Mandore Gardens", description: "Historic royal cenotaphs, stepped gardens and intricately carved temples." },
      { name: "Clock Tower & Sardar Market", description: "The lively historic bazaar famous for spices, handicrafts and textiles." },
    ],
    relatedSlugs: ["osian", "jaisalmer", "ranakpur"],
    availableServices: ["Local Sightseeing", "Airport Transfer", "Railway Transfer", "Outstation Cabs"],
    distanceNote: "Company Headquarters — Instant local dispatch available",
  },
  {
    slug: "jaisalmer",
    name: "Jaisalmer",
    tagline: "The Golden City of the Thar Desert",
    region: "Marwar & Desert",
    image: "/images/destinations/jaisalmer-fort.jpg",
    imageAlt: "Golden sandstone walls of Jaisalmer Fort (Sonar Quila) at sunrise",
    imagePosition: "center 55%",
    introduction:
      "Rising out of the golden sands of the Thar Desert, Jaisalmer captivates every traveller with its living sandstone fort, intricately carved havelis and unforgettable desert sunsets.",
    suggestedDuration: "2–3 Days",
    attractions: [
      { name: "Jaisalmer Fort", description: "A living UNESCO World Heritage fort filled with temples, alleys and homes." },
      { name: "Sam Sand Dunes", description: "Rolling desert dunes offering sunset views, camel rides and cultural evenings." },
      { name: "Patwon Ki Haveli", description: "A cluster of five ornate sandstone mansions featuring delicate latticework." },
      { name: "Gadisar Lake", description: "A peaceful historic reservoir framed by golden sandstone ghats and chhatris." },
    ],
    relatedSlugs: ["jodhpur", "barmer", "bikaner"],
    availableServices: ["Jodhpur to Jaisalmer Cab", "Local Sightseeing", "Desert Excursion Transfers"],
    distanceNote: "Popular scenic highway route from Jodhpur",
  },
  {
    slug: "jaipur",
    name: "Jaipur",
    tagline: "The Pink City of Palaces & Bazaars",
    region: "Dhundhar & Heritage",
    image: "/images/destinations/jaipur.jpg",
    imageAlt: "Amber Fort and heritage architecture in Jaipur, Rajasthan",
    imagePosition: "center 45%",
    introduction:
      "Rajasthan’s spirited capital blends grand Rajput architecture, royal observatories, colourful markets and hilltop forts into an unforgettable cultural experience.",
    suggestedDuration: "2–3 Days",
    attractions: [
      { name: "Amber Fort", description: "A magnificent hilltop citadel overlooking Maota Lake with mirror-worked halls." },
      { name: "Hawa Mahal", description: "The iconic Palace of Winds featuring hundreds of intricately carved jharokhas." },
      { name: "City Palace", description: "A grand royal complex housing museums, courtyards and historic textiles." },
      { name: "Nahargarh Fort", description: "Perched on the Aravalli hills with panoramic sunset views across Jaipur." },
    ],
    relatedSlugs: ["pushkar", "ajmer", "ranthambore"],
    availableServices: ["Jodhpur to Jaipur Cab", "Airport Transfer", "Local Sightseeing", "Golden Triangle Connections"],
    distanceNote: "Direct private highway transfers from Jodhpur & across Rajasthan",
  },
  {
    slug: "udaipur",
    name: "Udaipur",
    tagline: "The City of Lakes & Mewar Romance",
    region: "Mewar & Lakes",
    image: "/images/destinations/udaipur-lake-palace-closeup.jpg",
    imageAlt: "Taj Lake Palace floating on the tranquil waters of Lake Pichola in Udaipur",
    imagePosition: "center 40%",
    introduction:
      "Cradled by the Aravalli hills and shimmering lakes, Udaipur offers timeless marble palaces, sunset boat rides, peaceful courtyards and vibrant Mewari art.",
    suggestedDuration: "2–3 Days",
    attractions: [
      { name: "City Palace", description: "A towering palace complex lining Lake Pichola with sweeping lake vistas." },
      { name: "Lake Pichola", description: "Udaipur’s iconic lake, famous for serene evening boat cruises." },
      { name: "Sajjangarh Palace", description: "Also known as the Monsoon Palace, offering panoramic hilltop views." },
      { name: "Saheliyon Ki Bari", description: "A graceful historic garden adorned with fountains, kiosks and lotus pools." },
    ],
    relatedSlugs: ["kumbhalgarh", "ranakpur", "chittorgarh"],
    availableServices: ["Jodhpur to Udaipur Cab", "En-route Ranakpur Stop", "Airport Transfer", "Local Sightseeing"],
    distanceNote: "Scenic drive from Jodhpur via Ranakpur Jain Temples",
  },
  {
    slug: "bikaner",
    name: "Bikaner",
    tagline: "Royal Forts, Havelis & Desert Heritage",
    region: "Marwar & Desert",
    image: "/images/destinations/bikaner.jpg",
    imageAlt: "Red sandstone facade of Junagarh Fort in Bikaner",
    imagePosition: "center 45%",
    introduction:
      "Known for its unconquered fort, lively old quarters, historic sweets and rich desert culture, Bikaner is an essential stop on any comprehensive Rajasthan circuit.",
    suggestedDuration: "1–2 Days",
    attractions: [
      { name: "Junagarh Fort", description: "A sprawling ground-level fortress celebrated for its lavish royal interiors." },
      { name: "Karni Mata Temple", description: "A famous and unique pilgrimage shrine located near Deshnoke." },
    ],
    relatedSlugs: ["jodhpur", "jaisalmer", "osian"],
    availableServices: ["Jodhpur to Bikaner Cab", "Local Sightseeing", "Multi-City Rajasthan Tours"],
    distanceNote: "Well-connected northern desert circuit from Jodhpur",
  },
  {
    slug: "pushkar",
    name: "Pushkar",
    tagline: "Sacred Lake, Ghats & Desert Calm",
    region: "Dhundhar & Heritage",
    image: "/images/destinations/pushkar.jpg",
    imageAlt: "Sacred Pushkar Lake and ghats surrounded by hills",
    imagePosition: "center 45%",
    introduction:
      "One of India’s oldest sacred towns, Pushkar surrounds a peaceful lake ringed by bathing ghats, temples and vibrant lanes nestled against desert hills.",
    suggestedDuration: "1 Day",
    attractions: [
      { name: "Pushkar Lake", description: "A revered holy lake surrounded by serene marble ghats." },
      { name: "Brahma Temple", description: "One of the rare prominent temples dedicated to Lord Brahma in India." },
    ],
    relatedSlugs: ["ajmer", "jaipur", "jodhpur"],
    availableServices: ["Jodhpur to Pushkar Cab", "Pushkar–Ajmer Same-Day Tour", "Customised Stopovers"],
    distanceNote: "Easy pairing with Ajmer on the Jodhpur–Jaipur route",
  },
  {
    slug: "mount-abu",
    name: "Mount Abu",
    tagline: "Rajasthan’s Cool Aravalli Hill Retreat",
    region: "Mewar & Lakes",
    image: "/images/destinations/mount-abu.jpg",
    imageAlt: "Scenic Aravalli hills and architecture of Mount Abu",
    imagePosition: "center 45%",
    introduction:
      "Tucked high in the Aravalli Range, Rajasthan’s only hill station offers cooler breezes, lush viewpoints, serene lakes and extraordinary marble temple craftsmanship.",
    suggestedDuration: "1–2 Days",
    attractions: [
      { name: "Dilwara Temples", description: "World-renowned Jain temples celebrated for breathtaking carved marble ceilings." },
      { name: "Nakki Lake", description: "A picturesque hill lake ringed by boulders, gardens and walking paths." },
    ],
    relatedSlugs: ["udaipur", "ranakpur", "kumbhalgarh"],
    availableServices: ["Outstation Hill Drive", "Family Weekend Cabs", "Gujarat–Rajasthan Transfers"],
    distanceNote: "Popular retreat connecting Rajasthan & Gujarat travellers",
  },
  {
    slug: "ajmer",
    name: "Ajmer",
    tagline: "Historic Heritage & Spiritual Harmony",
    region: "Dhundhar & Heritage",
    image: "/images/destinations/ajmer-dargah.jpg",
    imageAlt: "White marble dome of Ajmer Sharif Dargah in Ajmer, Rajasthan",
    imagePosition: "center 35%",
    introduction:
      "Surrounded by the Aravalli hills, Ajmer welcomes pilgrims and travellers drawn to its spiritual heritage, historic architecture and proximity to Pushkar.",
    suggestedDuration: "1 Day",
    attractions: [
      { name: "Ajmer Sharif Dargah", description: "A deeply revered Sufi shrine visited by travellers from across the world." },
      { name: "Ana Sagar Lake", description: "An expansive historic lake lined with serene marble pavilions." },
    ],
    relatedSlugs: ["pushkar", "jaipur", "jodhpur"],
    availableServices: ["One-Way & Round-Trip Cabs", "Ajmer–Pushkar Day Tour", "Station Transfers"],
    distanceNote: "Conveniently located on the Jodhpur–Jaipur corridor",
  },
  {
    slug: "chittorgarh",
    name: "Chittorgarh",
    tagline: "Monumental Citadel of Rajput Valour",
    region: "Mewar & Lakes",
    image: "/images/destinations/chittorgarh.jpg",
    imageAlt: "Majestic Chittorgarh Fort overlooking Rajasthan plains",
    imagePosition: "center 45%",
    introduction:
      "Chittorgarh’s massive hilltop fortress tells enduring stories of courage, chivalry and artistry across sprawling palaces, victory towers and sacred reservoirs.",
    suggestedDuration: "1 Day",
    attractions: [
      { name: "Chittorgarh Fort", description: "One of the largest forts in India, spanning dramatic hilltop ramparts." },
      { name: "Vijay Stambh", description: "An intricately sculpted nine-storey victory tower visible for miles." },
    ],
    relatedSlugs: ["udaipur", "bundi", "kota"],
    availableServices: ["Udaipur–Chittorgarh Day Trip", "Multi-City Mewar Tours", "Private Chauffeur Cabs"],
    distanceNote: "Ideal day excursion from Udaipur or en route to Bundi",
  },
  {
    slug: "kumbhalgarh",
    name: "Kumbhalgarh",
    tagline: "The Great Wall of Rajasthan",
    region: "Mewar & Lakes",
    image: "/images/destinations/kumbhalgarh-walls.jpg",
    imageAlt: "Close-up of the massive stone fortification walls of Kumbhalgarh Fort",
    imagePosition: "center 50%",
    introduction:
      "Set high in the forested Aravalli hills, Kumbhalgarh Fort is celebrated for its monumental stone wall stretching across undulating ridges and serene countryside views.",
    suggestedDuration: "1 Day",
    attractions: [
      { name: "Kumbhalgarh Fort", description: "UNESCO-listed hilltop fort ringed by dramatic sweeping ramparts." },
      { name: "Badal Mahal", description: "The Cloud Palace perched at the fort’s highest point for panoramic vistas." },
    ],
    relatedSlugs: ["ranakpur", "udaipur", "jodhpur"],
    availableServices: ["Jodhpur–Kumbhalgarh–Udaipur Transfer", "Day Tours", "Family SUV & Crysta"],
    distanceNote: "Easily combined with Ranakpur between Jodhpur and Udaipur",
  },
  {
    slug: "ranakpur",
    name: "Ranakpur",
    tagline: "Serene Valley & Marble Artistry",
    region: "Mewar & Lakes",
    image: "/images/destinations/ranakpur-temple.jpg",
    imageAlt: "Intricately carved marble pillars inside Ranakpur Jain Temple, Rajasthan",
    imagePosition: "center 40%",
    introduction:
      "Nestled inside a quiet wooded valley of the Aravallis, Ranakpur is home to one of India’s most extraordinary marble Jain temple complexes.",
    suggestedDuration: "Half Day / En Route",
    attractions: [
      { name: "Ranakpur Jain Temple", description: "Celebrated for its vast forest of uniquely carved marble pillars." },
      { name: "Surya Narayan Temple", description: "A graceful neighbouring temple adorned with intricate sandstone carvings." },
    ],
    relatedSlugs: ["jodhpur", "kumbhalgarh", "udaipur"],
    availableServices: ["En-Route Stopover Cabs", "Jodhpur Day Excursion", "Udaipur Transfer"],
    distanceNote: "A favourite heritage stop between Jodhpur and Udaipur",
  },
  {
    slug: "bundi",
    name: "Bundi",
    tagline: "Stepwells, Palaces & Timeless Charm",
    region: "Hadoti & Wildlife",
    image: "/images/destinations/bundi.jpg",
    imageAlt: "Historic palace and stepwell architecture in Bundi, Rajasthan",
    imagePosition: "center 45%",
    introduction:
      "Quiet, atmospheric and unspoiled, Bundi enchants visitors with blue-tinted old lanes, ornate painted palaces and dozens of remarkable historic stepwells.",
    suggestedDuration: "1–2 Days",
    attractions: [
      { name: "Taragarh Fort", description: "A dramatic hilltop fortress towering above the quiet town below." },
      { name: "Raniji Ki Baori", description: "An exquisitely carved multi-storey stepwell known as the Queen’s Stepwell." },
    ],
    relatedSlugs: ["kota", "chittorgarh", "ranthambore"],
    availableServices: ["Hadoti Circuit Cabs", "Private Outstation Transfers", "Customised Heritage Routes"],
    distanceNote: "Wonderful offbeat addition to any Rajasthan itinerary",
  },
  {
    slug: "kota",
    name: "Kota",
    tagline: "Chambal Riverfront & Hadoti Heritage",
    region: "Hadoti & Wildlife",
    image: "/images/destinations/chittorgarh.jpg",
    imageAlt: "Heritage palaces and architecture representing Hadoti region near Kota",
    imagePosition: "center 45%",
    introduction:
      "Located along the Chambal River, Kota combines grand royal palaces, lush gardens and serene river scenery with easy access to Bundi and Ranthambore.",
    suggestedDuration: "1–2 Days",
    attractions: [
      { name: "City Palace & Museum", description: "A stately riverside palace housing royal murals and historic artefacts." },
      { name: "Chambal Gardens", description: "Well-laid landscaped gardens overlooking the peaceful Chambal River." },
    ],
    relatedSlugs: ["bundi", "chittorgarh", "ranthambore"],
    availableServices: ["Intercity Taxi", "Corporate Travel", "Family Outstation Cabs"],
    distanceNote: "Convenient hub connecting eastern Rajasthan & Madhya Pradesh",
  },
  {
    slug: "barmer",
    name: "Barmer",
    tagline: "Authentic Thar Culture & Craft Traditions",
    region: "Marwar & Desert",
    image: "/images/destinations/barmer-kiradu.jpg",
    imageAlt: "Ancient carved sandstone Kiradu Temple in the desert hills of Barmer, Rajasthan",
    imagePosition: "center 40%",
    introduction:
      "Rich in folk music, hand-block printing, embroidery and desert hospitality, Barmer offers an authentic glimpse into western Rajasthan’s enduring traditions.",
    suggestedDuration: "1–2 Days",
    attractions: [
      { name: "Kiradu Temples", description: "Atmospheric ruined temples renowned for intricate medieval stone carvings." },
      { name: "Barmer Old Town & Crafts", description: "Vibrant markets known for traditional Rajasthani textiles and crafts." },
    ],
    relatedSlugs: ["jodhpur", "jaisalmer", "osian"],
    availableServices: ["Jodhpur to Barmer Cab", "Corporate Field Travel", "One-Way & Round Trip"],
    distanceNote: "Direct western Rajasthan connectivity from Jodhpur",
  },
  {
    slug: "osian",
    name: "Osian",
    tagline: "Ancient Oasis & Golden Desert Dunes",
    region: "Marwar & Desert",
    image: "/images/gallery/gallery-07.webp",
    imageAlt: "Innova Crysta fleet at golden Rajasthan sand dunes near Osian and Thar",
    imagePosition: "center 55%",
    introduction:
      "Often called the gateway to the Thar Desert near Jodhpur, Osian pairs remarkably carved ancient temples with sweeping golden sand dunes ideal for half-day escapes.",
    suggestedDuration: "Half Day – 1 Day",
    attractions: [
      { name: "Sachiya Mata Temple", description: "A revered hilltop temple offering serene desert sunset views." },
      { name: "Osian Sand Dunes", description: "Accessible desert dunes ideal for sunset drives and camel experiences." },
    ],
    relatedSlugs: ["jodhpur", "bikaner", "jaisalmer"],
    availableServices: ["Jodhpur–Osian Sunset Tour", "Desert Excursion Cabs", "Family SUV & Tempo"],
    distanceNote: "Popular easy desert excursion from Jodhpur",
  },
  {
    slug: "ranthambore",
    name: "Ranthambore",
    tagline: "Historic Fortress & Wild Tiger Reserve",
    region: "Hadoti & Wildlife",
    image: "/images/destinations/ranthambore-waterfall.jpg",
    imageAlt: "Natural waterfall near Ranthambore Fort, Sawai Madhopur, Rajasthan",
    imagePosition: "center 50%",
    introduction:
      "Where an ancient hill fort meets dry deciduous forest, seasonal waterfalls and lotus-filled lakes, Ranthambore is one of India’s most celebrated wildlife destinations.",
    suggestedDuration: "2 Days",
    attractions: [
      { name: "Ranthambore National Park", description: "Renowned tiger reserve featuring dramatic landscapes and rich wildlife." },
      { name: "Ranthambore Fort", description: "A historic hilltop fort nestled right inside the reserve with sweeping views." },
    ],
    relatedSlugs: ["jaipur", "bundi", "kota"],
    availableServices: ["Jaipur–Ranthambore Transfers", "Private Tour Cabs", "Railway Station Pickups"],
    distanceNote: "Seamless transfers to Sawai Madhopur station & resorts",
  },
];

export const getDestinationBySlug = (slug: string) =>
  destinationsData.find((d) => d.slug === slug);
