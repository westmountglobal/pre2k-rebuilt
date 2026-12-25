import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { CarCard } from "@/components/CarCard";
import { getAllCars, getFeaturedCars } from "@/lib/cars";
import { SITE } from "@/lib/site";

export default function HomePage() {
  const featured = getFeaturedCars();
  const cars = getAllCars();

  return (
    <main>
      <section className="border-b border-white/10">
        <img
          src="/brand/cover.jpg"
          alt="Pre2K Rebuilt cover: midnight emerald 190E Evolution II"
          className="h-auto w-full object-cover"
        />
        <div className="shell py-10">
          <p className="kicker">AI concept studio</p>
          <h1 className="display mt-3 max-w-3xl text-4xl leading-none text-white md:text-6xl">
            The pre-2000 roster
          </h1>
          <div className="hairline mt-4" />
          <p className="mt-4 max-w-xl text-sm tracking-[0.18em] text-[#a8b0ba] uppercase">
            {SITE.tagline}
          </p>
          <p className="mt-4 max-w-xl text-base leading-7 text-[#d7d1c7]">{SITE.bio}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/drops" className="btn btn-primary">
              View all drops
            </Link>
            <Link href="/wallpapers" className="btn btn-ghost">
              Free wallpapers
            </Link>
          </div>
        </div>
      </section>

      <section className="shell py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="kicker">Launch roster</p>
            <h2 className="display mt-2 text-3xl text-white">Featured drops</h2>
          </div>
          <Link href="/market" className="btn btn-ghost">
            Market & specs
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {featured.map((car) => (
            <CarCard key={car.slug} car={car} />
          ))}
        </div>
      </section>

      <AdSlot slot="home-mid" />

      <section className="shell grid gap-5 pb-6 md:grid-cols-3">
        {[
          {
            href: "/europe",
            title: "Europe",
            copy: "W201, E31, W124, Integrale, and the air-cooled 964 Turbo.",
            count: cars.filter((car) => car.continent === "Europe").length,
          },
          {
            href: "/asia",
            title: "Asia",
            copy: "BNR34 V-Spec featured drop, plus NSX, Supra, and FD RX-7 on the upcoming list.",
            count: cars.filter((car) => car.continent === "Asia").length,
          },
          {
            href: "/north-america",
            title: "North America",
            copy: "GNX, Viper GTS, and Syclone — badged until the studio packs land.",
            count: cars.filter((car) => car.continent === "North America").length,
          },
        ].map((item) => (
          <Link key={item.href} href={item.href} className="panel p-6 hover:border-[#d4a359]/40">
            <p className="kicker">{item.count} cars</p>
            <h2 className="display mt-3 text-3xl text-white">{item.title}</h2>
            <p className="mt-3 text-sm leading-6 text-[#a8b0ba]">{item.copy}</p>
          </Link>
        ))}
      </section>
    </main>
  );
}
