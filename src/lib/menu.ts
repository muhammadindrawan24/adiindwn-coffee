import type { ImageKey } from "./image-data";

export const menuCategories = [
  "Signature Espresso",
  "Manual Brew",
  "Cold Brew",
  "Artisan Pastry",
] as const;

export type MenuCategory = (typeof menuCategories)[number];

export type MenuItem = {
  id: string;
  name: string;
  category: MenuCategory;
  detail: string;
  notes: string;
  price: number;
  image: ImageKey;
  badge?: string;
};

export const menuItems: MenuItem[] = [
  {
    id: "koz-signature",
    name: "Köz Signature",
    category: "Signature Espresso",
    detail: "Doppio ristretto · House blend",
    notes: "Dark chocolate · Hazelnut · Brown sugar",
    price: 38000,
    image: "menu-espresso",
    badge: "House Signature",
  },
  {
    id: "velvet-latte",
    name: "Velvet Latte",
    category: "Signature Espresso",
    detail: "Double shot · Silk microfoam",
    notes: "Caramel · Sea salt · Cream",
    price: 45000,
    image: "menu-latte",
  },
  {
    id: "butterscotch-cortado",
    name: "Butterscotch Cortado",
    category: "Signature Espresso",
    detail: "Cortado · House butterscotch",
    notes: "Toffee · Orange zest · Silky finish",
    price: 42000,
    image: "menu-espresso",
  },
  {
    id: "v60-nusantara",
    name: "V60 Nusantara",
    category: "Manual Brew",
    detail: "Gayo, Aceh · 1.400 mdpl",
    notes: "Jasmine · Citrus · Wild honey",
    price: 48000,
    image: "menu-v60",
    badge: "Barista's Pick",
  },
  {
    id: "chemex-pagi",
    name: "Chemex Pagi",
    category: "Manual Brew",
    detail: "Seasonal single origin · 1:16",
    notes: "Red apple · Black tea · Cane sugar",
    price: 52000,
    image: "menu-chemex",
  },
  {
    id: "cold-brew-18h",
    name: "Cold Brew 18H",
    category: "Cold Brew",
    detail: "Steeped 18 hours · Served over ice",
    notes: "Cocoa nib · Molasses · Velvet",
    price: 42000,
    image: "menu-coldbrew",
    badge: "Slow Steep",
  },
  {
    id: "espresso-tonic",
    name: "Espresso Tonic",
    category: "Cold Brew",
    detail: "Single shot · Artisan tonic",
    notes: "Grapefruit · Tonic · Bright finish",
    price: 46000,
    image: "menu-tonic",
  },
  {
    id: "butter-croissant",
    name: "Butter Croissant",
    category: "Artisan Pastry",
    detail: "48-hour lamination · Isigny butter",
    notes: "Flaky · Buttery · Warm from the oven",
    price: 32000,
    image: "menu-croissant",
    badge: "Baked Daily",
  },
  {
    id: "pain-au-chocolat",
    name: "Pain au Chocolat",
    category: "Artisan Pastry",
    detail: "Valrhona 70% · Hand rolled",
    notes: "Dark chocolate · Crisp layers · Rich",
    price: 36000,
    image: "menu-pain",
  },
  {
    id: "almond-croissant",
    name: "Almond Croissant",
    category: "Artisan Pastry",
    detail: "Twice-baked · House frangipane",
    notes: "Almond · Butter · Soft crumb",
    price: 34000,
    image: "menu-cookie",
  },
];

export function formatRupiah(value: number) {
  return `Rp ${value.toLocaleString("id-ID")}`;
}
