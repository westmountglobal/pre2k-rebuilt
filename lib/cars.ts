import carsFile from "@/data/cars.json";
import type { CarRecord, CarsFile, Continent, DropStatus } from "@/lib/types";

const data = carsFile as CarsFile;

export function getCarsFile(): CarsFile {
  return data;
}

export function getAllCars(): CarRecord[] {
  return data.cars;
}

export function getCarBySlug(slug: string): CarRecord | undefined {
  return data.cars.find((car) => car.slug === slug);
}

export function getCarsByContinent(continent: Continent): CarRecord[] {
  return data.cars.filter((car) => car.continent === continent);
}

export function getFeaturedCars(): CarRecord[] {
  // The home page "Featured drops" grid shows featured cars only.
  // "preview" cars are published drops that appear in Drops and on their own pages.
  return data.cars.filter((car) => car.status === "featured");
}

export function getCarsWithWallpapers(): CarRecord[] {
  return data.cars.filter((car) => car.specs.length > 0);
}

export function continentPath(continent: Continent): string {
  if (continent === "Europe") return "/europe";
  if (continent === "Asia") return "/asia";
  return "/north-america";
}

export function statusTone(status: DropStatus): string {
  if (status === "featured") return "Featured Drop";
  if (status === "preview") return "Preview Drop";
  return "Upcoming Drop";
}

export function formatUsd(value: number | null): string {
  if (value == null) return "Valuation unavailable";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatUsdRange(range: { min: number; max: number } | null): string {
  if (range == null) return "Valuation unavailable";
  if (range.min === range.max) return formatUsd(range.min);
  return `${formatUsd(range.min)}–${formatUsd(range.max)}`;
}

export function formatProduction(car: CarRecord): string {
  if (car.productionVolume == null) return car.productionNote;
  return `${car.productionVolume.toLocaleString("en-US")} · ${car.productionNote}`;
}
