import Link from "next/link";
import { SITE } from "@/lib/site";

const LEGAL = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/disclaimer", label: "AI Concept & Valuation Disclaimer" },
];

export function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-[#090a0c]">
      <div className="shell grid gap-10 py-12 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="display text-xl text-white">Pre2K Rebuilt</p>
          <div className="hairline mt-3" />
          <p className="mt-4 max-w-xl text-sm leading-7 text-[#a8b0ba]">{SITE.bio}</p>
          <p className="mt-4 text-xs leading-6 text-[#8b929c]">{SITE.disclosure}</p>
        </div>
        <div className="grid gap-2 text-sm text-[#c9c3b8]">
          {LEGAL.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-white">
              {item.label}
            </Link>
          ))}
          <a href={SITE.facebook} target="_blank" rel="noreferrer" className="hover:text-white">
            Official Facebook Page
          </a>
          <p className="pt-3 text-xs text-[#8b929c]">pre2krebuilt.com</p>
        </div>
      </div>
    </footer>
  );
}
