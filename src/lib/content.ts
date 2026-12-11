// Editorial content for the site, built only from verified Food Planks
// material (docs/foodplanks.md, docs/menu-data-whatsapp-images.md and
// src/lib/restaurant.ts). Nothing here is invented; unverified values such as
// the pincode, exact hours, ratings and cost-for-two are deliberately absent.

export type SeatingArea = {
  id: string;
  title: string;
  tag: string;
  description: string;
  image: string;
  alt: string;
};

export const seatingAreas: SeatingArea[] = [
  {
    id: "indoor",
    title: "Indoor dining",
    tag: "WOOD & WARM LIGHTS",
    description:
      "Wooden interiors, string lights, flowers and murals. A warm room for family lunches and slow dinners.",
    image: "/images/exterior-3.jpg",
    alt: "Wooden seating and warm lights at Food Planks, Yelahanka",
  },
  {
    id: "garden",
    title: "Garden & open-air",
    tag: "SEATS UNDER THE SKY",
    description:
      "Outdoor seating in the garden setting, with the greenery and evening lights of Yelahanka around you.",
    image: "/images/exterior-1.jpg",
    alt: "Food Planks wooden exterior and garden path in Yelahanka",
  },
  {
    id: "huts",
    title: "Hut seating",
    tag: "A LITTLE PRIVACY",
    description:
      "Hut-style wooden seating for groups who want their own corner and a slower evening.",
    image: "/images/exterior-4.jpg",
    alt: "Wooden hut dining seating at Food Planks, Yelahanka",
  },
  {
    id: "celebrations",
    title: "Celebrations & private events",
    tag: "ROOM FOR A CROWD",
    description:
      "Birthdays, family functions, corporate evenings and banquets. Ask us about the space and the package that fits.",
    image: "/images/exterior-2.jpg",
    alt: "The Food Planks setting in Yelahanka",
  },
];

export type HeroSlide = {
  src: string;
  alt: string;
  /** Focal point for the wide hero crop; portrait sources need per-slide framing. */
  position?: string;
};

export const heroSlides: HeroSlide[] = [
  {
    src: "/images/hero-sunset.jpg",
    alt: "The wooden Food Planks restaurant exterior at sunset in Yelahanka",
    position: "center 45%",
  },
  {
    src: "/images/exterior-2.jpg",
    alt: "Warm wooden dining hall with tables and bamboo screens at Food Planks",
    position: "center 52%",
  },
  {
    src: "/images/drinks-upright.jpg",
    alt: "Colourful cocktails and mocktails on the table at Food Planks",
    position: "center 58%",
  },
  {
    src: "/images/exterior-4.jpg",
    alt: "Wooden hut dining seating at Food Planks, Yelahanka",
    position: "center 42%",
  },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "Where is Food Planks located?",
    a: "Food Planks is at 60, Allalasandra Main Road, Ambedkar Colony, Yelahanka New Town, Bengaluru, Karnataka. Use the Get directions link and your map app will take you to the restaurant.",
  },
  {
    q: "What cuisines does Food Planks serve?",
    a: "Our kitchen serves North Indian, Continental, Chinese, Salad, Seafood, Fast Food, Biryani and Beverages. We serve both vegetarian and non-vegetarian food.",
  },
  {
    q: "Do you have indoor and outdoor seating?",
    a: "Yes. Food Planks has both indoor and outdoor seating, including hut-style wooden seating. Parking is available and children are welcome.",
  },
  {
    q: "How do I book a table?",
    a: "Call +91 99011 58899 or +91 99011 78899 to plan your table. You can also send us an enquiry from this website and we will take it from there. For larger groups, ask about banquet packages.",
  },
  {
    q: "What are your opening hours?",
    a: "We are open daily. Hours can change season to season, so please confirm the current timings when you call or book.",
  },
  {
    q: "Can I host a birthday or private event?",
    a: "Yes. Food Planks hosts celebrations and private events, with vegetarian and non-vegetarian banquet packages. Share your date, guest count and event type through the enquiry form and we will get back to you with options.",
  },
  {
    q: "What banquet packages are available?",
    a: "We offer Silver, Gold and Platinum banquet packages for both vegetarian and non-vegetarian menus, priced per plate plus applicable taxes. Inclusions are listed on the menu page.",
  },
  {
    q: "Is Food Planks family friendly?",
    a: "Yes. Children are welcome, there is parking available, and the seating works for families, friends and larger groups.",
  },
];

