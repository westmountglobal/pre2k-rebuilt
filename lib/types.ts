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

export interface CarSpec {
  id: string;
  label: string;
  name: string;
  finish: string;
  wheels: string;
  details: string;
  sizes: WallpaperSizes;
  downloads: WallpaperDownloads;
}

export interface UsdRange {
  min: number;
  max: number;
  label: string;
  basis: string;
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
  caveats: string[];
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
  methodology: string;
  valuationDisclaimer: string;
  shortlistAlignment: string[];
  crossCuttingCaveats: string[];
  cars: CarRecord[];
}
