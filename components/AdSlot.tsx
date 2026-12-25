"use client";

import { useEffect } from "react";

const CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

export function AdSlot({ slot }: { slot: string }) {
  useEffect(() => {
    if (!CLIENT) return;
    try {
      const ads = (window as Window & { adsbygoogle?: unknown[] }).adsbygoogle;
      if (ads) ads.push({});
    } catch {
      // Slot stays collapsed if the network script is unavailable.
    }
  }, []);

  if (!CLIENT) return null;

  return (
    <aside className="ad-slot my-8" aria-label="Advertisement">
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={CLIENT}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}

export function AdSenseScript() {
  if (!CLIENT) return null;
  return (
    <script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${CLIENT}`}
      crossOrigin="anonymous"
    />
  );
}