export type Cuisine = {
  name: string;
  tag: string;
  description: string;
  image: string;
  alt: string;
  /** Focal point for the card crop. */
  position?: string;
};

export const cuisines: Cuisine[] = [
  {
    name: "North Indian",
    tag: "THE HEART OF IT",
    description: "Warm spices, rich gravies and breads for sharing.",
    image: "/images/food-north-indian.jpg",
    alt: "North Indian curry with rice served at Food Planks, Yelahanka",
  },
  {
    name: "Continental & Chinese",
    tag: "SOMETHING FOR EVERYONE",
    description: "Something different for every plate on the table.",
    image: "/images/food-5.jpg",
    alt: "Continental and Chinese dishes at Food Planks, Yelahanka",
    position: "center 70%",
  },
  {
    name: "Seafood & Biryani",
    tag: "FROM THE FULL MENU",
    description: "A long menu, so everyone finds something.",
    image: "/images/food-6.jpg",
    alt: "Seafood and biryani from the Food Planks menu",
    position: "center 70%",
  },
  {
    name: "Salads & Fast Food",
    tag: "LIGHTER BITES",
    description: "Fresh salads and familiar favourites between meals.",
    image: "/images/food-4.jpg",
    alt: "A plated dish served at Food Planks, Yelahanka",
  },
  {
    name: "Beverages",
    tag: "SIP & STAY",
    description: "Cocktails, mocktails and drinks for the table.",
    image: "/images/drinks-upright.jpg",
    alt: "Colourful cocktails and mocktails at Food Planks, Yelahanka",
  },
];

export type BanquetPackage = {
  tier: "Silver" | "Gold" | "Platinum";
  price: number;
  blurb: string;
  image: string;
  /** Focal point for the card crop; promo/portrait sources need framing. */
  position?: string;
  includes: string[];
};

