export type Continent = "Europe" | "Asia" | "North America";
export type DropStatus = "featured" | "preview" | "upcoming";
export type ValuationStatus = "pending" | "verified";

export type WallpaperSizeKey =
  | "desktop"
  | "mobile"
  | "socialSquareOr4x5"
  | "ogThumb"
  | "original";

export interface WallpaperSizes {
  desktop: string;
  mobile: string;
  socialSquareOr4x5: string;
  ogThumb: string;
  original?: string;
}


export interface WallpaperDownloads {
  desktop: string;
  mobile: string;
  socialSquareOr4x5: string;
  ogThumb: string;
  original?: string;
}


export type AngleKey = "front" | "side" | "rear";

/**
 * One camera angle of a spec.
 * - album: full 1080x1350 album still shown in the lightbox
 * - thumb: optional smaller copy for the album grid (falls back to album)
 * - sizes / downloads: explicit wallpaper files for this angle (optional)
 * - wallpaperPrefix: file-name prefix inside the car's wallpaper folder, e.g.
 *   "spec01_side". Files are matched as
 *   <prefix>_<desktop_2560x1440|mobile_1080x1920|card_1080x1350|og_1200x630>.<ext>
 *   when present on disk (the folder's manifest.json may list them too).
 *   Front also matches <specNN>_<size>, the pilot naming.
 *   The front angle falls back to the spec's own sizes/downloads.
 */
export interface SpecAngle {
  album?: string;
  thumb?: string;
  wallpaperPrefix?: string;
  sizes?: Partial<WallpaperSizes>;
  downloads?: Partial<WallpaperDownloads>;
}


export interface CarSpec {
  id: string;
  label: string;
  name: string;
  finish: string;
  wheels: string;
  details: string;
  sizes: WallpaperSizes;
  downloads: WallpaperDownloads;
  angles?: Partial<Record<AngleKey, SpecAngle>>;
}


export interface UsdRange {
  min: number;
  max: number;
  label: string;
}


export interface MarketSourceLink {
  name: string;
  url: string | null;
}


export interface MarketComp {
  price: number;
  currency: string;
  venue: string;
  date: string;
  detail: string;
  url: string | null;
}


export interface MarketRecord {
  driver: UsdRange | null;
  good: UsdRange | null;
  concours: UsdRange | null;
  marketNote: string | null;
  sources: string[];
  sourceLinks: MarketSourceLink[];
  comps: MarketComp[];
  valuationStatus: ValuationStatus;
  asOf: string | null;
}


export interface FactorySpecRow {
  label: string;
  value: string;
}


export interface CarArticle {
  dek: string;
  history: string[];
  factorySpecs: FactorySpecRow[];
  visualBreakdownIntro: string;
  buyersGuide: string[];
  inspection: string[];
}


export interface CarRecord {
  slug: string;
  year: number;
  make: string;
  model: string;
  shortName: string;
  chassis: string;
  continent: Continent;
  status: DropStatus;
  statusLabel: string;
  engine: string;
  factoryHp: number;
  factoryHpUnit: "PS" | "hp";
  factoryHpDisplay: string;
  productionVolume: number | null;
  productionNote: string;
  drivetrain: string;
  transmission: string;
  summary: string;
  heroImage: string | null;
  cardImage: string | null;
  specs: CarSpec[];
  market: MarketRecord;
  article: CarArticle;
}


export interface CarsFile {
  schemaVersion: number;
  updated: string;
  valuationPolicy: string;
  lastVerified: string;
  cars: CarRecord[];
}

