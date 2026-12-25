import { CarCard } from "@/components/CarCard";
import type { CarRecord } from "@/lib/types";

export function DropGrid({
  kicker,
  title,
  intro,
  cars,
}: {
  kicker: string;
  title: string;
  intro: string;
  cars: CarRecord[];
}) {
  return (
    <main className="shell py-12">
      <p className="kicker">{kicker}</p>
      <h1 className="display mt-3 text-4xl text-white md:text-5xl">{title}</h1>
      <div className="hairline mt-4" />
      <p className="mt-5 max-w-2xl text-base leading-7 text-[#c9c3b8]">{intro}</p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cars.map((car) => (
          <CarCard key={car.slug} car={car} />
        ))}
      </div>
    </main>
  );
}
