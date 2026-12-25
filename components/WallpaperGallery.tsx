"use client";

import { useEffect, useMemo, useState } from "react";
import { WALLPAPER_SIZE_META } from "@/lib/site";
import type { CarRecord, CarSpec, WallpaperSizeKey } from "@/lib/types";

const SIZE_ORDER: WallpaperSizeKey[] = [
  "desktop",
  "mobile",
  "socialSquareOr4x5",
  "ogThumb",
  "original",
];

export function WallpaperGallery({
  car,
  compact = false,
}: {
  car: CarRecord;
  compact?: boolean;
}) {
  const [activeSpecId, setActiveSpecId] = useState(car.specs[0]?.id ?? "");
  const [size, setSize] = useState<WallpaperSizeKey>("desktop");
  const [lightbox, setLightbox] = useState(false);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const spec = useMemo(
    () => car.specs.find((item) => item.id === activeSpecId) ?? car.specs[0],
    [activeSpecId, car.specs],
  );

  if (!spec) {
    return (
      <section className="panel p-6">
        <p className="kicker">Wallpaper pack</p>
        <h2 className="display mt-2 text-2xl text-white">Upcoming Drop</h2>
        <p className="mt-3 text-sm leading-6 text-[#a8b0ba]">
          Spec 01, Spec 02, and Spec 03 wallpapers are not published for this car yet.
        </p>
      </section>
    );
  }

  const availableSizes = SIZE_ORDER.filter((key) => Boolean(spec.sizes[key]));
  const activeSize = spec.sizes[size] ? size : "desktop";
  const preview = spec.sizes[activeSize];
  const filename = spec.downloads[activeSize];

  return (
    <section className="panel overflow-hidden">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 p-5">
        <div>
          <p className="kicker">Free wallpaper pack</p>
          <h2 className="display mt-2 text-2xl text-white">
            {compact ? "Download this drop" : `${car.shortName} wallpapers`}
          </h2>
        </div>
        <p className="text-xs tracking-[0.14em] text-[#a8b0ba] uppercase">No signup · Full file</p>
      </div>

      <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
        <button
          type="button"
          className="relative min-h-[320px] bg-[#0b0c0e]"
          onClick={() => setLightbox(true)}
          aria-label={`Preview ${spec.label} ${WALLPAPER_SIZE_META[activeSize].label}`}
        >
          <img src={preview} alt={`${car.shortName} ${spec.label}`} className="mx-auto max-h-[560px] w-full object-contain" />
        </button>

        <div className="space-y-5 p-5">
          <div className="flex flex-wrap gap-2">
            {car.specs.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`badge ${item.id === spec.id ? "badge-live" : ""}`}
                onClick={() => setActiveSpecId(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <SpecCopy spec={spec} />

          <div className="flex flex-wrap gap-2">
            {availableSizes.map((key) => (
              <button
                key={key}
                type="button"
                className={`badge ${activeSize === key ? "badge-live" : ""}`}
                onClick={() => setSize(key)}
              >
                {WALLPAPER_SIZE_META[key].label} · {WALLPAPER_SIZE_META[key].pixels}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <a className="btn btn-primary" href={preview} download={filename}>
              Free Download
            </a>
            <button type="button" className="btn btn-ghost" onClick={() => setLightbox(true)}>
              Full-screen preview
            </button>
          </div>
          <p className="text-xs leading-5 text-[#8b929c]">
            {WALLPAPER_SIZE_META[activeSize].label} file · {WALLPAPER_SIZE_META[activeSize].ratio} · {filename}
          </p>
        </div>
      </div>

      {lightbox ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Wallpaper preview"
          onClick={() => setLightbox(false)}
        >
          <button
            type="button"
            className="absolute top-4 right-4 btn btn-ghost"
            onClick={() => setLightbox(false)}
          >
            Close
          </button>
          <img
            src={preview}
            alt={`${car.shortName} ${spec.label} preview`}
            className="max-h-[88vh] max-w-[94vw] object-contain"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      ) : null}
    </section>
  );
}

function SpecCopy({ spec }: { spec: CarSpec }) {
  return (
    <div>
      <p className="display text-lg text-white">
        {spec.label} · {spec.name}
      </p>
      <p className="mt-2 text-sm leading-6 text-[#c9c3b8]">{spec.finish}</p>
      <p className="text-sm leading-6 text-[#a8b0ba]">{spec.wheels}</p>
      <p className="text-sm leading-6 text-[#a8b0ba]">{spec.details}</p>
    </div>
  );
}
