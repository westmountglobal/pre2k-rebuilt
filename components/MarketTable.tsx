"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { formatProduction, formatUsdRange } from "@/lib/cars";
import type { CarRecord, Continent } from "@/lib/types";

type SortKey =
  | "shortName"
  | "year"
  | "chassis"
  | "continent"
  | "engine"
  | "factoryHp"
  | "productionVolume"
  | "statusLabel";

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: "shortName", label: "Car" },
  { key: "year", label: "Year" },
  { key: "chassis", label: "Chassis" },
  { key: "continent", label: "Continent" },
  { key: "engine", label: "Engine" },
  { key: "factoryHp", label: "Factory HP" },
  { key: "productionVolume", label: "Production" },
  { key: "statusLabel", label: "Status" },
];

export function MarketTable({ cars }: { cars: CarRecord[] }) {
  const [query, setQuery] = useState("");
  const [continent, setContinent] = useState<"All" | Continent>("All");
  const [sortKey, setSortKey] = useState<SortKey>("year");
  const [direction, setDirection] = useState<"asc" | "desc">("asc");

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = cars.filter((car) => {
      const matchesContinent = continent === "All" || car.continent === continent;
      const haystack = `${car.year} ${car.make} ${car.model} ${car.chassis} ${car.engine} ${car.continent}`.toLowerCase();
      return matchesContinent && (!needle || haystack.includes(needle));
    });

    return filtered.sort((a, b) => {
      const left = a[sortKey] ?? "";
      const right = b[sortKey] ?? "";
      if (left < right) return direction === "asc" ? -1 : 1;
      if (left > right) return direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [cars, continent, direction, query, sortKey]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setDirection((value) => (value === "asc" ? "desc" : "asc"));
      return;
    }
    setSortKey(key);
    setDirection("asc");
  }

  function downloadCsv() {
    const header = [
      "Car",
      "Year",
      "Chassis",
      "Continent",
      "Engine",
      "Factory HP",
      "Production Volume",
      "Driver USD",
      "Driver Min USD",
      "Driver Max USD",
      "Good USD",
      "Good Min USD",
      "Good Max USD",
      "Concours USD",
      "Concours Min USD",
      "Concours Max USD",
      "Market Note",
      "Sources",
      "Caveats",
      "As Of",
      "Valuation Status",
      "Status",
    ];
    const lines = [
      header.join(","),
      ...rows.map((car) =>
        [
          csv(`${car.year} ${car.make} ${car.model}`),
          car.year,
          csv(car.chassis),
          csv(car.continent),
          csv(car.engine),
          csv(car.factoryHpDisplay),
          car.productionVolume ?? "",
          csv(formatUsdRange(car.market.driver)),
          car.market.driver?.min ?? "",
          car.market.driver?.max ?? "",
          csv(formatUsdRange(car.market.good)),
          car.market.good?.min ?? "",
          car.market.good?.max ?? "",
          csv(formatUsdRange(car.market.concours)),
          car.market.concours?.min ?? "",
          car.market.concours?.max ?? "",
          csv(car.market.marketNote ?? "Awaiting live market verification"),
          csv(car.market.sources.join("; ")),
          csv(car.market.caveats.join(" ")),
          csv(car.market.asOf ?? ""),
          csv(car.market.valuationStatus),
          csv(car.statusLabel),
        ].join(","),
      ),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "pre2k-rebuilt-market-specs.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-3 md:grid-cols-[1fr_220px_auto]">
        <input
          className="field"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search car, chassis, engine"
          aria-label="Search market table"
        />
        <select
          className="field"
          value={continent}
          onChange={(event) => setContinent(event.target.value as "All" | Continent)}
          aria-label="Filter by continent"
        >
          <option value="All">All continents</option>
          <option value="Europe">Europe</option>
          <option value="Asia">Asia</option>
          <option value="North America">North America</option>
        </select>
        <button type="button" className="btn btn-primary" onClick={downloadCsv}>
          Download CSV
        </button>
      </div>

      {rows.length === 0 ? (
        <div className="panel p-8">
          <p className="display text-xl text-white">No cars match this filter</p>
          <p className="mt-2 text-sm text-[#a8b0ba]">Clear the search or choose another continent.</p>
        </div>
      ) : (
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              {COLUMNS.map((column) => (
                <th key={column.key} onClick={() => toggleSort(column.key)}>
                  {column.label}
                  {sortKey === column.key ? (direction === "asc" ? " ↑" : " ↓") : ""}
                </th>
              ))}
              <th>Used Market Range</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((car) => (
              <tr key={car.slug}>
                <td>
                  <Link href={`/cars/${car.slug}`} className="text-white hover:underline">
                    {car.year} {car.make} {car.model}
                  </Link>
                </td>
                <td>{car.year}</td>
                <td>{car.chassis}</td>
                <td>{car.continent}</td>
                <td>{car.engine}</td>
                <td>{car.factoryHpDisplay}</td>
                <td>{formatProduction(car)}</td>
                <td>{car.statusLabel}</td>
                <td>
                  {car.market.valuationStatus === "verified" ? (
                    <span className="block min-w-[220px] text-xs leading-5">
                      <span className="block">Driver {formatUsdRange(car.market.driver)}</span>
                      <span className="block">Good {formatUsdRange(car.market.good)}</span>
                      <span className="block">Concours {formatUsdRange(car.market.concours)}</span>
                    </span>
                  ) : (
                    <span className="badge badge-pending">2026 Valuation Pending</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      )}
      <p className="text-sm text-[#a8b0ba]">{rows.length} cars shown</p>
    </div>
  );
}

function csv(value: string) {
  return `"${value.replaceAll('"', '""')}"`;
}
