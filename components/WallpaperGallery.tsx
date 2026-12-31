"use client";

import { useEffect, useMemo, useState } from "react";
import { WALLPAPER_SIZE_META } from "@/lib/site";
import type { ResolvedSpec } from "@/lib/angles";
import type { AngleKey, WallpaperSizeKey } from "@/lib/types";

const SIZE_ORDER: WallpaperSizeKey[] = [
  "desktop",
  "mobile",
  "socialSquareOr4x5",
  "ogThumb",
  "original",
];

export function WallpaperGallery({
  carName,
  specs,
  compact = false,
}: {
  carName: string;
  specs: ResolvedSpec[];
  compact?: boolean;
}) {
  const [activeSpecId, setActiveSpecId] = useState(specs[0]?.id ?? "");
  const [angle, setAngle] = useState<AngleKey>("front");
  const [size, setSize] = useState<WallpaperSizeKey>("desktop");
  const [lightbox, setLightbox] = useState(false);
  const [broken, setBroken] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const spec = useMemo(
    () => specs.find((item) => item.id === activeSpecId) ?? specs[0],
    [activeSpecId, specs],
  );

  if (!spec) {
    return (
      <section className="panel p-6">
        <p className="kicker">Wallpaper pack</p>
        <h2 className="display mt-2 text-2xl text-white">Upcoming Drop</h2>
        <p className="mt-3 text-sm leading-6 text-[#a8b0ba]">
          Concept wallpapers for this car are coming soon.
        </p>
      </section>
    );
  }

  // Angles that have at least one wallpaper file that has not failed to load.
  const angleOptions = spec.angles
    .map((a) => ({ ...a, sizes: a.sizes.filter((s) => !broken[s.src]) }))
    .filter((a) => a.sizes.length > 0);
  const activeAngle = angleOptions.find((a) => a.key === angle) ?? angleOptions[0];
  const availableSizes = activeAngle
    ? SIZE_ORDER.filter((key) => activeAngle.sizes.some((s) => s.key === key))
    : [];
  const activeSize: WallpaperSizeKey = availableSizes.includes(size)
    ? size
    : (availableSizes[0] ?? "desktop");
  const current = activeAngle?.sizes.find((s) => s.key === activeSize);
  const preview = current?.src;
  const filename = current?.filename;
  const angleLabel = activeAngle && angleOptions.length > 1 ? ` · ${activeAngle.label}` : "";

  return (
    <section className="panel overflow-hidden">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 p-5">
        <div>
          <p className="kicker">Free wallpaper pack</p>
          <h2 className="display mt-2 text-2xl text-white">
            {compact ? "Download this drop" : `${carName} wallpapers`}
          </h2>
        </div>
        <p className="text-xs tracking-[0.14em] text-[#a8b0ba] uppercase">No signup · Full file</p>
      </div>

      <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
        <button
          type="button"
          className="relative min-h-[320px] bg-[#0b0c0e]"
          onClick={() => preview && setLightbox(true)}
          aria-label={`Preview ${spec.label}${angleLabel} ${WALLPAPER_SIZE_META[activeSize].label}`}
        >
          {preview ? (
            <img
              key={preview}
              src={preview}
              alt={`${carName} ${spec.label}${angleLabel}`}
              className="mx-auto max-h-[560px] w-full object-contain"
              onError={() => setBroken((b) => ({ ...b, [preview]: true }))}
            />
          ) : null}
        </button>

        <div className="space-y-5 p-5">
          <div className="flex flex-wrap gap-2">
            {specs.map((item) => (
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

          <div>
            <p className="display text-lg text-white">
              {spec.label} · {spec.name}
            </p>
            <p className="mt-2 text-sm leading-6 text-[#c9c3b8]">{spec.finish}</p>
            <p className="text-sm leading-6 text-[#a8b0ba]">{spec.wheels}</p>
            <p className="text-sm leading-6 text-[#a8b0ba]">{spec.details}</p>
          </div>

          {angleOptions.length > 1 ? (
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Angle">
              <span className="mr-1 text-xs tracking-[0.14em] text-[#a8b0ba] uppercase">Angle</span>
              {angleOptions.map((a) => (
                <button
                  key={a.key}
                  type="button"
                  className={`badge ${activeAngle?.key === a.key ? "badge-live" : ""}`}
                  aria-pressed={activeAngle?.key === a.key}
                  onClick={() => setAngle(a.key)}
                >
                  {a.label}
                </button>
              ))}
            </div>
          ) : null}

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
            {preview ? (
              <a className="btn btn-primary" href={preview} download={filename}>
                Free Download
              </a>
            ) : null}
            {preview ? (
              <button type="button" className="btn btn-ghost" onClick={() => setLightbox(true)}>
                Full-screen preview
              </button>
            ) : null}
          </div>
          {filename ? (
            <p className="text-xs leading-5 text-[#8b929c]">
              {WALLPAPER_SIZE_META[activeSize].label} file · {WALLPAPER_SIZE_META[activeSize].ratio} · {filename}
            </p>
          ) : null}
        </div>
      </div>

      {lightbox && preview ? (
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
            alt={`${carName} ${spec.label}${angleLabel} preview`}
            className="max-h-[88vh] max-w-[94vw] object-contain"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      ) : null}
    </section>
  );
}
