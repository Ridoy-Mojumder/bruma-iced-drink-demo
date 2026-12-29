export interface Drink {
  id: string;
  name: string;
  secondLine: string;
  marquee: string;
  description: string;
  heroImage: string;
  thumbImage: string;
  ingredientImages: string[];
  imageAlt: string;
  // Hero background tint derived from the drink colour in the glass
  // (sampled from the hero photo, darkened to keep cream text readable).
  colors: { bg: string; disc: string; marquee: string; accent: string };
  // Horizontal shift (% of image width) so the glass BODY centres on the
  // disc — lemon slice/straw make some PNGs asymmetric around the body.
  glassOffsetX: number;
}

const pieces = (slug: string, count: number): string[] =>
  Array.from({ length: count }, (_, i) => `/images/v2/ing-${slug}-${i + 1}.png`);

export const drinks: Drink[] = [
  {
    id: "iced-latte",
    name: "Iced Latte",
    secondLine: "& Toasted Hazelnut",
    marquee: "Iced Latte",
    description:
      "A double shot pulled over cold milk and clear ice. Toasted hazelnut first, soft caramel at the finish — poured slow, served colder.",
    heroImage: "/images/v2/hero-latte.png",
    thumbImage: "/images/v2/thumb-latte.jpg",
    ingredientImages: pieces("latte", 5),
    imageAlt: "Tall glass of iced latte with layered milk and espresso on a dark background",
    colors: { bg: "#382416", disc: "#4a301c", marquee: "#46301d", accent: "#d9a05b" },
    glassOffsetX: -0.23,
  },
  {
    id: "iced-chocolate",
    name: "Iced Chocolate",
    secondLine: "& Cacao & Cream",
    marquee: "Iced Chocolate",
    description:
      "Seventy-percent cacao whisked into cold milk under a whipped cloud. Deep, bitter-sweet, and never sugary.",
    heroImage: "/images/v2/hero-chocolate.png",
    thumbImage: "/images/v2/thumb-chocolate.jpg",
    ingredientImages: pieces("chocolate", 5),
    imageAlt: "Tall glass of iced chocolate with whipped cream on a dark background",
    colors: { bg: "#221109", disc: "#301a10", marquee: "#2f1a10", accent: "#c47a52" },
    glassOffsetX: 1.6,
  },
  {
    id: "iced-matcha",
    name: "Iced Matcha",
    secondLine: "& Stone-Ground",
    marquee: "Iced Matcha",
    description:
      "Ceremonial matcha whisked to order and floated over cold milk. Bright, grassy and calm — watch the green settle in.",
    heroImage: "/images/v2/hero-matcha.png",
    thumbImage: "/images/v2/thumb-matcha.jpg",
    ingredientImages: pieces("matcha", 3),
    imageAlt: "Tall glass of iced matcha layered over milk on a dark background",
    colors: { bg: "#1e2b11", disc: "#2b3d1a", marquee: "#2a3a19", accent: "#a8c65e" },
    glassOffsetX: 0.53,
  },
  {
    id: "iced-lemon-tea",
    name: "Iced Lemon Tea",
    secondLine: "& Amalfi Lemon",
    marquee: "Iced Lemon Tea",
    description:
      "Slow-brewed black tea with hand-pressed lemon over big, clear ice. Sharp, amber, and properly cold.",
    heroImage: "/images/v2/hero-lemon.png",
    thumbImage: "/images/v2/thumb-lemon.jpg",
    ingredientImages: pieces("lemon", 3),
    imageAlt: "Tall glass of amber iced lemon tea with a lemon slice on a dark background",
    colors: { bg: "#3b2708", disc: "#4f360d", marquee: "#4a340d", accent: "#e8b13f" },
    glassOffsetX: 10.87,
  },
];

export interface MenuPanel {
  title: string;
  image: string;
  imageAlt: string;
  items: { name: string; detail: string; price: number }[];
}

