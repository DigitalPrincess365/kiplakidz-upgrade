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
  { id: "adornments", label: "Adornments", hint: "Gold, pearl and a little bag" },
  { id: "headwear", label: "Head", hint: "Silk, lace and brim" },
  { id: "shoes", label: "Shoes", hint: "The finishing step" },
];

export const WARDROBE: WardrobeItem[] = [
  {
    id: "petal-slip",
    category: "looks",
    name: "Petal Slip",
    note: "Bias-cut satin, lace at a sweetheart neckline",
    swatch: "#f3c7c5",
  },
  {
    id: "noir-peplum",
    category: "looks",
    name: "Noir Peplum",
    note: "Black satin high neck, blush skirt",
    swatch: "#1a1a1a",
  },
  {
    id: "corset-pleats",
    category: "looks",
    name: "Corset & Pleats",
    note: "Rose satin corset, knife pleats below",
    swatch: "#e9bdbc",
  },
  {
    id: "lace-gown",
    category: "looks",
    name: "Lace Gown",
    note: "Blush lace over satin, all the way down",
    swatch: "#f7d4d8",
  },
  {
    id: "knit-set",
    category: "looks",
    name: "Rose Knit Set",
    note: "Dusty rose ribbing, softened with lace",
    swatch: "#d9a5b3",
  },
  {
    id: "obsidian-tailoring",
    category: "looks",
    name: "Obsidian Tailoring",
    note: "Sharp black suit, a lace camisole beneath",
    swatch: "#141414",
  },
  {
    id: "kimono",
    category: "layers",
    name: "Silk Kimono",
    note: "Ivory silk, scalloped lace edges, black obi",
    swatch: "#f7f3f0",
  },
  {
    id: "cropped-blazer",
    category: "layers",
    name: "Cropped Blazer",
    note: "Midnight satin lapels, cut to the waist",
    swatch: "#101010",
  },
  {
    id: "pearl-strand",
    category: "adornments",
    name: "Pearl Strand",
    note: "Warm pearls, just below the collarbone",
    swatch: "#f6efe7",
  },
  {
    id: "pearl-drops",
    category: "adornments",
    name: "Pearl Drops",
    note: "A single pearl at each ear",
    swatch: "#fbf3ec",
  },
  {
    id: "gold-hoops",
    category: "adornments",
    name: "Gold Hoops",
    note: "Thin, weightless, everyday",
    swatch: "#c6a15b",
  },
  {
    id: "wrist-cuff",
    category: "adornments",
    name: "Wrist Cuff",
    note: "A single band of brushed gold",
    swatch: "#c6a15b",
  },
  {
    id: "petal-purse",
    category: "adornments",
    name: "Petal Purse",
    note: "Blush satin, a small gold clasp",
    swatch: "#f7c6d2",
  },
  {
    id: "silk-wrap",
    category: "headwear",
    name: "Silk Wrap",
    note: "Petal pink, knotted at the ear",
    swatch: "#f3c7c5",
  },
  {
    id: "lace-veil",
    category: "headwear",
    name: "Lace Veil",
    note: "A mantilla of fine white lace",
    swatch: "#fdf6f2",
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
  {
    id: "satin-slippers",
    category: "shoes",
    name: "Satin Slippers",
    note: "Blush satin, pointed toe, tiny bow",
    swatch: "#f3c7c5",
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
  adornments: "pearl-strand",
  headwear: null,
  shoes: "satin-slippers",
};

export function itemName(id: string | null): string | null {
  if (!id) return null;
  return WARDROBE.find((item) => item.id === id)?.name ?? null;
}
