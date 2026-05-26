import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import HeroFeature from "./HeroFeature";

const marqueeItems = [
  "NEW DROPS WEEKLY",
  "FREE SHIPPING ₹499+",
  "7-DAY RETURNS",
  "SECURE CHECKOUT",
];

const HeroMarqueeGroup = ({
  groupId,
  "aria-hidden": ariaHidden,
}: {
  groupId: string;
  "aria-hidden"?: boolean;
}) => (
  <div className="flex shrink-0 items-center" aria-hidden={ariaHidden}>
    {Array.from({ length: 4 }).map((_, loopIndex) =>
      marqueeItems.map((item) => (
        <span
          key={`${groupId}-${loopIndex}-${item}`}
          className="flex shrink-0 items-center gap-8 px-8 text-xs font-bold uppercase tracking-[0.25em] text-ink sm:text-sm"
        >
          {item}
          <span className="inline-block h-2 w-2 shrink-0 bg-ink" aria-hidden />
        </span>
      ))
    )}
  </div>
);

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-cream pb-12 pt-24 sm:pb-16 sm:pt-40 lg:pb-20 lg:pt-44 xl:pt-52">
      {/* Marquee strip */}
      <div className="overflow-hidden border-y-2 border-ink bg-sunny-yellow py-2.5">
        <div className="hero-marquee-track flex w-max items-center">
          <HeroMarqueeGroup groupId="a" />
          <HeroMarqueeGroup groupId="b" aria-hidden={true} />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mt-8 lg:mt-12">
          {/* Top label row */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex border-2 border-ink bg-mint-pop px-3 py-1 text-2xs font-bold uppercase tracking-[0.2em] text-ink shadow-brutal-sm sm:text-xs">
              {siteConfig.brand.name}
            </span>
            <span className="inline-flex border-2 border-ink bg-white px-3 py-1 text-2xs font-bold uppercase tracking-[0.15em] text-ink shadow-brutal-sm sm:text-xs">
              Est. 2024 — Shop smart
            </span>
          </div>

          <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-6 xl:gap-8">
            {/* Stacked brutal headline */}
            <div className="lg:col-span-7">
              <div className="flex flex-col gap-2 sm:gap-3">
                <div className="inline-flex w-fit border-2 border-ink bg-white px-4 py-2 shadow-brutal sm:px-5 sm:py-2.5">
                  <span className="text-3xl font-extrabold uppercase leading-none tracking-tight text-ink sm:text-5xl lg:text-6xl">
                    Shop
                  </span>
                </div>
                <div className="inline-flex w-fit border-2 border-ink bg-green-600 px-4 py-2 shadow-brutal sm:px-5 sm:py-2.5">
                  <span className="text-3xl font-extrabold uppercase leading-none tracking-tight text-white sm:text-5xl lg:text-6xl">
                    Everything
                  </span>
                </div>
                <div className="flex flex-wrap items-stretch gap-2 sm:gap-3">
                  <div className="inline-flex border-2 border-ink bg-sunny-yellow px-4 py-2 shadow-brutal sm:px-5 sm:py-2.5">
                    <span className="text-3xl font-extrabold uppercase leading-none tracking-tight text-ink sm:text-5xl lg:text-6xl">
                      You
                    </span>
                  </div>
                  <div className="inline-flex flex-1 min-w-[140px] border-2 border-ink bg-ink px-4 py-2 shadow-brutal sm:min-w-[180px] sm:px-5 sm:py-2.5">
                    <span className="text-3xl font-extrabold uppercase leading-none tracking-tight text-sunny-yellow sm:text-5xl lg:text-6xl">
                      Need
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-6 max-w-lg border-l-4 border-ink pl-4 text-base font-semibold leading-relaxed text-dark-3 sm:text-lg">
                Electronics, books, stationery, and garments — bold picks, honest
                prices, and delivery you can count on.
              </p>

              <div className="mt-8">
                <Link
                  href="/shop"
                  className="group inline-flex items-center justify-center gap-3 border-2 border-ink bg-green-600 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-brutal transition-all duration-150 hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
                >
                  Start shopping
                  <span className="inline-flex h-8 w-8 items-center justify-center border-2 border-white bg-white/10 transition-colors group-hover:bg-sunny-yellow group-hover:text-ink">
                    →
                  </span>
                </Link>
              </div>
            </div>

            {/* Offset image collage */}
            <div className="relative lg:col-span-5 lg:pb-4">
              <div
                className="absolute -right-2 top-6 z-0 hidden h-[88%] w-[85%] border-2 border-ink bg-mint-pop shadow-brutal sm:block lg:-right-4"
                aria-hidden
              />
              <div
                className="absolute -left-3 bottom-0 z-0 h-24 w-24 border-2 border-ink bg-sunny-yellow shadow-brutal-sm sm:h-28 sm:w-28"
                aria-hidden
              />

              <div className="relative z-10 border-2 border-ink bg-white p-4 shadow-brutal sm:p-5">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <span className="border-2 border-ink bg-ink px-2.5 py-1 text-2xs font-bold uppercase tracking-widest text-sunny-yellow">
                    Hot pick
                  </span>
                  <span className="-rotate-3 border-2 border-ink bg-green-600 px-3 py-1.5 text-xs font-extrabold text-white shadow-brutal-sm">
                    Up to 40% off
                  </span>
                </div>

                <div className="relative aspect-[4/5] w-full border-2 border-ink bg-cream sm:aspect-square">
                  <Image
                    src="/images/HomePageImages/1.webp"
                    alt={`${siteConfig.brand.name} featured products`}
                    fill
                    className="object-contain p-3 sm:p-5"
                    priority
                    sizes="(max-width: 1024px) 90vw, 420px"
                  />
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 border-t-2 border-ink pt-4">
                  {[
                    { n: "500+", l: "Products" },
                    { n: "4.8", l: "Rating" },
                    { n: "24h", l: "Dispatch" },
                  ].map((stat) => (
                    <div
                      key={stat.l}
                      className="border-2 border-ink bg-cream px-2 py-2 text-center"
                    >
                      <p className="text-base font-extrabold text-ink sm:text-lg">
                        {stat.n}
                      </p>
                      <p className="text-[10px] font-bold uppercase tracking-wide text-dark-4">
                        {stat.l}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <HeroFeature />
      </div>
    </section>
  );
};

export default Hero;
