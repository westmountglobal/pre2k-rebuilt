import type { Metadata } from "next";
import { LegalArticle } from "@/components/LegalArticle";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy, cookie, and advertising disclosure for Pre2K Rebuilt.",
};

export default function PrivacyPage() {
  return (
    <LegalArticle kicker="Legal" title="Privacy Policy">
      <p>Last updated: 25 December 2026.</p>
      <p>
        This policy describes how pre2krebuilt.com handles information when you browse the
        site, download wallpapers, or use the market table.
      </p>
      <h2 className="display pt-4 text-2xl text-white">Information we collect</h2>
      <p>
        Wallpaper downloads and CSV exports do not require an account. The site does not
        ask for a name, email address, or payment details. Standard server logs may record
        IP address, browser type, referring page, and the time of a request for security
        and reliability.
      </p>
      <h2 className="display pt-4 text-2xl text-white">Cookies and advertising</h2>
      <p>
        The site may use cookies or similar technologies that are necessary for basic
        operation. If Google AdSense is enabled, Google and its partners may use cookies
        to serve and measure ads, including ads based on prior visits to this or other
        websites. You can manage ad personalisation through Google’s Ads Settings and your
        browser controls.
      </p>
      <p>
        Advertising slots stay hidden until a publisher ID is configured. Until then, the
        site does not load the AdSense script.
      </p>
      <h2 className="display pt-4 text-2xl text-white">Third parties</h2>
      <p>
        Links to the official Facebook Page leave this site. Facebook’s own privacy policy
        applies once you open that page. We do not sell personal information.
      </p>
      <h2 className="display pt-4 text-2xl text-white">Contact</h2>
      <p>
        Privacy questions can be sent through the{" "}
        <a href={SITE.facebook} className="text-[#d4a359] underline" target="_blank" rel="noreferrer">
          official Facebook Page
        </a>
        .
      </p>
    </LegalArticle>
  );
}
