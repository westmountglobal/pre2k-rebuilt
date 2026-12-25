import type { Metadata } from "next";
import { LegalArticle } from "@/components/LegalArticle";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI Concept & Valuation Disclaimer",
  description:
    "Concept visuals are AI-generated reimaginings. Market estimates are informational only.",
};

export default function DisclaimerPage() {
  return (
    <LegalArticle kicker="Legal" title="AI Concept & Valuation Disclaimer">
      <p>
        Every concept image on this site is an AI-generated reimagining of a production car.
        The pictures are studio interpretations. They are not photographs of a specific
        customer car, and they are not factory press images.
      </p>
      <p>
        Spec 01, Spec 02, and Spec 03 describe finish, wheels, and stance in those
        interpretations. They are not factory option codes.
      </p>
      <p>
        Pre2K Rebuilt is not affiliated with, endorsed by, or sponsored by any vehicle
        manufacturer. Names such as Mercedes-Benz, BMW, Nissan, and the chassis codes used
        on this site identify the original cars only.
      </p>
      <p>
        Market valuations are informational observations for editorial use. They are not
        appraisals, insurance values, or offers. December 2026 Driver, Good, and Concours
        ranges use realized USD sales and published guides. Asking prices, unsold high bids,
        and non-USD sales are excluded from those ranges.
      </p>
      <p>{SITE.disclosure}</p>
    </LegalArticle>
  );
}
