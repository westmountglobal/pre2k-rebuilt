export const SITE = {
  name: "Pre2K Rebuilt",
  domain: "pre2krebuilt.com",
  url: "https://pre2krebuilt.com",
  tagline: "Classic silhouettes. Modern coachbuilds.",
  bio: "Iconic 80s & 90s cars reimagined as modern photorealistic concepts. Dark palettes, bespoke specs, zero nostalgia filters. AI concept studio.",
  facebook: "https://www.facebook.com/profile.php?id=61597754713324",
  disclosure:
    "AI Concept Reinterpretation · © 2026 Pre2K Rebuilt. Independent concept art — not affiliated with any manufacturer.",
} as const;

export const CONTINENTS = ["Europe", "Asia", "North America"] as const;

export const WALLPAPER_SIZE_META = {
  desktop: {
    label: "Desktop",
    ratio: "16:9",
    pixels: "2560×1440",
  },
  mobile: {
    label: "Mobile",
    ratio: "9:16",
    pixels: "1080×1920",
  },
  socialSquareOr4x5: {
    label: "Social 4:5",
    ratio: "4:5",
    pixels: "1080×1350",
  },
  ogThumb: {
    label: "Share card",
    ratio: "1.91:1",
    pixels: "1200×630",
  },
  original: {
    label: "Studio original",
    ratio: "9:16",
    pixels: "720×1280",
  },
} as const;
