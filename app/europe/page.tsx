import type { Metadata } from "next";
import { DropGrid } from "@/components/DropGrid";
import { getCarsByContinent } from "@/lib/cars";

export const metadata: Metadata = {
  title: "Europe",
  description: "European pre-2000 icons from Pre2K Rebuilt, led by the 190E Evo II and BMW 850CSi.",
};

export default function EuropePage() {
  return (
    <DropGrid
      kicker="Continent"
      title="Europe"
      intro="German homologation and grand-touring metal, with Lancia and Porsche waiting in the next studio batch."
      cars={getCarsByContinent("Europe")}
    />
  );
}
