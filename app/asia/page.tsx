import type { Metadata } from "next";
import { DropGrid } from "@/components/DropGrid";
import { getCarsByContinent } from "@/lib/cars";

export const metadata: Metadata = {
  title: "Asia",
  description: "Asian pre-2000 icons from Pre2K Rebuilt, opening with the 1999 Skyline GT-R V-Spec featured drop.",
};

export default function AsiaPage() {
  return (
    <DropGrid
      kicker="Continent"
      title="Asia"
      intro="The BNR34 V-Spec is a featured drop with three studio specs. NSX, Supra Turbo, and FD RX-7 remain upcoming drops."
      cars={getCarsByContinent("Asia")}
    />
  );
}
