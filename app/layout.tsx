import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Swastik Fabrications | Structures for Grand Celebrations",
    template: "%s | Swastik Fabrications",
  },
  description:
    "Engineered structures for banquet halls, wedding venues, outdoor events, mezzanine expansions, stages, and mandaps.",
  keywords: [
    "German hanger manufacturer",
    "banquet hall fabrication",
    "pre engineered banquet hall",
    "wedding venue structure",
    "mezzanine floor manufacturer",
    "mandap fabrication",
  ],
  openGraph: {
    title: "Swastik Fabrications — Structures Built for Grand Celebrations",
    description:
      "Structural engineering and fabrication for banquet halls, wedding venues, and large-scale events.",
    type: "website",
    images: [{ url: "/4.jpeg", width: 1600, height: 1200, alt: "Completed banquet hall exterior" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} ${cormorant.variable} scroll-smooth antialiased`}>
      <body>{children}</body>
    </html>
  );
}
