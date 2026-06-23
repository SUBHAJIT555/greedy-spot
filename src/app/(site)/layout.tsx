import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { siteConfig } from "@/config/site";
import SiteLayoutClient from "./SiteLayoutClient";
import "../css/style.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
});

const { brand } = siteConfig;

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: {
    default: `${brand.name} | Online Shopping for Electronics, Books, Stationery, and Garments`,
    template: `%s | ${brand.name}`,
  },
  description: `${brand.name} is India's trusted store for electronics, books, stationery, and garments. Enjoy honest prices, fast delivery, and support made for Indian shoppers.`,
  applicationName: brand.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: brand.url,
    siteName: brand.name,
    title: brand.name,
    description: `${brand.name} — honest prices on electronics, books, stationery, and garments across India.`,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={dmSans.variable} suppressHydrationWarning={true}>
      <body className={`${dmSans.className} font-sans`}>
        <SiteLayoutClient>{children}</SiteLayoutClient>
      </body>
    </html>
  );
}
