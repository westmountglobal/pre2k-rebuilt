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
      intro="Featured studio cars sit beside upcoming icons. Upcoming drops keep factory specs and buyer notes on the page while concept wallpapers are still unpublished."
      cars={getAllCars()}
    />
  );
}
