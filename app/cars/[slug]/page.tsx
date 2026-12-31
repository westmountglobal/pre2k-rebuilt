import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { ValuationCard } from "@/components/ValuationCard";
import { SpecAlbum } from "@/components/SpecAlbum";
import { WallpaperGallery } from "@/components/WallpaperGallery";
import { resolveCarMedia } from "@/lib/angles";
import { getAllCars, getCarBySlug } from "@/lib/cars";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return getAllCars().map((car) => ({ slug: car.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const car = getCarBySlug(slug);
  if (!car) return { title: "Car not found" };
  const share = car.specs.find((spec) => spec.id === "spec-02") ?? car.specs[0];
  return {
    title: `${car.year} ${car.make} ${car.model}`,
    description: car.summary,
    openGraph: share
      ? {
          images: [
            {
              url: share.sizes.ogThumb,
              width: 1200,
              height: 630,
              alt: `${car.year} ${car.shortName} ${share.label}`,
            },
          ],
        }
      : undefined,
  };
}

export default async function CarPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const car = getCarBySlug(slug);
  if (!car) notFound();
  const media = resolveCarMedia(car);

  return (
    <main>
      <section className="border-b border-white/10 bg-[#101218]">
        <div className="shell grid gap-8 py-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div className="aspect-video overflow-hidden bg-[#0b0c0e]">
            {car.heroImage ? (
              <img
                src={car.heroImage}
                alt={`${car.year} ${car.make} ${car.model} concept`}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex min-h-[320px] flex-col justify-end p-8">
                <span className="badge badge-soon w-fit">Upcoming Drop</span>
                <p className="display mt-6 text-6xl text-white">{car.chassis}</p>
              </div>
            )}
          </div>
          <div>
            <div className="flex flex-wrap gap-2">
              <span className={`badge ${car.status === "upcoming" ? "badge-soon" : "badge-live"}`}>
                {car.statusLabel}
              </span>
              <span className="badge">{car.continent}</span>
              <span className="badge">{car.chassis}</span>
            </div>
            <h1 className="display mt-4 text-4xl leading-none text-white md:text-5xl">
              {car.year} {car.make} {car.model}
            </h1>
            <div className="hairline mt-4" />
            <p className="mt-5 max-w-xl text-base leading-7 text-[#c9c3b8]">{car.article.dek}</p>
            <p className="mt-4 text-sm text-[#a8b0ba]">
              {[car.engine, car.factoryHpDisplay, car.transmission].filter(Boolean).join(" · ")}
            </p>
          </div>
        </div>
      </section>

      <div className="shell space-y-10 py-12">
        <WallpaperGallery carName={car.shortName} specs={media.specs} compact />

        <AdSlot slot="car-article" />

        <article className="prose-editorial grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-8">
            <section>
              <p className="kicker">Historical context</p>
              <h2 className="display mt-2 text-3xl text-white">The factory car</h2>
              <div className="mt-4 space-y-4">
                {car.article.history.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section>
              <p className="kicker">Visual breakdown</p>
              <h2 className="display mt-2 text-3xl text-white">Spec 01 / 02 / 03</h2>
              <p className="mt-4">{car.article.visualBreakdownIntro}</p>
              {media.album.length > 0 ? (
                <SpecAlbum carName={car.shortName} specs={media.specs} photos={media.album} />
              ) : null}
              <div className="mt-5 grid gap-4">
                {car.specs.length === 0 ? (
                  null
                ) : (
                  car.specs
                    .filter(
                      (spec) =>
                        media.album.length === 0 ||
                        !media.specs
                          .find((m) => m.id === spec.id)
                          ?.angles.some((angle) => angle.album),
                    )
                    .map((spec) => (
                    <div key={spec.id} className="panel p-5">
                      <p className="display text-lg text-white">
                        {spec.label} · {spec.name}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-[#c9c3b8]">{spec.finish}</p>
                      <p className="text-sm leading-6 text-[#a8b0ba]">{spec.wheels}</p>
                      <p className="text-sm leading-6 text-[#a8b0ba]">{spec.details}</p>
                    </div>
                  ))
                )}
              </div>
            </section>

            {car.article.buyersGuide.length > 0 || car.article.inspection.length > 0 ? (
            <section>
              <p className="kicker">Buyer’s guide</p>
              <h2 className="display mt-2 text-3xl text-white">What to inspect</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-[#c9c3b8]">
                {car.article.buyersGuide.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-[#a8b0ba]">
                {car.article.inspection.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            ) : null}
          </div>

          <aside className="space-y-5">
            <section className="panel p-6">
              <p className="kicker">Factory technical specs</p>
              <dl className="mt-4 space-y-3">
                {car.article.factorySpecs.map((row) => (
                  <div key={row.label} className="border-b border-white/10 pb-3">
                    <dt className="text-xs tracking-[0.14em] text-[#a8b0ba] uppercase">{row.label}</dt>
                    <dd className="mt-1 text-white">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <ValuationCard car={car} />
            <p className="text-xs leading-5 text-[#8b929c]">{SITE.disclosure}</p>
            <Link href="/disclaimer" className="text-sm text-[#d4a359] hover:underline">
              Read the AI concept and valuation disclaimer
            </Link>
          </aside>
        </article>
      </div>
    </main>
  );
}