export const banquet: Record<"veg" | "nonVeg", BanquetPackage[]> = {
  veg: [
    {
      tier: "Silver",
      price: 749,
      blurb:
        "A generous vegetarian table: two snacks, two soups, two mains, dal, rice and bread service, with two desserts.",
      image: "/images/food-north-indian.jpg",
      position: "center 46%",
      includes: [
        "1 welcome drink",
        "2 snacks",
        "2 soups",
        "2 salads",
        "2 main courses",
        "1 dal",
        "Steamed rice & flavoured rice",
        "Assorted Indian bread",
        "2 desserts",
        "Curd / raita",
        "Pickle, papad & rasam",
      ],
    },
    {
      tier: "Gold",
      price: 849,
      blurb:
        "The middle table: a third snack and main course, hot dessert with ice cream, and the full rice-and-bread service.",
      image: "/images/food-2.jpg",
      position: "center 64%",
      includes: [
        "1 welcome drink",
        "3 snacks",
        "2 soups",
        "2 salads",
        "3 main courses",
        "1 dal",
        "Steamed rice & flavoured rice",
        "Assorted Indian bread",
        "Dessert (hot) with ice cream",
        "Curd / raita",
        "Pickle, papad & rasam",
      ],
    },
    {
      tier: "Platinum",
      price: 999,
      blurb:
        "The full vegetarian spread: four snacks, four mains, three salads, and two desserts, hot and cold.",
      image: "/images/food-2.jpg",
      position: "center 64%",
      includes: [
        "2 welcome drinks",
        "4 snacks",
        "2 soups",
        "3 salads",
        "4 main courses",
        "1 dal",
        "Steamed rice & flavoured rice",
        "Assorted Indian bread",
        "2 desserts (hot & cold)",
        "Curd / raita",
        "Pickle, papad & rasam",
      ],
    },
  ],
  nonVeg: [
    {
      tier: "Silver",
      price: 899,
      blurb:
        "A mixed table: veg and non-veg snacks, three mains with chicken, flavoured rice and two desserts.",
      image: "/images/food-6.jpg",
      position: "center 70%",
      includes: [
        "1 welcome drink",
        "2 snacks (1 veg, 1 non-veg)",
        "2 soups",
        "2 salads",
        "3 main courses (2 veg, 1 chicken)",
        "1 dal",
        "Flavoured rice (veg & non-veg)",
        "Assorted Indian bread",
        "2 desserts (hot & cold)",
        "Steamed rice & rasam",
        "Pickle, papad & raitha",
      ],
    },
    {
      tier: "Gold",
      price: 949,
      blurb:
        "A step up: paneer joins the snacks, soups come veg and non-veg, and desserts are served hot and cold.",
      image: "/images/food-3.jpg",
      position: "center 62%",
      includes: [
        "1 welcome drink",
        "3 snacks (1 veg, 1 paneer, 1 non-veg)",
        "2 soups (1 veg, 1 non-veg)",
        "2 salads",
        "3 main courses (2 veg, 1 chicken)",
        "1 dal",
        "Flavoured rice (veg & non-veg)",
        "Assorted Indian bread",
        "2 desserts (hot & cold)",
        "Steamed rice & rasam",
        "Pickle, papad & raitha",
      ],
    },
    {
      tier: "Platinum",
      price: 1050,
      blurb:
        "The complete non-vegetarian banquet: four snacks, three mains with paneer and chicken, three salads and two desserts.",
      image: "/images/food-5.jpg",
      position: "center 70%",
      includes: [
        "2 welcome drinks",
        "4 snacks (2 veg, 2 non-veg)",
        "2 soups (1 veg, 1 non-veg)",
        "3 salads",
        "3 main courses (1 veg, 1 paneer, 1 chicken)",
        "1 dal",
        "Flavoured rice (veg & non-veg)",
        "Assorted Indian bread",
        "2 desserts (hot & cold)",
        "Steamed rice & rasam",
        "Pickle, papad & raitha",
      ],
    },
  ],
};

export type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  category: "Food" | "Spaces" | "Drinks";
};

export const v2Gallery: GalleryItem[] = [
  {
    src: "/images/exterior-1.jpg",
    alt: "Food Planks wooden exterior and garden path in Yelahanka",
    title: "Under the lights",
    category: "Spaces",
  },
  {
    src: "/images/exterior-2.jpg",
    alt: "The Food Planks restaurant setting in Yelahanka",
    title: "The Food Planks exterior",
    category: "Spaces",
  },
  {
    src: "/images/exterior-3.jpg",
    alt: "Wooden seating and warm lights at Food Planks, Yelahanka",
    title: "Wooden seating",
    category: "Spaces",
  },
  {
    src: "/images/exterior-4.jpg",
    alt: "Wooden hut dining seating at Food Planks, Yelahanka",
    title: "Hut seating",
    category: "Spaces",
  },
  {
    src: "/images/food-4.jpg",
    alt: "A plated dish served at Food Planks, Yelahanka",
    title: "From the kitchen",
    category: "Food",
  },
  {
    src: "/images/food-2.jpg",
    alt: "A dish served at Food Planks, Yelahanka",
    title: "From the kitchen",
    category: "Food",
  },
  {
    src: "/images/food-3.jpg",
    alt: "A dish served at Food Planks, Yelahanka",
    title: "From the kitchen",
    category: "Food",
  },
  {
    src: "/images/food-6.jpg",
    alt: "A dish served at Food Planks, Yelahanka",
    title: "From the kitchen",
    category: "Food",
  },
  {
    src: "/images/food-north-indian.jpg",
    alt: "North Indian curry with rice served at Food Planks",
    title: "North Indian plates",
    category: "Food",
  },
  {
    src: "/images/drinks-upright.jpg",
    alt: "Colourful cocktails and mocktails on the table at Food Planks",
    title: "Cocktails & mocktails",
    category: "Drinks",
  },
];

export const amenities = [
  "Indoor & outdoor seating",
  "Hut-style wooden seating",
  "Parking available",
  "Children welcome",
  "Good for groups & celebrations",
  "Banquet packages",
];
