import type { Metadata } from "next";
import { LegalArticle } from "@/components/LegalArticle";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "About Pre2K Rebuilt, an independent AI concept studio for pre-2000 cars.",
};

export default function AboutPage() {
  return (
    <LegalArticle kicker="Studio" title="About">
      <p>
        Pre2K Rebuilt is an independent concept studio for cars built before the year 2000.
        The work keeps the factory silhouette and rebuilds finish, wheel design, and stance
        as modern photorealistic studies.
      </p>
      <p>{SITE.bio}</p>
      <p>
        The live Facebook Page is the public channel for new drops:{" "}
        <a href={SITE.facebook} className="text-[#d4a359] underline" target="_blank" rel="noreferrer">
          Pre2K Rebuilt on Facebook
        </a>
        .
      </p>
      <p>
        This website publishes the same roster as editorial pages, free multi-size wallpaper
        packs, and a market-and-specs table. Concept images are AI-generated reimaginings.
        They are not photographs of customer cars and they are not official manufacturer material.
      </p>
      <p>{SITE.disclosure}</p>
    </LegalArticle>
  );
}
