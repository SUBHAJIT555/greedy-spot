"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Cart", href: "/cart" },
  { label: "FAQ", href: "/faqs" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
  { label: "Refund Policy", href: "/refund-policy" },
];

function FooterLink({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`block border-2 px-2.5 py-1.5 text-sm font-semibold transition-all duration-150 hover:translate-x-0.5 hover:shadow-brutal-sm ${
        active
          ? "border-ink bg-green-600 text-white shadow-brutal-sm"
          : "border-transparent text-dark-3 hover:border-ink hover:bg-cream hover:text-ink"
      }`}
    >
      {label}
    </Link>
  );
}

const Footer = () => {
  const pathname = usePathname();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t-2 border-ink bg-cream">
      {/* Top accent bar */}
      <div className="border-b-2 border-ink bg-green-600 py-2.5 text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-sunny-yellow sm:text-2xs">
          {siteConfig.brand.name} — Shop smart. Live better.
        </p>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="border-2 border-ink bg-white shadow-brutal">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div className="border-b-2 border-ink p-6 sm:col-span-2 sm:border-r-2 lg:col-span-1 lg:border-b-0">
              <Link
                href="/"
                className="inline-block border-2 border-ink bg-cream px-3 py-2 shadow-brutal-sm transition-all hover:bg-sunny-yellow"
              >
                <Image
                  src="/images/logo/logo.svg"
                  alt={siteConfig.brand.name}
                  width={180}
                  height={30}
                  className="h-7 w-auto"
                />
              </Link>
              <p className="mt-4 text-sm font-medium leading-relaxed text-dark-3">
                India&apos;s trusted store for electronics, books, stationery,
                and fashion — honest prices, fast delivery.
              </p>
              <Link
                href="/shop"
                className="mt-5 inline-flex items-center gap-2 border-2 border-ink bg-ink px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-sunny-yellow shadow-brutal-sm transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none sm:text-sm"
              >
                Shop now
                <span aria-hidden>→</span>
              </Link>
            </div>

            {/* Quick links */}
            <div className="border-b-2 border-ink p-6 sm:border-r-2 lg:border-b-0">
              <h2 className="mb-4 border-b-2 border-ink pb-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-ink sm:text-2xs">
                Quick links
              </h2>
              <ul className="flex flex-col gap-1">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <FooterLink
                      href={link.href}
                      label={link.label}
                      active={
                        pathname === link.href ||
                        (link.href !== "/" && pathname.startsWith(link.href))
                      }
                    />
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div className="border-b-2 border-ink p-6 sm:border-b-0 lg:border-r-2">
              <h2 className="mb-4 border-b-2 border-ink pb-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-ink sm:text-2xs">
                Legal
              </h2>
              <ul className="flex flex-col gap-1">
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <FooterLink
                      href={link.href}
                      label={link.label}
                      active={pathname === link.href}
                    />
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="p-6 sm:col-span-2 lg:col-span-1">
              <h2 className="mb-4 border-b-2 border-ink pb-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-ink sm:text-2xs">
                Contact
              </h2>
              <div className="space-y-3">
                <div className="border-2 border-ink bg-cream p-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-dark-4">
                    Address
                  </p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-ink">
                    {siteConfig.brand.address.street}
                    <br />
                    {siteConfig.brand.address.city}, {siteConfig.brand.address.state}{" "}
                    {siteConfig.brand.address.zip}
                  </p>
                </div>

                <div className="flex gap-3 border-2 border-ink bg-mint-pop/40 p-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-ink bg-sunny-yellow text-ink">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M4.7177 3.0919C5.94388 1.80096 7.9721 2.04283 8.98569 3.47641L10.2467 5.25989C11.0574 6.40656 10.9889 8.00073 10.0214 9.0194L9.7765 9.27719C9.77582 9.27897 9.7751 9.2809 9.77436 9.28299C9.76142 9.31935 9.7287 9.43513 9.7609 9.65489C9.82765 10.1104 10.1793 11.0361 11.607 12.5392C13.0391 14.0469 13.9078 14.4023 14.3103 14.4677C14.484 14.4959 14.5748 14.4714 14.6038 14.4612L15.0124 14.031C15.8862 13.111 17.2485 12.9298 18.347 13.5621L20.2575 14.6617C21.8904 15.6016 22.2705 17.9008 20.9655 19.2747L19.545 20.7703C19.1016 21.2371 18.497 21.6355 17.75 21.7092C15.9261 21.8893 11.701 21.6548 7.27161 16.9915C3.13844 12.64 2.35326 8.85513 2.25401 7.00591L2.92011 6.97016L2.25401 7.00591C2.20497 6.09224 2.61224 5.30855 3.1481 4.7444L4.7177 3.0919Z"
                      />
                    </svg>
                  </span>
                  <div>
                    <a
                      href={`tel:${siteConfig.brand.phone.replace(/\s/g, "")}`}
                      className="text-sm font-extrabold text-ink hover:text-green-600"
                    >
                      {siteConfig.brand.phone}
                    </a>
                    <p className="mt-0.5 text-xs font-medium text-dark-4">
                      {siteConfig.brand.businessHours}
                    </p>
                  </div>
                </div>

                <a
                  href={`mailto:${siteConfig.brand.email.general}`}
                  className="block border-2 border-ink bg-white px-3 py-2.5 text-sm font-bold text-green-600 transition-colors hover:bg-cream"
                >
                  {siteConfig.brand.email.general}
                </a>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col gap-4 border-t-2 border-ink bg-ink px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-sm font-medium text-white/80">
              &copy; {year}{" "}
              <span className="font-extrabold text-sunny-yellow">
                {siteConfig.brand.name}
              </span>
              {" · "}
              <a
                href={siteConfig.brand.url}
                className="font-semibold text-white/80 hover:text-sunny-yellow"
              >
                {siteConfig.brand.domain}
              </a>
              . All rights reserved.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/60">
                We accept
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { src: "/images/payment/payment-01.svg", alt: "Visa", w: 50, h: 18 },
                  { src: "/images/payment/payment-02.svg", alt: "PayPal", w: 16, h: 18 },
                  { src: "/images/payment/payment-03.svg", alt: "Mastercard", w: 28, h: 20 },
                  { src: "/images/payment/payment-04.svg", alt: "Apple Pay", w: 44, h: 18 },
                  { src: "/images/payment/payment-05.svg", alt: "Google Pay", w: 46, h: 18 },
                ].map((pay) => (
                  <span
                    key={pay.alt}
                    className="flex items-center justify-center border border-white/20 bg-white px-2 py-1"
                  >
                    <Image
                      src={pay.src}
                      alt={pay.alt}
                      width={pay.w}
                      height={pay.h}
                      className="h-auto w-auto"
                    />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