export const menuPanels: MenuPanel[] = [
  {
    title: "Coffee",
    image: "/images/v2/menu-coffee.jpg",
    imageAlt: "Espresso being poured into cold milk and ice in a dark cafe",
    items: [
      { name: "Iced Latte", detail: "Double espresso, cold milk, clear ice", price: 5.5 },
      { name: "Iced Americano", detail: "Double espresso, cold water, big ice", price: 4.5 },
      { name: "Cold Brew Tonic", detail: "18-hour cold brew, tonic, orange peel", price: 6.0 },
    ],
  },
  {
    title: "Chocolate",
    image: "/images/v2/menu-chocolate.jpg",
    imageAlt: "Iced chocolate glass beside dark chocolate pieces and cocoa",
    items: [
      { name: "Iced Chocolate", detail: "70% cacao, whipped top", price: 6.0 },
      { name: "Cacao Espresso", detail: "Espresso, cacao, cold milk", price: 6.5 },
      { name: "White Cacao Mint", detail: "White cacao, fresh mint, milk", price: 6.0 },
    ],
  },
  {
    title: "Matcha",
    image: "/images/v2/menu-matcha.jpg",
    imageAlt: "Bamboo whisk in a bowl of vivid green matcha beside an iced matcha latte",
    items: [
      { name: "Iced Matcha", detail: "Ceremonial matcha, cold milk", price: 6.5 },
      { name: "Matcha Tonic", detail: "Matcha, tonic, lime leaf", price: 6.0 },
      { name: "Matcha Cloud", detail: "Matcha, whipped milk cloud", price: 7.0 },
    ],
  },
  {
    title: "Tea",
    image: "/images/v2/menu-tea.jpg",
    imageAlt: "Amber iced lemon tea being poured with lemon slices and mint",
    items: [
      { name: "Iced Lemon Tea", detail: "Black tea, hand-pressed lemon", price: 4.5 },
      { name: "Jasmine Cold Tea", detail: "Jasmine green tea, honey, ice", price: 4.5 },
      { name: "Peach Black Tea", detail: "Black tea, peach, mint", price: 5.0 },
    ],
  },
];

export type ProductCategory = "drinks" | "pantry";

export interface Product {
  id: string;
  name: string;
  detail: string;
  price: number;
  category: ProductCategory;
  badge: string;
  image: string;
  imageAlt: string;
}

export const products: Product[] = [
  { id: "latte-bottle", name: "Iced Latte Bottle", detail: "Layered and ready, 500ml", price: 6, category: "drinks", badge: "Bottled", image: "/images/v2/shop-latte-bottle.jpg", imageAlt: "Glass bottle of layered iced latte on a dark background" },
  { id: "chocolate-bottle", name: "Iced Chocolate Bottle", detail: "70% cacao, 500ml", price: 6.5, category: "drinks", badge: "Bottled", image: "/images/v2/shop-chocolate-bottle.jpg", imageAlt: "Glass bottle of iced chocolate on a dark background" },
  { id: "matcha-bottle", name: "Matcha Milk Bottle", detail: "Whisked this morning, 350ml", price: 7, category: "drinks", badge: "Bottled", image: "/images/v2/shop-matcha-bottle.jpg", imageAlt: "Glass bottle of green matcha milk on a dark background" },
  { id: "lemon-tea-bottle", name: "Lemon Tea Bottle", detail: "Brewed today, 500ml", price: 5, category: "drinks", badge: "Bottled", image: "/images/v2/shop-lemon-bottle.jpg", imageAlt: "Glass bottle of amber lemon iced tea on a dark background" },
  { id: "beans-house", name: "House Espresso Beans", detail: "The roast behind our latte, 250g", price: 14, category: "pantry", badge: "Pantry", image: "/images/v2/shop-beans.jpg", imageAlt: "Matte black coffee bag with roasted beans on a dark background" },
  { id: "matcha-tin", name: "Ceremonial Matcha Tin", detail: "Stone-ground, 80g", price: 22, category: "pantry", badge: "Pantry", image: "/images/v2/shop-matcha-tin.jpg", imageAlt: "Dark green matcha tin with matcha powder on a dark background" },
  { id: "lemon-syrup", name: "Amalfi Lemon Syrup", detail: "For tea and soda, 250ml", price: 9, category: "pantry", badge: "Pantry", image: "/images/v2/shop-lemon-syrup.jpg", imageAlt: "Bottle of golden lemon syrup with lemons on a dark background" },
];

export const formatPrice = (value: number): string => `$${value.toFixed(2)}`;
