"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface LightboxItem {
  src: string;
  alt: string;
  caption: string;
}

export function Lightbox({
  items,
  index,
  onIndexChange,
  onClose,
  label = "Photo viewer",
}: {
  items: LightboxItem[];
  index: number;
  onIndexChange: (next: number) => void;
  onClose: () => void;
  label?: string;
}) {
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const count = items.length;

  const go = useCallback(
    (delta: number) => {
      if (count < 2) return;
      onIndexChange((index + delta + count) % count);
    },
    [count, index, onIndexChange],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [go, onClose]);

  // Preload neighbours so swiping feels instant.
  useEffect(() => {
    if (count < 2) return;
    for (const delta of [1, -1]) {
      const img = new window.Image();
      img.src = items[(index + delta + count) % count].src;
    }
  }, [count, index, items]);

  const item = items[index];
  if (!item) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onClick={onClose}
      onTouchStart={(event) => {
        const t = event.touches[0];
        touchStart.current = { x: t.clientX, y: t.clientY };
      }}
      onTouchEnd={(event) => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start) return;
        const t = event.changedTouches[0];
        const dx = t.clientX - start.x;
        const dy = t.clientY - start.y;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          go(dx < 0 ? 1 : -1);
        }
      }}
    >
      <button
        ref={closeRef}
        type="button"
        className="absolute top-4 right-4 btn btn-ghost z-10"
        onClick={onClose}
      >
        Close
      </button>

      {count > 1 ? (
        <button
          type="button"
          className="lightbox-nav left-2 md:left-6"
          aria-label="Previous photo"
          onClick={(event) => {
            event.stopPropagation();
            go(-1);
          }}
        >
          ‹
        </button>
      ) : null}

      <figure
        className="flex flex-col items-center gap-3"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={item.src}
          alt={item.alt}
          className="max-h-[80vh] max-w-[94vw] object-contain select-none"
          draggable={false}
        />
        <figcaption className="text-center text-xs tracking-[0.14em] text-[#a8b0ba] uppercase">
          {item.caption}
          {count > 1 ? (
            <span className="ml-3 text-[#6f7680]">
              {index + 1} / {count}
            </span>
          ) : null}
        </figcaption>
      </figure>

      {count > 1 ? (
        <button
          type="button"
          className="lightbox-nav right-2 md:right-6"
          aria-label="Next photo"
          onClick={(event) => {
            event.stopPropagation();
            go(1);
          }}
        >
          ›
        </button>
      ) : null}
    </div>
  );
}

export function useLightbox() {
  const [index, setIndex] = useState<number | null>(null);
  return {
    index,
    open: (i: number) => setIndex(i),
    close: () => setIndex(null),
    setIndex: (i: number) => setIndex(i),
  };
}
