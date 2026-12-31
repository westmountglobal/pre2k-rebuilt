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
      intro="Explore these upcoming North American drops: the Buick GNX, Dodge Viper GTS, and GMC Syclone."
      cars={getCarsByContinent("North America")}
    />
  );
}
