export type ArtKind = "flowers" | "coffee" | "mirror" | "books" | "window" | "silk" | "stairs";

export type Aspect = "portrait" | "square" | "tall" | "landscape";

export type Post = {
  id: string;
  art?: ArtKind;
  image?: string;
  caption: string;
  location: string;
  date: string;
  aspect: Aspect;
  created?: number;
};

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function formatDate(iso: string): string {
  const parsed = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return iso;
  return `${parsed.getDate()} ${MONTHS[parsed.getMonth()]} ${parsed.getFullYear()}`;
}

export const SEED_POSTS: Post[] = [
  {
    id: "seed-1",
    art: "flowers",
    caption:
      "Bought ranunculus on a Tuesday for no reason at all. They lasted eleven days and I let every one of them go brown before I threw them out.",
    location: "Kitchen window",
    date: "2026-11-14",
    aspect: "portrait",
  },
  {
    id: "seed-2",
    art: "coffee",
    caption: "The seven o'clock hour belongs to no one but me and this cup.",
    location: "Corner café",
    date: "2026-10-30",
    aspect: "square",
  },
  {
    id: "seed-3",
    art: "mirror",
    caption:
      "Trying the season on early, in the mirror that makes everyone look like they are about to be photographed.",
    location: "The atelier",
    date: "2026-10-12",
    aspect: "tall",
  },
  {
    id: "seed-4",
    art: "books",
    caption:
      "Three books open at once, all of them half-read, all of them mine. A habit I refuse to correct.",
    location: "Bedside",
    date: "2026-09-21",
    aspect: "square",
  },
  {
    id: "seed-5",
    art: "window",
    caption:
      "Light moved across the floor all afternoon and I let it. Some days the only work is paying attention.",
    location: "Studio, west corner",
    date: "2026-09-02",
    aspect: "landscape",
  },
  {
    id: "seed-6",
    art: "silk",
    caption:
      "A bolt of silk the colour of a blush. Not sure what it wants to become yet, so for now it lives on the table.",
    location: "Fabric market",
    date: "2026-08-17",
    aspect: "portrait",
  },
  {
    id: "seed-7",
    art: "stairs",
    caption: "Took the long way home on purpose. It was worth the extra eight minutes.",
    location: "Rue des Petites",
    date: "2026-07-28",
    aspect: "square",
  },
  {
    id: "seed-8",
    art: "flowers",
    caption:
      "The same window, six weeks later, and the light has learned a completely different angle.",
    location: "Kitchen window",
    date: "2026-06-19",
    aspect: "landscape",
  },
];

const POSTS_KEY = "radiant:chronicle:v1";

export function loadLocalPosts(): Post[] {
  try {
    const raw = window.localStorage.getItem(POSTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Post[]) : [];
  } catch {
    return [];
  }
}

export function saveLocalPosts(posts: Post[]): boolean {
  try {
    window.localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
    return true;
  } catch {
    return false;
  }
}

export function sortByDate(posts: Post[]): Post[] {
  return [...posts].sort((a, b) => {
    const delta = new Date(b.date).getTime() - new Date(a.date).getTime();
    return delta !== 0 ? delta : (b.created ?? 0) - (a.created ?? 0);
  });
}

/** Downscale an uploaded photo so it fits comfortably in browser storage. */
export async function fileToDataUrl(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Please choose an image file.");
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("That file could not be read."));
    reader.readAsDataURL(file);
  });

  const image = await new Promise<HTMLImageElement>((resolve, reject) => {
    const element = new Image();
    element.onload = () => resolve(element);
    element.onerror = () => reject(new Error("That image could not be opened."));
    element.src = dataUrl;
  });

  const max = 1400;
  const scale = Math.min(1, max / Math.max(image.width, image.height));
  const width = Math.max(1, Math.round(image.width * scale));
  const height = Math.max(1, Math.round(image.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return dataUrl;
  context.drawImage(image, 0, 0, width, height);
  return canvas.toDataURL("image/jpeg", 0.82);
}
