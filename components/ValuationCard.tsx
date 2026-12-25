import { formatUsd, formatUsdRange } from "@/lib/cars";
import type { CarRecord } from "@/lib/types";

export function ValuationCard({ car }: { car: CarRecord }) {
  const pending = car.market.valuationStatus !== "verified";
  const tiers = [
    ["Driver", car.market.driver],
    ["Good", car.market.good],
    ["Concours", car.market.concours],
  ] as const;

  return (
    <section className="panel p-6">
      <p className="kicker">Market valuation</p>
      <h2 className="display mt-2 text-2xl text-white">Used market range</h2>
      {pending ? (
        <p className="badge badge-pending mt-4">2026 Valuation Pending</p>
      ) : (
        <p className="mt-3 text-xs tracking-[0.14em] text-[#d4a359] uppercase">
          Last Verified: December 2026 — Pre2K Rebuilt Market Desk
        </p>
      )}
      <dl className="mt-5 grid gap-3">
        {tiers.map(([label, range]) => (
          <div key={label} className="border border-white/10 p-4">
            <dt className="text-xs tracking-[0.16em] text-[#a8b0ba] uppercase">{label}</dt>
            <dd className="mt-2 text-lg text-white">{formatUsdRange(range)}</dd>
            {range ? (
              <>
                <p className="mt-2 text-sm leading-6 text-[#c9c3b8]">{range.label}</p>
                <p className="mt-1 text-xs leading-5 text-[#8b929c]">{range.basis}</p>
              </>
            ) : null}
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm leading-6 text-[#a8b0ba]">
        {pending
          ? "Awaiting live market verification. Driver, good, and concours ranges will appear here once 2026 figures are confirmed."
          : car.market.marketNote}
      </p>
      {!pending && car.market.sources.length > 0 ? (
        <p className="mt-3 text-xs leading-5 text-[#8b929c]">
          Sources: {car.market.sources.join(", ")}
        </p>
      ) : null}
      {!pending && car.market.caveats.length > 0 ? (
        <ul className="mt-3 list-disc space-y-1 pl-4 text-xs leading-5 text-[#8b929c]">
          {car.market.caveats.map((caveat) => (
            <li key={caveat}>{caveat}</li>
          ))}
        </ul>
      ) : null}
      {!pending && car.market.comps.length > 0 ? (
        <div className="mt-4 space-y-2">
          <p className="text-xs tracking-[0.14em] text-[#a8b0ba] uppercase">Verified comps</p>
          <ul className="space-y-2 text-xs leading-5 text-[#a8b0ba]">
            {car.market.comps.map((comp) => (
              <li key={`${comp.venue}-${comp.price}-${comp.detail}`}>
                {formatUsd(comp.price)} {comp.currency} — {comp.venue}, {comp.date}: {comp.detail}
                {comp.url ? (
                  <>
                    {" "}
                    <a href={comp.url} className="text-[#d4a359] hover:underline" rel="noreferrer">
                      Source
                    </a>
                  </>
                ) : (
                  " Listing URL not confirmed."
                )}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
