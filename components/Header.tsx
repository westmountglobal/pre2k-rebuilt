"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE } from "@/lib/site";

const NAV = [
  { href: "/drops", label: "All Drops" },
  { href: "/europe", label: "Europe" },
  { href: "/asia", label: "Asia" },
  { href: "/north-america", label: "North America" },
  { href: "/wallpapers", label: "Wallpapers" },
  { href: "/market", label: "Market" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0c0e]/90 backdrop-blur-md">
      <div className="shell flex min-h-[72px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src="/brand/avatar.jpg"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-cover ring-1 ring-white/15"
          />
          <span>
            <span className="display block text-[1.05rem] leading-none text-white">
              Pre2K Rebuilt
            </span>
            <span className="mt-1 block text-[0.68rem] tracking-[0.18em] text-[#a8b0ba] uppercase">
              Classic silhouettes
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`display text-[0.78rem] ${active ? "text-white" : "text-[#a8b0ba] hover:text-white"}`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={SITE.facebook}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost !min-h-9 !px-3 !text-[0.7rem]"
          >
            Facebook
          </a>
        </nav>

        <button
          type="button"
          className="btn btn-ghost lg:hidden !min-h-10 !px-3"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <nav id="mobile-nav" className="border-t border-white/10 px-4 py-4 lg:hidden" aria-label="Mobile">
          <div className="shell grid gap-3">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="display text-sm text-[#ece8e1]"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a href={SITE.facebook} target="_blank" rel="noreferrer" className="display text-sm text-[#d4a359]">
              Facebook Page
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
