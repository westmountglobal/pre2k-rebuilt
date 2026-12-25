import Link from "next/link";
import type { CarRecord } from "@/lib/types";

export function CarCard({ car }: { car: CarRecord }) {
  return (
    <Link href={`/cars/${car.slug}`} className="panel group block overflow-hidden">
      <div className="relative aspect-[4/5] bg-[#101218]">
        {car.cardImage ? (
          <img
            src={car.cardImage}
            alt={`${car.year} ${car.make} ${car.model} concept`}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full flex-col justify-between p-5">
            <span className="badge badge-soon w-fit">Upcoming Drop</span>
            <div>
              <p className="display text-4xl text-white/90">{car.chassis}</p>
              <p className="mt-2 text-sm text-[#a8b0ba]">Studio specs unpublished</p>
            </div>
          </div>
        )}
      </div>
      <div className="space-y-3 p-5">
        <div className="flex flex-wrap gap-2">
          <span className={`badge ${car.status === "upcoming" ? "badge-soon" : "badge-live"}`}>
            {car.statusLabel}
          </span>
          <span className="badge">{car.continent}</span>
        </div>
        <h3 className="display text-xl leading-tight text-white">
          {car.year} {car.shortName}
        </h3>
        <p className="text-sm leading-6 text-[#a8b0ba]">
          {car.chassis} · {car.engine}
        </p>
      </div>
    </Link>
  );
}
