import type { Metadata } from "next";
import { Manrope, Oswald } from "next/font/google";
import { AdSenseScript } from "@/components/AdSlot";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SITE } from "@/lib/site";
import "./globals.css";

const display = Oswald({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600"],
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Pre2K Rebuilt — Classic silhouettes. Modern coachbuilds.",
    template: "%s · Pre2K Rebuilt",
  },
  description: SITE.bio,
  applicationName: SITE.name,
  keywords: [
    "Pre2K Rebuilt",
    "190E Evo II",
    "BMW 850CSi",
    "Skyline GT-R",
    "classic car wallpapers",
    "pre-2000 cars",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta property="og:title" content="Pre2K Rebuilt" />
        <meta property="og:description" content={SITE.bio} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="/og.jpg" />
      </head>
      <body className={`${display.variable} ${body.variable} antialiased`}>
        <AdSenseScript />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
