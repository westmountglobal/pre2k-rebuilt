import type { Metadata } from "next";
import { LegalArticle } from "@/components/LegalArticle";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for the Pre2K Rebuilt website and wallpaper downloads.",
};

export default function TermsPage() {
  return (
    <LegalArticle kicker="Legal" title="Terms of Use">
      <p>Last updated: 25 December 2026.</p>
      <p>
        By using pre2krebuilt.com you agree to these terms. If you do not agree, do not use
        the site.
      </p>
      <h2 className="display pt-4 text-2xl text-white">Concept art and downloads</h2>
      <p>
        Wallpaper files are offered for personal use as desktop, mobile, and social images.
        You may download them free of charge. You may not sell the files, present them as
        official manufacturer photography, or use them to imply endorsement by Mercedes-Benz,
        BMW, Nissan, or any other marque.
      </p>
      <h2 className="display pt-4 text-2xl text-white">Editorial and market information</h2>
      <p>
        Factory specifications are published for reference. Market ranges are informational
        and are not appraisals, offers, or advice to buy or sell a car. The December 2026
        figures are editorial observations from realized sales and published guides.
      </p>
      <h2 className="display pt-4 text-2xl text-white">No affiliation</h2>
      <p>
        Pre2K Rebuilt is independent. Vehicle names and chassis codes are used only to
        identify the cars being reinterpreted.
      </p>
      <h2 className="display pt-4 text-2xl text-white">Availability</h2>
      <p>
        The site may change, and a drop may be revised or withdrawn. These terms are governed
        by the laws applicable to the site operator.
      </p>
    </LegalArticle>
  );
}
