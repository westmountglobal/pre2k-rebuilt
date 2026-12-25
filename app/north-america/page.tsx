import type { Metadata } from "next";
import { DropGrid } from "@/components/DropGrid";
import { getCarsByContinent } from "@/lib/cars";

export const metadata: Metadata = {
  title: "North America",
  description: "North American pre-2000 icons from Pre2K Rebuilt: Buick GNX, Dodge Viper GTS, and GMC Syclone.",
};

export default function NorthAmericaPage() {
  return (
    <DropGrid
      kicker="Continent"
      title="North America"
      intro="GNX, Viper GTS, and Syclone are on the roster as upcoming drops until concept wallpaper packs are published."
      cars={getCarsByContinent("North America")}
    />
  );
}
