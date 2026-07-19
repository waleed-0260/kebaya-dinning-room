// NOTE: No public menu/pricing was available for Kebaya Dining Room at build time.
// These are illustrative Classic Straits/Nyonya-style dishes in the right register —
// swap for the real menu from kebaya.com.my when available.

export type MenuCategory =
  | "Snacks & Starters"
  | "Small Plates"
  | "Mains"
  | "Vegetables & Sides"
  | "Desserts"
  | "Cocktails & Drinks";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  badge?: "Signature" | "Chef's Recommendation" | "Non-Alcoholic";
};

export const menuCategories: MenuCategory[] = [
  "Snacks & Starters",
  "Small Plates",
  "Mains",
  "Vegetables & Sides",
  "Desserts",
  "Cocktails & Drinks",
];

export const menu: MenuItem[] = [
  {
    id: "kerabu-kacang-botol",
    name: "Kerabu Kacang Botol",
    description: "Four-angled bean salad with toasted coconut and calamansi dressing.",
    price: 24,
    category: "Snacks & Starters",
    image: "https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=800&q=80&auto=format",
  },
  {
    id: "popiah-nyonya",
    name: "Popiah Nyonya",
    description: "Fresh rolled crepe with braised turnip, prawn, and egg.",
    price: 22,
    category: "Snacks & Starters",
    image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800&q=80&auto=format",
  },
  {
    id: "otak-otak",
    name: "Otak-Otak, Banana Leaf Steamed",
    description: "Spiced fish custard steamed in banana leaf, served warm.",
    price: 28,
    category: "Small Plates",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80&auto=format",
    badge: "Signature",
  },
  {
    id: "ayam-buah-keluak-tartlet",
    name: "Ayam Buah Keluak Tartlet",
    description: "Black nut and chicken filling in a delicate pastry shell.",
    price: 32,
    category: "Small Plates",
    image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800&q=80&auto=format",
  },
  {
    id: "chicken-curry-kapitan",
    name: "Nyonya Chicken Curry Kapitan",
    description: "Slow-simmered chicken curry with lemongrass, galangal, and coconut.",
    price: 58,
    category: "Mains",
    image: "https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=800&q=80&auto=format",
    badge: "Chef's Recommendation",
  },
  {
    id: "assam-prawn",
    name: "Assam Prawn, Tamarind Reduction",
    description: "Tiger prawns glazed in a tangy tamarind and chilli reduction.",
    price: 68,
    category: "Mains",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80&auto=format",
  },
  {
    id: "beef-rendang-tok",
    name: "Beef Rendang Tok",
    description: "Dry-braised beef with roasted coconut and a deep spice crust.",
    price: 62,
    category: "Mains",
    image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800&q=80&auto=format",
    badge: "Signature",
  },
  {
    id: "kangkung-belacan",
    name: "Kangkung Belacan",
    description: "Water spinach wok-fried with shrimp paste and bird's eye chilli.",
    price: 24,
    category: "Vegetables & Sides",
    image: "https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=800&q=80&auto=format",
  },
  {
    id: "chap-chye",
    name: "Chap Chye",
    description: "Braised mixed vegetables with glass noodles and fermented bean curd.",
    price: 26,
    category: "Vegetables & Sides",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80&auto=format",
  },
  {
    id: "sago-gula-melaka",
    name: "Sago Gula Melaka",
    description: "Chilled sago pearls in coconut milk and palm sugar syrup.",
    price: 22,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80&auto=format",
  },
  {
    id: "kuih-lapis-sampler",
    name: "Kuih Lapis Sampler",
    description: "A tasting of traditional layered Nyonya kuih.",
    price: 26,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80&auto=format",
  },
  {
    id: "kebaya-signature-sling",
    name: "Kebaya Signature Sling",
    description: "The house sling, built with tropical fruit and a spiced finish.",
    price: 48,
    category: "Cocktails & Drinks",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80&auto=format",
    badge: "Signature",
  },
  {
    id: "butterfly-pea-spritz",
    name: "Butterfly Pea & Calamansi Spritz",
    description: "A colour-shifting, citrus-forward mocktail.",
    price: 26,
    category: "Cocktails & Drinks",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80&auto=format",
    badge: "Non-Alcoholic",
  },
  {
    id: "teh-tarik-old-fashioned",
    name: "Teh Tarik Old Fashioned",
    description: "A Penang riff on the classic, pulled tea and all.",
    price: 46,
    category: "Cocktails & Drinks",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80&auto=format",
  },
];

export const featuredMenuIds = [
  "otak-otak",
  "chicken-curry-kapitan",
  "beef-rendang-tok",
  "kebaya-signature-sling",
];
