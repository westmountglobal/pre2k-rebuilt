import type { Metadata } from "next";
import { WallpaperGallery } from "@/components/WallpaperGallery";
import { resolveCarMedia } from "@/lib/angles";
import { getCarsWithWallpapers } from "@/lib/cars";

export const metadata: Metadata = {
  title: "Wallpapers",
  description: "Free Pre2K Rebuilt wallpaper packs in desktop, mobile, social, and share-card sizes.",
};

export default function WallpapersPage() {
  const cars = getCarsWithWallpapers();

  return (
    <main className="shell py-12">
      <p className="kicker">Free downloads</p>
      <h1 className="display mt-3 text-4xl text-white md:text-5xl">Wallpapers</h1>
      <div className="hairline mt-4" />
      <p className="mt-5 max-w-2xl text-base leading-7 text-[#c9c3b8]">
        Each concept is available as a multi-size pack: desktop 2560×1440, mobile 1080×1920,
        social 1080×1350, and a 1200×630 share card. Downloads are free and need no account.
      </p>
      <div className="mt-10 space-y-8">
        {cars.map((car) => (
          <WallpaperGallery
            key={car.slug}
            carName={car.shortName}
            specs={resolveCarMedia(car).specs}
          />
        ))}
      </div>
    </main>
  );
}
