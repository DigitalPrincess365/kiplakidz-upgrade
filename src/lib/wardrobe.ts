export type Category = "looks" | "layers" | "adornments" | "headwear" | "shoes";

export type WardrobeItem = {
  id: string;
  category: Category;
  name: string;
  note: string;
  swatch: string;
};

export type Outfit = Record<Category, string | null>;

export const CATEGORIES: { id: Category; label: string; hint: string }[] = [
  { id: "looks", label: "The Looks", hint: "A complete silhouette" },
  { id: "layers", label: "Layers", hint: "Worn over the look" },
  { id: "adornments", label: "Adornments", hint: "Gold and pearl" },
  { id: "headwear", label: "Head", hint: "Crown and brim" },
  { id: "shoes", label: "Shoes", hint: "The finishing step" },
];

export const WARDROBE: WardrobeItem[] = [
  {
    id: "petal-slip",
    category: "looks",
    name: "Petal Slip",
    note: "Bias-cut silk, the colour of a blush",
    swatch: "#f3c7c5",
  },
  {
    id: "obsidian-tailoring",
    category: "looks",
    name: "Obsidian Tailoring",
    note: "Sharp shoulder, softened by a wide leg",
    swatch: "#141414",
  },
  {
    id: "corset-pleats",
    category: "looks",
    name: "Corset & Pleats",
    note: "Structure above, movement below",
    swatch: "#e9bdbc",
  },
  {
    id: "knit-set",
    category: "looks",
    name: "Rose Knit Set",
    note: "Dusty rose, ribbed and easy",
    swatch: "#d9a5b3",
  },
  {
    id: "kimono",
    category: "layers",
    name: "Silk Kimono",
    note: "Sheer white, a black obi at the waist",
    swatch: "#f7f3f0",
  },
  {
    id: "cropped-blazer",
    category: "layers",
    name: "Cropped Blazer",
    note: "Midnight wool, cut to the waist",
    swatch: "#101010",
  },
  {
    id: "gold-hoops",
    category: "adornments",
    name: "Gold Hoops",
    note: "Thin, weightless, everyday",
    swatch: "#c6a15b",
  },
  {
    id: "pearl-strand",
    category: "adornments",
    name: "Pearl Strand",
    note: "Warm pearls, just below the collarbone",
    swatch: "#f6efe7",
  },
  {
    id: "wrist-cuff",
    category: "adornments",
    name: "Wrist Cuff",
    note: "A single band of brushed gold",
    swatch: "#c6a15b",
  },
  {
    id: "silk-wrap",
    category: "headwear",
    name: "Silk Wrap",
    note: "Petal pink, knotted at the ear",
    swatch: "#f3c7c5",
  },
  {
    id: "wide-brim",
    category: "headwear",
    name: "Wide Brim",
    note: "Obsidian felt with a rose band",
    swatch: "#111111",
  },
  {
    id: "strappy-heels",
    category: "shoes",
    name: "Strappy Heels",
    note: "Barely there, entirely necessary",
    swatch: "#1a1a1a",
  },
];

export const ITEMS_BY_CATEGORY = CATEGORIES.reduce(
  (acc, category) => {
    acc[category.id] = WARDROBE.filter((item) => item.category === category.id);
    return acc;
  },
  {} as Record<Category, WardrobeItem[]>,
);

export const DEFAULT_OUTFIT: Outfit = {
  looks: "petal-slip",
  layers: null,
  adornments: "gold-hoops",
  headwear: null,
  shoes: null,
};

export function itemName(id: string | null): string | null {
  if (!id) return null;
  return WARDROBE.find((item) => item.id === id)?.name ?? null;
}
