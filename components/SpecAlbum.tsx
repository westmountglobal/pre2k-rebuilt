"use client";

import { useState } from "react";
import { Lightbox } from "@/components/Lightbox";
import type { AlbumPhoto, ResolvedSpec } from "@/lib/angles";

export function SpecAlbum({
  carName,
  specs,
  photos,
}: {
  carName: string;
  specs: ResolvedSpec[];
  photos: AlbumPhoto[];
}) {
  const [index, setIndex] = useState<number | null>(null);
  const [broken, setBroken] = useState<Record<string, boolean>>({});

  const visible = photos.filter((p) => !broken[p.album]);
  const indexOf = (album: string) => visible.findIndex((p) => p.album === album);

  const specsWithPhotos = specs
    .map((spec) => ({
      spec,
      angles: spec.angles.filter((a) => a.album && !broken[a.album]),
    }))
    .filter((s) => s.angles.length > 0);

  if (specsWithPhotos.length === 0) return null;

  return (
    <div className="mt-5 grid gap-4">
      {specsWithPhotos.map(({ spec, angles }) => (
        <div key={spec.id} className="panel p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="display text-lg text-white">
              {spec.label} · {spec.name}
            </p>
            <p className="text-xs tracking-[0.14em] text-[#a8b0ba] uppercase">
              {angles.map((a) => a.label).join(" · ")}
            </p>
          </div>

          <div className="album-strip mt-4">
            {angles.map((angle) => (
              <button
                key={angle.key}
                type="button"
                className="album-tile group"
                onClick={() => setIndex(indexOf(angle.album as string))}
                aria-label={`Enlarge ${carName} ${spec.label} ${angle.label} view`}
              >
                <span className="block aspect-[4/5] overflow-hidden bg-[#0b0c0e]">
                  <img
                    src={angle.thumb ?? (angle.album as string)}
                    alt={`${carName} ${spec.label} ${spec.name}, ${angle.label.toLowerCase()} view`}
                    width={720}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    onError={() => setBroken((b) => ({ ...b, [angle.album as string]: true }))}
                  />
                </span>
                <span className="mt-2 block text-xs tracking-[0.14em] text-[#a8b0ba] uppercase">
                  {angle.label}
                </span>
              </button>
            ))}
          </div>

          <p className="mt-4 text-sm leading-6 text-[#c9c3b8]">{spec.finish}</p>
          <p className="text-sm leading-6 text-[#a8b0ba]">{spec.wheels}</p>
          <p className="text-sm leading-6 text-[#a8b0ba]">{spec.details}</p>
        </div>
      ))}

      {index !== null && visible[index] ? (
        <Lightbox
          items={visible.map((p) => ({
            src: p.album,
            alt: `${carName} ${p.specLabel} ${p.specName}, ${p.angleLabel.toLowerCase()} view`,
            caption: `${p.specLabel} · ${p.specName} · ${p.angleLabel}`,
          }))}
          index={index}
          onIndexChange={setIndex}
          onClose={() => setIndex(null)}
          label={`${carName} photo album`}
        />
      ) : null}
    </div>
  );
}
