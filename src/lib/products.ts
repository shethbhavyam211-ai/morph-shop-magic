export type Product = {
  handle: string;
  title: string;
  tagline: string;
  description: string;
  price: number;
  currency: string;
  emoji: string;
  category: string;
  palette: [string, string, string]; // background blob colors
  variants: { name: string; options: string[] }[];
};

export const products: Product[] = [
  {
    handle: "glow-rangoli-kit",
    title: "Glow-in-the-Dark Rangoli Kit",
    tagline: "Festivals that outlast sunset.",
    description:
      "Photoluminescent powders in seven jewel tones, stencils inspired by Kolam tradition, and a midnight-blue practice mat. Charges under any light, glows for six hours.",
    price: 1499,
    currency: "INR",
    emoji: "🪔",
    category: "Ritual",
    palette: ["#22d3a8", "#7c3aed", "#0f172a"],
    variants: [{ name: "Size", options: ["Starter (5 colors)", "Master (12 colors)"] }],
  },
  {
    handle: "spice-box-deccan",
    title: "Artisan Deccan Spice Box",
    tagline: "Nine heirloom masalas, one teakwood drum.",
    description:
      "Hand-pounded by a cooperative in Aurangabad. Includes Bagar khada, Goda, Kala masala, and a recipe scroll on banana-leaf paper.",
    price: 2890,
    currency: "INR",
    emoji: "🧂",
    category: "Pantry",
    palette: ["#f59e0b", "#dc2626", "#451a03"],
    variants: [{ name: "Box", options: ["Petite (5 spices)", "Grand (9 spices)"] }],
  },
  {
    handle: "mushroom-grow-kit",
    title: "Grow-Your-Own Pink Oyster Kit",
    tagline: "Mist twice a day. Harvest in twelve.",
    description:
      "A pasteurized straw block colonized with rare pink oyster mycelium. Yields 600g across three flushes. Composts itself after.",
    price: 999,
    currency: "INR",
    emoji: "🍄",
    category: "Garden",
    palette: ["#fb7185", "#f43f5e", "#831843"],
    variants: [{ name: "Strain", options: ["Pink Oyster", "Golden Oyster", "Lion's Mane"] }],
  },
  {
    handle: "miniature-house",
    title: "Custom Miniature House Replica",
    tagline: "Your home, palm-sized, in resin.",
    description:
      "Send three photos. We sculpt your facade in tinted resin with embedded fiber-optic windows. Lights up via USB-C. 6–8 week craft window.",
    price: 8499,
    currency: "INR",
    emoji: "🏠",
    category: "Bespoke",
    palette: ["#fbbf24", "#f97316", "#1e3a8a"],
    variants: [{ name: "Scale", options: ["1:50", "1:25"] }],
  },
  {
    handle: "astrology-coasters",
    title: "Resin Astrology Coasters",
    tagline: "A constellation under every cup.",
    description:
      "Set of four pour-painted resin coasters embedded with real silver leaf, mapped to your sun-moon-rising. Cork-backed.",
    price: 1799,
    currency: "INR",
    emoji: "🔮",
    category: "Home",
    palette: ["#8b5cf6", "#ec4899", "#1e1b4b"],
    variants: [{ name: "Element", options: ["Fire", "Water", "Earth", "Air"] }],
  },
  {
    handle: "invisible-ink-kit",
    title: "Invisible Ink Study Kit",
    tagline: "Notes only you can see.",
    description:
      "UV-reactive ink pens, a flashlight key fob, and twenty cream-paper revision cards. Built for medical residents and conspiracy theorists alike.",
    price: 749,
    currency: "INR",
    emoji: "🎒",
    category: "Stationery",
    palette: ["#22c55e", "#0ea5e9", "#052e16"],
    variants: [{ name: "Ink", options: ["UV Green", "UV Blue", "UV Magenta"] }],
  },
  {
    handle: "diya-candle",
    title: "Scented Clay Diya Candle",
    tagline: "Sandalwood, smoke, slow burn.",
    description:
      "Hand-thrown terracotta diya filled with a 40-hour soy blend scented with Mysore sandalwood and a whisper of vetiver.",
    price: 649,
    currency: "INR",
    emoji: "🕯️",
    category: "Home",
    palette: ["#f97316", "#dc2626", "#7c2d12"],
    variants: [{ name: "Scent", options: ["Sandalwood", "Jasmine Smoke", "Cardamom Chai"] }],
  },
  {
    handle: "adaptogen-latte",
    title: "Adaptogen Latte Blend",
    tagline: "Cordyceps, cacao, courage.",
    description:
      "A daily blend of dual-extracted cordyceps, reishi, raw cacao, and palm jaggery. Just whisk into oat milk. 30 servings.",
    price: 1290,
    currency: "INR",
    emoji: "🥤",
    category: "Apothecary",
    palette: ["#a78bfa", "#7c3aed", "#3b0764"],
    variants: [{ name: "Blend", options: ["Focus", "Calm", "Glow"] }],
  },
  {
    handle: "adopt-a-cow",
    title: "Adopt-a-Cow Dairy Subscription",
    tagline: "Name her. Meet her. Drink her A2.",
    description:
      "Monthly raw A2 ghee, paneer, and curd from a single grass-fed Gir cow you sponsor. Quarterly video updates from the farm in Anand.",
    price: 2499,
    currency: "INR",
    emoji: "🐄",
    category: "Subscription",
    palette: ["#bef264", "#65a30d", "#1a2e05"],
    variants: [{ name: "Frequency", options: ["Monthly", "Quarterly", "Yearly"] }],
  },
  {
    handle: "handwritten-letter",
    title: "Handwritten Letter Delivery",
    tagline: "A real human, real ink, real envelope.",
    description:
      "You tell us what to say. A calligrapher in Pondicherry writes it on cotton-rag paper, seals it with wax, and posts it anywhere on Earth.",
    price: 599,
    currency: "INR",
    emoji: "📜",
    category: "Service",
    palette: ["#fde68a", "#d97706", "#78350f"],
    variants: [{ name: "Paper", options: ["Cream Cotton", "Indigo Khadi", "Tea-Stained"] }],
  },
];

export const getProduct = (handle: string) => products.find((p) => p.handle === handle);

export const formatPrice = (amount: number, currency = "INR") =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency, maximumFractionDigits: 0 }).format(amount);