import React from "react";
import Image from "next/image";
import Link from "next/link";

const promos = [
  {
    id: "01",
    href: "/shop",
    tag: "Featured deal",
    title: "Electronics, Books & More",
    detail: "Mobile, gadgets, books & fashion — shipped across India.",
    offer: "30% OFF",
    offerBg: "bg-green-600 text-white",
    image: "/images/HomePageImages/6.webp",
    imageAlt: "Electronics and gadgets",
    panel: "bg-sunny-yellow",
    featured: true,
  },
  {
    id: "02",
    href: "/shop",
    tag: "Books & stationery",
    title: "Office Essentials",
    detail: "Notebooks, pens & study must-haves.",
    offer: "20% OFF",
    offerBg: "bg-ink text-sunny-yellow",
    image: "/images/HomePageImages/7.webp",
    imageAlt: "Books and stationery",
    panel: "bg-white",
    featured: false,
  },
  {
    id: "03",
    href: "/shop",
    tag: "Family fashion",
    title: "Men, Women & Kids",
    detail: "Everyday wear for the whole family.",
    offer: "40% OFF",
    offerBg: "bg-green-600 text-white",
    image: "/images/HomePageImages/5.webp",
    imageAlt: "Fashion apparel",
    panel: "bg-white",
    featured: false,
  },
] as const;

const PromoBanner = () => {
  const featured = promos[0];
  const secondary = promos.slice(1);

  return (
    <section className="border-t-2 border-ink bg-cream py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <div className="mb-5 flex flex-col gap-3 border-2 border-ink bg-sunny-yellow px-4 py-3 shadow-brutal-sm sm:mb-6 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-green-700 sm:text-2xs">
              Limited offers
            </p>
            <h2 className="text-lg font-extrabold uppercase tracking-tight text-ink sm:text-xl">
              Promo <span className="text-green-600">zone</span>
            </h2>
          </div>
          <p className="text-xs font-semibold text-dark-3 sm:max-w-xs sm:text-right sm:text-sm">
            Hand-picked savings on top departments — while stocks last.
          </p>
        </div>

        <div className="grid gap-3 lg:grid-cols-12 lg:gap-4">
          {/* Featured promo */}
          <Link
            href={featured.href}
            className="group relative flex flex-col overflow-hidden border-2 border-ink bg-white shadow-brutal transition-all duration-150 hover:translate-x-1 hover:translate-y-1 hover:shadow-none lg:col-span-7"
          >
            <div className="flex items-stretch border-b-2 border-ink">
              <span className="border-r-2 border-ink bg-ink px-3 py-2 text-[10px] font-extrabold tracking-widest text-sunny-yellow sm:text-2xs">
                #{featured.id}
              </span>
              <span className="flex flex-1 items-center px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-green-600 sm:text-2xs">
                {featured.tag}
              </span>
              <span
                className={`border-l-2 border-ink px-3 py-2 text-[10px] font-extrabold sm:text-2xs ${featured.offerBg}`}
              >
                {featured.offer}
              </span>
            </div>

            <div className={`flex flex-1 flex-col sm:flex-row ${featured.panel}`}>
              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div className="mb-4 flex flex-wrap gap-2">
                  <span className="inline-flex border-2 border-ink bg-white px-2 py-1 text-2xl font-extrabold leading-none text-ink sm:text-3xl">
                    UP
                  </span>
                  <span className="inline-flex border-2 border-ink bg-green-600 px-2 py-1 text-2xl font-extrabold leading-none text-white sm:text-3xl">
                    TO
                  </span>
                  <span className="inline-flex border-2 border-ink bg-ink px-2 py-1 text-2xl font-extrabold leading-none text-sunny-yellow sm:text-3xl">
                    30%
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-extrabold leading-snug text-ink sm:text-lg">
                    {featured.title}
                  </h3>
                  <p className="mt-2 max-w-sm text-xs font-medium leading-relaxed text-dark-3 sm:text-sm">
                    {featured.detail}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 border-2 border-ink bg-ink px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-sunny-yellow transition-colors group-hover:bg-green-600 group-hover:text-white sm:text-sm">
                    Shop now
                    <span aria-hidden>→</span>
                  </span>
                </div>
              </div>

              <div className="relative border-t-2 border-ink bg-mint-pop p-4 sm:w-[42%] sm:border-l-2 sm:border-t-0 sm:p-5">
                <div
                  className="absolute -right-2 -top-2 hidden h-16 w-16 border-2 border-ink bg-sunny-yellow shadow-brutal-sm sm:block"
                  aria-hidden
                />
                <div className="relative border-2 border-ink bg-white p-3 shadow-brutal-sm">
                  <Image
                    src={featured.image}
                    alt={featured.imageAlt}
                    width={160}
                    height={160}
                    className="mx-auto h-auto max-h-[120px] w-auto object-contain transition-transform duration-300 group-hover:scale-105 sm:max-h-[140px]"
                  />
                </div>
              </div>
            </div>
          </Link>

          {/* Secondary promos */}
          <div className="flex flex-col gap-3 lg:col-span-5 lg:gap-4">
            {secondary.map((promo) => (
              <Link
                key={promo.id}
                href={promo.href}
                className="group flex flex-col overflow-hidden border-2 border-ink bg-white shadow-brutal-sm transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
              >
                <div className="flex items-stretch border-b-2 border-ink">
                  <span className="border-r-2 border-ink bg-ink px-2.5 py-1.5 text-[10px] font-extrabold tracking-widest text-sunny-yellow">
                    #{promo.id}
                  </span>
                  <span className="flex flex-1 items-center px-2 py-1.5 text-[9px] font-bold uppercase tracking-wider text-green-600">
                    {promo.tag}
                  </span>
                  <span
                    className={`border-l-2 border-ink px-2.5 py-1.5 text-[10px] font-extrabold ${promo.offerBg}`}
                  >
                    {promo.offer}
                  </span>
                </div>

                <div className={`flex flex-1 items-stretch ${promo.panel}`}>
                  <div className="flex min-w-0 flex-1 flex-col justify-center p-4">
                    <h3 className="text-sm font-extrabold leading-snug text-ink sm:text-base">
                      {promo.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-dark-3">{promo.detail}</p>
                  </div>

                  <div className="flex w-[100px] shrink-0 flex-col border-l-2 border-ink sm:w-[110px]">
                    <div className="flex flex-1 items-center justify-center border-b-2 border-ink bg-mint-pop p-2">
                      <Image
                        src={promo.image}
                        alt={promo.imageAlt}
                        width={72}
                        height={72}
                        className="max-h-[64px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <span className="flex items-center justify-center bg-ink py-2 text-[10px] font-extrabold uppercase tracking-wide text-sunny-yellow transition-colors group-hover:bg-green-600 group-hover:text-white">
                      Go →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
