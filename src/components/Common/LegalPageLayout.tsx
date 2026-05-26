 "use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Breadcrumb from "./Breadcrumb";
import { siteConfig } from "@/config/site";

const { brand } = siteConfig;

type LegalPageLayoutProps = {
  breadcrumbTitle: string;
  breadcrumbPages: string[];
  badge: string;
  pageTitle: string;
  pageSubtitle: string;
  headerAccent?: "sunny" | "mint";
  children: React.ReactNode;
};

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-8 last:mb-0">
      <h3 className="mb-3 text-lg font-extrabold text-ink sm:text-xl">{title}</h3>
      <div className="space-y-3 text-sm font-medium leading-relaxed text-dark-4 sm:text-[15px] [&_strong]:font-bold [&_strong]:text-ink [&_li]:leading-relaxed">
        {children}
      </div>
    </div>
  );
}

export function LegalContactBox({
  email,
  showBusinessHours = false,
}: {
  email: string;
  showBusinessHours?: boolean;
}) {
  return (
    <div className="border-2 border-ink bg-cream p-5 text-sm font-medium text-dark-4 shadow-brutal-sm sm:p-6">
      <p>
        <span className="font-bold text-ink">Email:</span>{" "}
        <a href={`mailto:${email}`} className="font-bold text-green-600 hover:text-green-700">
          {email}
        </a>
      </p>
      <p className="mt-2">
        <span className="font-bold text-ink">Phone:</span>{" "}
        <a
          href={`tel:${brand.phone.replace(/\s/g, "")}`}
          className="font-bold text-green-600 hover:text-green-700"
        >
          {brand.phone}
        </a>
      </p>
      <p className="mt-2">
        <span className="font-bold text-ink">Address:</span> {brand.address.full}
      </p>
      {showBusinessHours && (
        <p className="mt-2">
          <span className="font-bold text-ink">Business Hours:</span>{" "}
          {brand.businessHours}
        </p>
      )}
    </div>
  );
}

export default function LegalPageLayout({
  breadcrumbTitle,
  breadcrumbPages,
  badge,
  pageTitle,
  pageSubtitle,
  headerAccent = "sunny",
  children,
}: LegalPageLayoutProps) {
  const pathname = usePathname();
  const headerBg = headerAccent === "mint" ? "bg-mint-pop" : "bg-sunny-yellow";
  const lastUpdated = new Date().toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <Breadcrumb title={breadcrumbTitle} pages={breadcrumbPages} />

      <section className="border-t-2 border-ink bg-cream py-10 sm:py-12 lg:py-14">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 border-2 border-ink bg-sunny-yellow p-4 shadow-brutal sm:mb-10 sm:p-5">
            <span className="mb-2 inline-flex border-2 border-ink bg-white px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.15em] text-ink sm:text-2xs">
              {badge}
            </span>
            <h2 className="text-2xl font-extrabold uppercase tracking-tight text-ink sm:text-3xl">
              {pageTitle.split(" ")[0]}{" "}
              <span className="text-green-600">
                {pageTitle.split(" ").slice(1).join(" ")}
              </span>
            </h2>
            <p className="mt-1 max-w-2xl text-sm font-medium text-dark-3 sm:text-base">
              {pageSubtitle}
            </p>
          </div>

          <div className="border-2 border-ink bg-white shadow-brutal">
            <div className={`border-b-2 border-ink px-5 py-4 sm:px-8 sm:py-5 ${headerBg}`}>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink sm:text-2xs">
                {brand.name}
              </p>
              <p className="mt-1 text-sm font-medium text-dark-3">Official legal document</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <aside className="border-b-2 border-ink bg-white p-5 lg:col-span-3 lg:border-b-0 lg:border-r-2 lg:p-6">
                <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.15em] text-dark-4">
                  Legal pages
                </p>
                <nav aria-label="Legal documents" className="border-2 border-ink bg-cream">
                  {[
                    { href: "/privacy-policy", label: "Privacy Policy" },
                    { href: "/cookie-policy", label: "Cookie Policy" },
                    { href: "/terms-of-use", label: "Terms of Use" },
                    { href: "/refund-policy", label: "Refund Policy" },
                  ].map((item) => {
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`block border-b-2 border-ink px-3 py-2.5 text-lg font-extrabold text-ink transition-colors last:border-b-0 ${
                          active ? "bg-white" : "bg-cream hover:bg-white"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
              </aside>

              <div className="lg:col-span-9">
                <div className="p-5 sm:p-8 lg:p-10">{children}</div>
              </div>
            </div>

            <div className="border-t-2 border-ink bg-cream px-5 py-4 sm:px-8">
              <p className="text-sm font-medium text-dark-4">
                <span className="font-bold text-ink">Last Updated:</span> {lastUpdated}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
