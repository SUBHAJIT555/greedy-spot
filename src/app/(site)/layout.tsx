import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { rootMetadata } from "@/config/seo";
import SiteLayoutClient from "./SiteLayoutClient";
import "../css/style.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = rootMetadata;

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
