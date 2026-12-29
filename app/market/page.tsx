import type { Metadata } from "next";
import { MarketTable } from "@/components/MarketTable";
import { getAllCars, getCarsFile } from "@/lib/cars";

export const metadata: Metadata = {
  title: "Market & Specs Spreadsheet",
  description:
    "Sortable Pre2K Rebuilt market and factory-spec table with verified December 2026 Driver, Good, and Concours USD ranges.",
};

export default function MarketPage() {
  const file = getCarsFile();

  return (
    <main className="shell py-12">
      <p className="kicker">Reference desk</p>
      <h1 className="display mt-3 text-4xl text-white md:text-5xl">Market & Specs</h1>
      <div className="hairline mt-4" />
      <p className="mt-4 text-sm tracking-[0.08em] text-[#d4a359]">
        Last Verified: December 2026 — Pre2K Rebuilt Market Desk
      </p>
      <p className="mt-5 max-w-3xl text-base leading-7 text-[#c9c3b8]">
        Factory specifications are listed for every car on the roster. Used-market columns show
        verified Driver, Good, and Concours USD ranges from realized sales and published guides.
      </p>
      <p className="mt-3 text-sm text-[#8b929c]">Data updated {file.updated}</p>
      <div className="mt-8">
        <MarketTable cars={getAllCars()} />
      </div>
    </main>
  );
}
