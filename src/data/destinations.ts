import type { Destination } from "@/types/tourism";
import { wikimediaFile } from "@/lib/wikimedia";

// CO2: JavaScript & TypeScript Engineering - typed structured data acts as the app's reusable content service.
export const destinations: Destination[] = [
  {
    id: "tirupati",
    slug: "tirupati",
    name: "Tirupati",
    state: "Andhra Pradesh",
    city: "Tirupati",
    regionType: "spiritual-site",
    description:
      "A sacred pilgrimage city wrapped in the Seshachalam Hills, Tirupati blends devotion, ritual rhythm, and serene forest landscapes into one of India’s most iconic spiritual journeys.",
    history:
      "Tirupati has flourished for centuries as the gateway to the Tirumala shrine. Dynasties including the Pallavas, Cholas, and Vijayanagara rulers contributed to its temple traditions, architecture, and pilgrim infrastructure.",
    heroImage: wikimediaFile("Tirumala overview.jpg"),
    heroImageAlt: "Sacred hills and temple-lit horizon around Tirupati at dawn",
    galleryImages: [
      {
        src: wikimediaFile("Tirumala temple.JPG"),
        alt: "Panoramic hill road leading toward Tirupati temple region",
      },
      {
        src: wikimediaFile("Silathoranam.jpg"),
        alt: "Temple silhouette framed by a dramatic sunrise",
      },
      {
        src: wikimediaFile("Tirumala Hills view.jpg"),
        alt: "Pilgrimage path through forested hills",
      },
    ],
    openingTime: "1:30 AM",
    closingTime: "12:00 AM",
    entryFee: "INR 300 (special entry darshan options vary)",
    foreignerFee: "INR 300",
    parkingFee: "INR 50-100",
    bestTimeToVisit: "September-February",
    recommendedDuration: "2 days",
    rating: 4.9,
    transportModes: ["Flights", "Trains", "Buses", "Taxi"],
    latitude: 13.6288,
    longitude: 79.4192,
    nearbyAttractions: [
      {
        name: "Sri Venkateswara Temple",
        distance: "22 km",
        description: "The spiritual centerpiece of Tirumala and one of the most visited temples in the world.",
      },
      {
        name: "Silathoranam",
        distance: "24 km",
        description: "A rare natural rock arch amid protected hill terrain.",
      },
      {
        name: "Kapila Theertham",
        distance: "4 km",
        description: "A temple and waterfall sanctuary at the foot of the hills.",
      },
    ],
    featuredAttractions: [
      {
        id: "sri-venkateswara-temple",
        name: "Sri Venkateswara Temple",
        description: "A magnificent Dravidian temple renowned for its gold-plated sanctum and timeless rituals.",
        image: wikimediaFile("Tirumala temple.JPG"),
        timings: "Nearly round the clock with darshan slots",
        entryFee: "From INR 300",
      },
      {
        id: "silathoranam",
        name: "Silathoranam",
        description: "A dramatic geological arch prized by pilgrims and nature lovers alike.",
        image: wikimediaFile("Silathoranam.jpg"),
        timings: "6:00 AM - 6:00 PM",
        entryFee: "Free",
      },
      {
        id: "kapila-theertham",
        name: "Kapila Theertham",
        description: "A sacred Shiva shrine beside a seasonal cascade and rocky gorge.",
        image: wikimediaFile("Kapila theertham.jpg"),
        timings: "5:00 AM - 8:00 PM",
        entryFee: "Free",
      },
    ],
    nearbyHotels: [
      {
        name: "Marasa Sarovar Premiere",
        category: "premium",
        priceRange: "INR 7,500-11,000",
        distanceFromCenter: "5 km",
        rating: 4.7,
        description: "Elegant hillside stay with spacious rooms and family-friendly amenities.",
      },
      {
        name: "Pai Viceroy",
        category: "mid-range",
        priceRange: "INR 4,000-6,500",
        distanceFromCenter: "1 km",
        rating: 4.4,
        description: "A dependable city-center base near transport links and temple transfer points.",
      },
      {
        name: "Hotel Regalia Tirupati",
        category: "budget",
        priceRange: "INR 2,000-3,500",
        distanceFromCenter: "2 km",
        rating: 4.1,
        description: "Comfort-focused budget option suited to short pilgrim stays.",
      },
    ],
    suggestedItinerary: [
      {
        title: "Day 1: Arrival & Pilgrim Orientation",
        summary: "Settle in, arrange darshan logistics, and ease into Tirupati’s spiritual atmosphere.",
        highlights: ["Check into hotel", "Visit Kapila Theertham", "Evening local food trail"],
      },
      {
        title: "Day 2: Tirumala Circuit",
        summary: "Start before dawn for temple darshan, then explore Silathoranam and scenic viewpoints.",
        highlights: ["Early darshan", "Silathoranam", "Hill viewpoints and prasadam shopping"],
      },
    ],
    travelTips: [
      {
        title: "Book darshan slots early",
        detail: "Festival periods and weekends can see significantly longer queue times.",
      },
      {
        title: "Start before sunrise",
        detail: "Cooler hours make transfers smoother and allow more margin for security and queue checks.",
      },
    ],
    startingBudget: "From INR 4,500 / day",
    budgetTier: "mid-range",
    costEstimate: {
      backpacker: "INR 3,000-4,500",
      comfort: "INR 5,000-8,500",
      premium: "INR 10,000+",
    },
  },
  {
    id: "visakhapatnam",
    slug: "visakhapatnam",
    name: "Visakhapatnam",
    state: "Andhra Pradesh",
    city: "Visakhapatnam",
    regionType: "city",
    description:
      "Visakhapatnam pairs a curving coastline with naval history, breezy hilltop viewpoints, and an easy urban rhythm that makes it one of India’s most approachable seaside cities.",
    history:
      "A historic port with roots in ancient trade routes, Visakhapatnam evolved through colonial shipping, naval significance, and post-independence industrial growth into Andhra’s leading coastal city.",
    heroImage: wikimediaFile("An afternoon view of RK Beach in Visakhapatnam.JPG"),
    heroImageAlt: "Golden-hour coastline and surf along Visakhapatnam",
    galleryImages: [
      {
        src: wikimediaFile("RK Beach Visakhapatnam.jpg"),
        alt: "Ocean waves meeting the promenade near RK Beach",
      },
      {
        src: wikimediaFile("Vizag aerial view.jpg"),
        alt: "Drone-style coast and city skyline view",
      },
      {
        src: wikimediaFile("View of MVP Colony and Beach Rd from Kailasgiri.jpg"),
        alt: "Hilltop outlook over sea and urban shoreline",
      },
    ],
    openingTime: "Open city attractions vary by site",
    closingTime: "Most attractions close by 7:00 PM",
    entryFee: "Mixed; many promenades are free",
    foreignerFee: "Varies by attraction",
    parkingFee: "INR 30-80",
    bestTimeToVisit: "November-February",
    recommendedDuration: "2-3 days",
    rating: 4.8,
    transportModes: ["Flights", "Trains", "Buses", "Taxi"],
    latitude: 17.6868,
    longitude: 83.2185,
    nearbyAttractions: [
      {
        name: "RK Beach",
        distance: "3 km",
        description: "The city’s signature waterfront promenade for sunrise walks and street food.",
      },
      {
        name: "INS Kursura Museum",
        distance: "4 km",
        description: "A retired submarine turned naval museum on the beachfront.",
      },
      {
        name: "Kailasagiri",
        distance: "8 km",
        description: "A hilltop leisure park with panoramic coast views.",
      },
    ],
    featuredAttractions: [
      {
        id: "rk-beach",
        name: "RK Beach",
        description: "A lively shoreline perfect for early walks, photography, and relaxed evenings.",
        image: wikimediaFile("RK Beach Visakhapatnam.jpg"),
        timings: "Open all day",
        entryFee: "Free",
      },
      {
        id: "ins-kursura-museum",
        name: "INS Kursura Museum",
        description: "A fascinating submarine museum that brings maritime history to life.",
        image: wikimediaFile("INS Kursura (S20).jpg"),
        timings: "2:00 PM - 8:30 PM",
        entryFee: "INR 70",
      },
      {
        id: "kailasagiri",
        name: "Kailasagiri",
        description: "An elevated urban escape with landscaped grounds and postcard-worthy viewpoints.",
        image: wikimediaFile("Shiva and Parvati statues on Kailasagiri hill (May 2019).jpg"),
        timings: "10:00 AM - 8:00 PM",
        entryFee: "INR 20",
      },
    ],
    nearbyHotels: [
      {
        name: "Novotel Visakhapatnam Varun Beach",
        category: "premium",
        priceRange: "INR 8,500-13,000",
        distanceFromCenter: "2 km",
        rating: 4.7,
        description: "Iconic seafront stay with expansive Bay of Bengal views.",
      },
      {
        name: "WelcomHotel Devee Grand Bay",
        category: "mid-range",
        priceRange: "INR 5,000-8,000",
        distanceFromCenter: "3 km",
        rating: 4.5,
        description: "Well-located business and leisure base with easy beach access.",
      },
      {
        name: "Treebo MVP Grand",
        category: "budget",
        priceRange: "INR 2,500-4,000",
        distanceFromCenter: "6 km",
        rating: 4.0,
        description: "Budget-friendly stay suited to short city explorations.",
      },
    ],
    suggestedItinerary: [
      {
        title: "Day 1: Coastline & Culture",
        summary: "Explore the beach circuit, submarine museum, and evening promenade scene.",
        highlights: ["RK Beach sunrise", "INS Kursura Museum", "Beach road dinner"],
      },
      {
        title: "Day 2: Scenic Elevation",
        summary: "Spend the day around Kailasagiri and coastal viewpoints.",
        highlights: ["Kailasagiri", "Scenic ropeway area", "Sunset city overlooks"],
      },
    ],
    travelTips: [
      {
        title: "Reserve evenings for the promenade",
        detail: "The beachfront is cooler, livelier, and more atmospheric after sunset.",
      },
      {
        title: "Carry light layers",
        detail: "Sea breezes can make mornings and nights feel cooler than inland temperatures suggest.",
      },
    ],
    startingBudget: "From INR 5,000 / day",
    budgetTier: "mid-range",
    costEstimate: {
      backpacker: "INR 3,500-5,000",
      comfort: "INR 5,500-9,000",
      premium: "INR 11,000+",
    },
  },
  {
    id: "araku-valley",
    slug: "araku-valley",
    name: "Araku Valley",
    state: "Andhra Pradesh",
    city: "Araku",
    regionType: "hill-station",
    description:
      "A lush valley of coffee estates, waterfalls, caves, and tribal culture, Araku is a cinematic cool-weather escape best explored slowly and with a camera in hand.",
    history:
      "Araku’s story is tied to the Eastern Ghats, indigenous communities, and the mountain railway routes that gradually opened the valley to scenic tourism without erasing its natural character.",
    heroImage: wikimediaFile("Vizag Araku Valley.jpg"),
    heroImageAlt: "Mist rolling across Araku Valley hills and plantations",
    galleryImages: [
      {
        src: wikimediaFile("Araku Valley view 44.jpg"),
        alt: "Verdant ridgelines and valley viewpoints in Araku",
      },
      {
        src: wikimediaFile("Araku valley view from Road.jpg"),
        alt: "Forest canopy and hiking trail in the Eastern Ghats",
      },
      {
        src: wikimediaFile("Araku Valley coffee plantations in Ananthagiri hills in Andhra Pradesh 05.jpg"),
        alt: "Waterfall plunging through dense greenery",
      },
    ],
    openingTime: "6:00 AM",
    closingTime: "6:00 PM",
    entryFee: "Area access varies by attraction",
    foreignerFee: "Varies by attraction",
    parkingFee: "INR 30-60",
    bestTimeToVisit: "October-March",
    recommendedDuration: "2 days",
    rating: 4.8,
    transportModes: ["Trains", "Buses", "Taxi"],
    latitude: 18.3274,
    longitude: 82.8779,
    nearbyAttractions: [
      {
        name: "Borra Caves",
        distance: "36 km",
        description: "Ancient limestone caves with dramatic chambers and natural formations.",
      },
      {
        name: "Katiki Waterfalls",
        distance: "45 km",
        description: "A rewarding waterfall reached via a rugged scenic approach.",
      },
      {
        name: "Padmapuram Gardens",
        distance: "2 km",
        description: "A manicured garden space with floral displays and family-friendly paths.",
      },
    ],
    featuredAttractions: [
      {
        id: "borra-caves",
        name: "Borra Caves",
        description: "Cathedral-like caverns illuminated to reveal immense rock formations.",
        image: wikimediaFile("Borra Caves.jpg"),
        timings: "10:00 AM - 5:00 PM",
        entryFee: "INR 80",
      },
      {
        id: "katiki-waterfalls",
        name: "Katiki Waterfalls",
        description: "A wild cascade tucked into a forested landscape beyond the main valley route.",
        image: wikimediaFile("Katiki waterfalls.jpg"),
        timings: "7:00 AM - 5:00 PM",
        entryFee: "INR 50 approx. local access",
      },
      {
        id: "padmapuram-gardens",
        name: "Padmapuram Gardens",
        description: "A peaceful garden break featuring curated greenery and a toy-train feel.",
        image: wikimediaFile("Padmapuram gardens. Arakuvalley (21).JPG"),
        timings: "8:30 AM - 6:00 PM",
        entryFee: "INR 40",
      },
    ],
    nearbyHotels: [
      {
        name: "Haritha Valley Resort",
        category: "mid-range",
        priceRange: "INR 4,500-6,500",
        distanceFromCenter: "1 km",
        rating: 4.3,
        description: "A scenic base with classic valley views and easy attraction access.",
      },
      {
        name: "Casa Holiday Resorts",
        category: "premium",
        priceRange: "INR 6,500-9,500",
        distanceFromCenter: "3 km",
        rating: 4.4,
        description: "Comfortable elevated stay suited to couples and photography-focused travelers.",
      },
      {
        name: "Krishna Tara Comforts",
        category: "budget",
        priceRange: "INR 2,000-3,200",
        distanceFromCenter: "2 km",
        rating: 3.9,
        description: "A simple and practical stay for short itineraries.",
      },
    ],
    suggestedItinerary: [
      {
        title: "Day 1: Valley Arrival",
        summary: "Travel by rail or road into Araku and spend the afternoon at gardens and viewpoints.",
        highlights: ["Scenic train journey", "Padmapuram Gardens", "Coffee tasting"],
      },
      {
        title: "Day 2: Caves & Waterfalls",
        summary: "Dedicate the day to Borra Caves and the Katiki route with a flexible pace.",
        highlights: ["Borra Caves", "Katiki Waterfalls", "Sunset in the valley"],
      },
    ],
    travelTips: [
      {
        title: "Start with the train if possible",
        detail: "The journey into Araku is a major part of the experience and offers spectacular scenery.",
      },
      {
        title: "Wear proper shoes",
        detail: "Cave surfaces and waterfall access points can be uneven or slippery.",
      },
    ],
    startingBudget: "From INR 4,000 / day",
    budgetTier: "budget",
    costEstimate: {
      backpacker: "INR 2,800-4,200",
      comfort: "INR 4,500-7,000",
      premium: "INR 8,500+",
    },
  },
  {
    id: "gandikota",
    slug: "gandikota",
    name: "Gandikota",
    state: "Andhra Pradesh",
    city: "Kadapa district",
    regionType: "heritage-site",
    description:
      "Often called the Grand Canyon of India, Gandikota fuses canyon-edge drama with fort ruins, sandstone cliffs, and still, expansive landscapes.",
    history:
      "Gandikota rose to prominence under medieval dynasties and later the Qutb Shahi and Mughal powers. Its fort complex once guarded an important strategic gorge carved by the Penna River.",
    heroImage: wikimediaFile("A view of Gandikota Canyon from Raghunatha Swamy Temple.jpg"),
    heroImageAlt: "Vast canyon cliffs and river bend at Gandikota",
    galleryImages: [
      {
        src: wikimediaFile("A sunset view of Gandikota canyon River Pennar Andhra Pradesh India.jpg"),
        alt: "Dramatic cliff edge and layered canyon light",
      },
      {
        src: wikimediaFile("Fort wall in Gandikota.jpg"),
        alt: "Fort walls and plateau terrain near sunset",
      },
      {
        src: wikimediaFile("Gandikota canyon wall.jpg"),
        alt: "Wide-open landscape around the canyon plateau",
      },
    ],
    openingTime: "8:00 AM",
    closingTime: "6:00 PM",
    entryFee: "Free",
    foreignerFee: "Free",
    parkingFee: "INR 40",
    bestTimeToVisit: "September-February",
    recommendedDuration: "1-2 days",
    rating: 4.7,
    transportModes: ["Trains", "Buses", "Taxi"],
    latitude: 14.8167,
    longitude: 78.2833,
    nearbyAttractions: [
      {
        name: "Gandikota Fort",
        distance: "0 km",
        description: "A sprawling fortified settlement with granaries, temples, and mosques.",
      },
      {
        name: "Grand Canyon Viewpoint",
        distance: "1 km",
        description: "The signature overlook across the Penna gorge.",
      },
    ],
    featuredAttractions: [
      {
        id: "gandikota-fort",
        name: "Gandikota Fort",
        description: "A rugged historic complex whose weathered walls frame the canyon landscape beautifully.",
        image: wikimediaFile("Fort wall in Gandikota.jpg"),
        timings: "8:00 AM - 6:00 PM",
        entryFee: "Free",
      },
      {
        id: "grand-canyon-viewpoint",
        name: "Grand Canyon Viewpoint",
        description: "A raw and unforgettable panoramic edge above the gorge.",
        image: wikimediaFile("A sunset view of Gandikota canyon River Pennar Andhra Pradesh India.jpg"),
        timings: "Sunrise - Sunset",
        entryFee: "Free",
      },
    ],
    nearbyHotels: [
      {
        name: "Haritha Hotel Gandikota",
        category: "mid-range",
        priceRange: "INR 3,500-5,500",
        distanceFromCenter: "0.5 km",
        rating: 4.1,
        description: "The practical in-zone option for sunrise and sunset canyon sessions.",
      },
      {
        name: "Royal County Resort",
        category: "budget",
        priceRange: "INR 2,000-3,500",
        distanceFromCenter: "14 km",
        rating: 3.8,
        description: "A no-frills stopover option for travelers moving through Kadapa district.",
      },
      {
        name: "Eco Camp Experience",
        category: "premium",
        priceRange: "INR 6,000-9,000",
        distanceFromCenter: "1 km",
        rating: 4.5,
        description: "Immersive tented stays focused on canyon views and night skies.",
      },
    ],
    suggestedItinerary: [
      {
        title: "Day 1: Fort & Sunset Edge",
        summary: "Arrive by afternoon, explore the fort complex, and reserve sunset for the viewpoint.",
        highlights: ["Fort walk", "Historic ruins", "Sunset canyon photography"],
      },
      {
        title: "Day 2: Slow Morning Departure",
        summary: "Catch sunrise over the gorge before heading onward.",
        highlights: ["Sunrise viewpoint", "Local breakfast", "Return transfer"],
      },
    ],
    travelTips: [
      {
        title: "Carry water and sun protection",
        detail: "The canyon zone has limited shade during midday hours.",
      },
      {
        title: "Stay overnight if possible",
        detail: "Gandikota is at its best during sunrise and sunset, not midday.",
      },
    ],
    startingBudget: "From INR 3,500 / day",
    budgetTier: "budget",
    costEstimate: {
      backpacker: "INR 2,500-3,800",
      comfort: "INR 4,000-6,000",
      premium: "INR 7,500+",
    },
  },
  {
    id: "charminar",
    slug: "charminar",
    name: "Charminar",
    state: "Telangana",
    city: "Hyderabad",
    regionType: "heritage-site",
    description:
      "The unmistakable symbol of Hyderabad, Charminar sits at the heart of an old-city tapestry of bazaars, mosques, pearls, perfume, and layered Deccani history.",
    history:
      "Commissioned in 1591 by Muhammad Quli Qutb Shah, Charminar marked the founding of Hyderabad and remains one of the great architectural icons of the Deccan.",
    heroImage: wikimediaFile("Full view of Charminar.jpg"),
    heroImageAlt: "Charminar illuminated against the evening sky",
    galleryImages: [
      {
        src: wikimediaFile("Charminar At Night.jpg"),
        alt: "Historic urban architecture and bazaar atmosphere in old Hyderabad",
      },
      {
        src: wikimediaFile("Laad Bazaar.jpg"),
        alt: "Bustling night market with warm lights and color",
      },
      {
        src: wikimediaFile("Earrings sale Charminar Bazaar.jpg"),
        alt: "Street-level view of a vibrant heritage quarter",
      },
    ],
    openingTime: "9:30 AM",
    closingTime: "5:30 PM",
    entryFee: "INR 25",
    foreignerFee: "INR 300",
    parkingFee: "INR 50",
    bestTimeToVisit: "October-February",
    recommendedDuration: "Half day",
    rating: 4.8,
    transportModes: ["Flights", "Trains", "Buses", "Taxi"],
    latitude: 17.3616,
    longitude: 78.4747,
    nearbyAttractions: [
      {
        name: "Laad Bazaar",
        distance: "0.2 km",
        description: "A famous shopping street for bangles, pearls, and festive accessories.",
      },
    ],
    featuredAttractions: [
      {
        id: "charminar-monument",
        name: "Charminar Monument",
        description: "A symmetrical 16th-century landmark that still anchors the city’s cultural imagination.",
        image: wikimediaFile("Full view of Charminar.jpg"),
        timings: "9:30 AM - 5:30 PM",
        entryFee: "INR 25",
      },
      {
        id: "laad-bazaar",
        name: "Laad Bazaar",
        description: "A colorful lane of bangles, textiles, perfumes, and old-city energy.",
        image: wikimediaFile("Laad Bazaar.jpg"),
        timings: "11:00 AM - 11:00 PM",
        entryFee: "Free",
      },
    ],
    nearbyHotels: [
      {
        name: "Taj Falaknuma Palace",
        category: "premium",
        priceRange: "INR 24,000+",
        distanceFromCenter: "6 km",
        rating: 4.9,
        description: "A once-in-a-lifetime palace stay for travelers leaning into Hyderabad’s grandeur.",
      },
      {
        name: "The Plaza Hotel",
        category: "mid-range",
        priceRange: "INR 4,500-7,000",
        distanceFromCenter: "5 km",
        rating: 4.2,
        description: "Comfortable city access with decent old-city reach.",
      },
      {
        name: "Hotel Shadab Residency",
        category: "budget",
        priceRange: "INR 2,200-3,800",
        distanceFromCenter: "1 km",
        rating: 3.9,
        description: "Simple stay for travelers prioritizing location and food trails.",
      },
    ],
    suggestedItinerary: [
      {
        title: "Morning: Monument & Market",
        summary: "Visit Charminar early, then walk into Laad Bazaar before the main crowds.",
        highlights: ["Charminar ascent", "Laad Bazaar shopping", "Irani chai stop"],
      },
      {
        title: "Evening: Old City Food Trail",
        summary: "Return after dusk for the atmosphere, lights, and signature Hyderabadi flavors.",
        highlights: ["Street photography", "Biryani dinner", "Night bazaar stroll"],
      },
    ],
    travelTips: [
      {
        title: "Visit early or late",
        detail: "Midday traffic and crowd density are significantly higher around the monument precinct.",
      },
      {
        title: "Keep cash for small purchases",
        detail: "Many bazaar vendors still prefer quick cash or UPI transactions.",
      },
    ],
    startingBudget: "From INR 4,800 / day",
    budgetTier: "mid-range",
    costEstimate: {
      backpacker: "INR 3,200-4,800",
      comfort: "INR 5,500-8,500",
      premium: "INR 14,000+",
    },
  },
  {
    id: "golconda-fort",
    slug: "golconda-fort",
    name: "Golconda Fort",
    state: "Telangana",
    city: "Hyderabad",
    regionType: "heritage-site",
    description:
      "Golconda Fort delivers an unforgettable blend of acoustic engineering, layered battlements, royal memory, and sweeping views over Hyderabad’s western skyline.",
    history:
      "Initially a mud fort under the Kakatiyas, Golconda expanded under the Qutb Shahi rulers into a formidable citadel associated with the diamond trade and Deccani court culture.",
    heroImage: wikimediaFile("The Golkonda Fort.jpg"),
    heroImageAlt: "Golconda Fort walls glowing in warm evening light",
    galleryImages: [
      {
        src: wikimediaFile("Golconda Fort - 107.jpg"),
        alt: "Stone fortifications and layered gateways at Golconda",
      },
      {
        src: wikimediaFile("Golconda Fort - 027.jpg"),
        alt: "Elevated skyline view from historic ramparts",
      },
      {
        src: wikimediaFile("Golconda Fort - 114.jpg"),
        alt: "Heritage path and fortified corridor at dusk",
      },
    ],
    openingTime: "9:00 AM",
    closingTime: "5:30 PM",
    entryFee: "INR 25",
    foreignerFee: "INR 300",
    parkingFee: "INR 50",
    bestTimeToVisit: "October-February",
    recommendedDuration: "3-4 hours",
    rating: 4.8,
    transportModes: ["Flights", "Trains", "Buses", "Taxi"],
    latitude: 17.3833,
    longitude: 78.4011,
    nearbyAttractions: [
      {
        name: "Qutb Shahi Tombs",
        distance: "2 km",
        description: "A remarkable necropolis of domed mausoleums surrounded by gardens.",
      },
    ],
    featuredAttractions: [
      {
        id: "golconda-citadel",
        name: "Golconda Citadel",
        description: "The upper fort rewards the climb with commanding views and strong architectural character.",
        image: wikimediaFile("Golconda Fort - 107.jpg"),
        timings: "9:00 AM - 5:30 PM",
        entryFee: "INR 25",
      },
      {
        id: "acoustic-point",
        name: "Acoustic Entrance Point",
        description: "A famed engineering feature where a clap at the gate travels deep into the fort.",
        image: wikimediaFile("Golconda Fort - 027.jpg"),
        timings: "9:00 AM - 5:30 PM",
        entryFee: "Included",
      },
    ],
    nearbyHotels: [
      {
        name: "ITC Kohenur",
        category: "premium",
        priceRange: "INR 12,000-18,000",
        distanceFromCenter: "11 km",
        rating: 4.8,
        description: "Luxury urban stay with strong dining and polished service.",
      },
      {
        name: "Oakwood Residence Kapil Hyderabad",
        category: "mid-range",
        priceRange: "INR 6,000-9,000",
        distanceFromCenter: "8 km",
        rating: 4.5,
        description: "A refined apartment-style option for longer city stays.",
      },
      {
        name: "Hotel Marjan International",
        category: "budget",
        priceRange: "INR 2,500-4,000",
        distanceFromCenter: "7 km",
        rating: 3.8,
        description: "Convenient budget base for heritage-focused travelers.",
      },
    ],
    suggestedItinerary: [
      {
        title: "Late Afternoon Heritage Walk",
        summary: "Arrive after lunch and save the higher climb and viewpoints for the softer evening light.",
        highlights: ["Main gate acoustics", "Rampart climb", "Sunset over Hyderabad"],
      },
    ],
    travelTips: [
      {
        title: "Wear comfortable shoes",
        detail: "The fort involves uphill walking, uneven stone surfaces, and open sun exposure.",
      },
      {
        title: "Plan for the light-and-sound zone",
        detail: "If you later add the evening show to your itinerary, allow for a longer stay and return transport.",
      },
    ],
    startingBudget: "From INR 5,200 / day",
    budgetTier: "mid-range",
    costEstimate: {
      backpacker: "INR 3,500-5,000",
      comfort: "INR 5,500-8,800",
      premium: "INR 12,500+",
    },
  },
  {
    id: "ramappa-temple",
    slug: "ramappa-temple",
    name: "Ramappa Temple",
    state: "Telangana",
    city: "Mulugu",
    regionType: "heritage-site",
    description:
      "A UNESCO-recognized Kakatiya masterpiece, Ramappa Temple is celebrated for its sculpted pillars, floating bricks, and refined dance-panel artistry.",
    history:
      "Built in the 13th century during the Kakatiya era, the temple is formally known as Rudreshwara Temple and stands as one of the finest surviving expressions of regional temple craftsmanship.",
    heroImage: wikimediaFile("Ramappa Temple.png"),
    heroImageAlt: "Stone temple architecture rising from a serene landscape",
    galleryImages: [
      {
        src: wikimediaFile("Ramappa Temple (22).jpg"),
        alt: "Intricate temple geometry and carved pillars",
      },
      {
        src: wikimediaFile("Nandi Ramappa.jpg"),
        alt: "Warm stone textures and heritage courtyard atmosphere",
      },
      {
        src: wikimediaFile("Ramappa Temple - Nandi Mandapa.jpg"),
        alt: "Temple silhouette under a golden sky",
      },
    ],
    openingTime: "6:00 AM",
    closingTime: "6:00 PM",
    entryFee: "INR 40",
    foreignerFee: "INR 600",
    parkingFee: "INR 40",
    bestTimeToVisit: "October-March",
    recommendedDuration: "Half day",
    rating: 4.8,
    transportModes: ["Trains", "Buses", "Taxi"],
    latitude: 18.2591,
    longitude: 79.9435,
    nearbyAttractions: [
      {
        name: "Ramappa Lake",
        distance: "2 km",
        description: "A tranquil waterbody and scenic extension to the temple visit.",
      },
    ],
    featuredAttractions: [
      {
        id: "rudreshwara-shrine",
        name: "Rudreshwara Shrine",
        description: "The temple core, known for its refined sculptural ornament and elegant proportions.",
        image: wikimediaFile("Ramappa Temple (22).jpg"),
        timings: "6:00 AM - 6:00 PM",
        entryFee: "INR 40",
      },
      {
        id: "kakatiya-carvings",
        name: "Kakatiya Carving Panels",
        description: "Detailed narrative and dance-themed stonework that rewards slow observation.",
        image: wikimediaFile("Nandi Ramappa.jpg"),
        timings: "6:00 AM - 6:00 PM",
        entryFee: "Included",
      },
    ],
    nearbyHotels: [
      {
        name: "Haritha Ramappa",
        category: "mid-range",
        priceRange: "INR 3,500-5,000",
        distanceFromCenter: "1 km",
        rating: 4.0,
        description: "A practical tourism guesthouse close to the temple precinct.",
      },
      {
        name: "Mulugu Residency",
        category: "budget",
        priceRange: "INR 1,800-3,000",
        distanceFromCenter: "14 km",
        rating: 3.7,
        description: "Simple town stay best for road-trip itineraries.",
      },
      {
        name: "Private Eco Retreat",
        category: "premium",
        priceRange: "INR 6,500-9,000",
        distanceFromCenter: "8 km",
        rating: 4.3,
        description: "Nature-forward premium stay for slow, scenic travel.",
      },
    ],
    suggestedItinerary: [
      {
        title: "Morning Heritage Session",
        summary: "Arrive early for softer light and quieter observation of carvings and structure.",
        highlights: ["Temple photography", "Carving study", "Ramappa Lake detour"],
      },
    ],
    travelTips: [
      {
        title: "Visit in the morning",
        detail: "The carved surfaces are easier to appreciate in gentler light and lower heat.",
      },
      {
        title: "Pair with Warangal region travel",
        detail: "Ramappa combines well with other Kakatiya-era heritage sites on a wider circuit.",
      },
    ],
    startingBudget: "From INR 3,800 / day",
    budgetTier: "budget",
    costEstimate: {
      backpacker: "INR 2,800-4,000",
      comfort: "INR 4,500-6,500",
      premium: "INR 8,000+",
    },
  },
  {
    id: "thousand-pillar-temple",
    slug: "thousand-pillar-temple",
    name: "Thousand Pillar Temple",
    state: "Telangana",
    city: "Hanamkonda",
    regionType: "heritage-site",
    description:
      "An elegant Kakatiya-era temple complex in Hanamkonda, the Thousand Pillar Temple is known for its star-shaped plan, sculpted pillars, and deeply atmospheric stone detailing.",
    history:
      "Constructed in the 12th century by King Rudra Deva, the temple exemplifies Kakatiya architecture and remains a culturally significant monument in the Warangal region.",
    heroImage: wikimediaFile("100 Thousand Pillar Temple, Hanamkonda.jpg"),
    heroImageAlt: "Historic temple courtyard with richly carved stone columns",
    galleryImages: [
      {
        src: wikimediaFile("12th century Thousand Pillar temple, Hanumkonda, Telangana, India - 100.jpg"),
        alt: "Stone-pillared temple composition in warm light",
      },
      {
        src: wikimediaFile("54 Thousand Pillar Temple, Hanamkonda.jpg"),
        alt: "Carved architectural details and heritage symmetry",
      },
      {
        src: wikimediaFile("Statue of Nandi at the Thousand Pillar Temple 01.jpg"),
        alt: "Temple setting with sculpted stone surfaces",
      },
    ],
    openingTime: "6:00 AM",
    closingTime: "8:00 PM",
    entryFee: "Free",
    foreignerFee: "Free",
    parkingFee: "INR 30",
    bestTimeToVisit: "October-March",
    recommendedDuration: "2-3 hours",
    rating: 4.7,
    transportModes: ["Trains", "Buses", "Taxi"],
    latitude: 18.0036,
    longitude: 79.5716,
    nearbyAttractions: [
      {
        name: "Bhadrakali Temple",
        distance: "4 km",
        description: "A lakeside temple with strong local significance and a calm setting.",
      },
    ],
    featuredAttractions: [
      {
        id: "main-mandapa",
        name: "Main Mandapa",
        description: "A richly structured pillared space that reveals the temple’s celebrated craftsmanship.",
        image: wikimediaFile("12th century Thousand Pillar temple, Hanumkonda, Telangana, India - 100.jpg"),
        timings: "6:00 AM - 8:00 PM",
        entryFee: "Free",
      },
      {
        id: "nandi-shrine",
        name: "Monolithic Nandi",
        description: "A polished Nandi sculpture that stands among the site’s visual highlights.",
        image: wikimediaFile("Statue of Nandi at the Thousand Pillar Temple 01.jpg"),
        timings: "6:00 AM - 8:00 PM",
        entryFee: "Free",
      },
    ],
    nearbyHotels: [
      {
        name: "Hotel Ashoka Warangal",
        category: "mid-range",
        priceRange: "INR 3,500-5,500",
        distanceFromCenter: "5 km",
        rating: 4.1,
        description: "A dependable stay with easy access to Hanamkonda and Warangal sites.",
      },
      {
        name: "Hotel City Grand",
        category: "budget",
        priceRange: "INR 2,000-3,500",
        distanceFromCenter: "3 km",
        rating: 3.8,
        description: "A straightforward base for regional heritage circuits.",
      },
      {
        name: "Heritage Courtyard Retreat",
        category: "premium",
        priceRange: "INR 6,500-9,000",
        distanceFromCenter: "7 km",
        rating: 4.3,
        description: "Quiet premium option for travelers exploring the Kakatiya region in depth.",
      },
    ],
    suggestedItinerary: [
      {
        title: "Half-Day Heritage Trail",
        summary: "Pair the temple with nearby lakeside and regional heritage stops in Hanamkonda and Warangal.",
        highlights: ["Temple visit", "Bhadrakali area", "Regional cuisine stop"],
      },
    ],
    travelTips: [
      {
        title: "Take your time with the details",
        detail: "This site is best appreciated slowly rather than as a quick photo stop.",
      },
      {
        title: "Combine with Warangal heritage",
        detail: "The surrounding region deepens the context for Kakatiya architecture and history.",
      },
    ],
    startingBudget: "From INR 3,600 / day",
    budgetTier: "budget",
    costEstimate: {
      backpacker: "INR 2,700-3,800",
      comfort: "INR 4,000-6,000",
      premium: "INR 8,000+",
    },
  },
];

// CO4: State Architecture, Async Data Engineering & API Integration - derived map data projects only fields needed by map UI.
export const destinationMapData = destinations.map((destination) => ({
  slug: destination.slug,
  name: destination.name,
  latitude: destination.latitude,
  longitude: destination.longitude,
  image: destination.heroImage,
  description: destination.description,
  openingTime: destination.openingTime,
  closingTime: destination.closingTime,
  bestTimeToVisit: destination.bestTimeToVisit,
}));

export const states = ["Andhra Pradesh", "Telangana"] as const;

export const seasons = [
  "September-February",
  "November-February",
  "October-March",
  "October-February",
] as const;

// CO2: JavaScript & TypeScript Engineering - lookup helper isolates slug matching for route and metadata code.
export function getDestinationBySlug(slug: string) {
  return destinations.find((destination) => destination.slug === slug);
}
