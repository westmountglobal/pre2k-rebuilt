import type { Metadata } from "next";
import { LegalArticle } from "@/components/LegalArticle";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Pre2K Rebuilt through the official Facebook Page.",
};

export default function ContactPage() {
  return (
    <LegalArticle kicker="Studio" title="Contact">
      <p>
        The official contact channel for Pre2K Rebuilt is the Facebook Page. Use it for
        drop questions, wallpaper requests, corrections to factory data, and advertising
        or partnership notes.
      </p>
      <p>
        <a className="btn btn-primary" href={SITE.facebook} target="_blank" rel="noreferrer">
          Open the Facebook Page
        </a>
      </p>
      <p>
        Site: pre2krebuilt.com
        <br />
        Page: {SITE.facebook}
      </p>
      <p>
        Please include the chassis code and model year when you write about a specific car.
        Valuation corrections should name the source you want reviewed.
      </p>
    </LegalArticle>
  );
}
