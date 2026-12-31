import type { Metadata } from "next";
import { DropGrid } from "@/components/DropGrid";
import { getAllCars } from "@/lib/cars";

export const metadata: Metadata = {
  title: "All Drops",
  description: "Every Pre2K Rebuilt car across Europe, Asia, and North America.",
};

export default function DropsPage() {
  return (
    <DropGrid
      kicker="Roster"
      title="All Drops"
      intro="Explore featured studio cars and upcoming icons, with factory specifications and buyer’s guides for each car."
      cars={getAllCars()}
    />
  );
}
