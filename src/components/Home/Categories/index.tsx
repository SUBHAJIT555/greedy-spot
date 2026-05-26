"use client";

import Link from "next/link";
import categoriesData from "@/constants/categoryData";
import SingleItem from "./SingleItem";

const Categories = () => {
  return (
    <section className="border-t-2 border-ink bg-cream py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Compact header */}
        <div className="mb-5 flex flex-col gap-4 border-2 border-ink bg-sunny-yellow p-4 shadow-brutal sm:mb-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-5">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-green-700 sm:text-2xs">
              Department index
            </p>
            <h2 className="mt-1 text-xl font-extrabold uppercase leading-tight text-ink sm:text-2xl">
              Pick your <span className="text-green-600">aisle</span>
            </h2>
          </div>

          <Link
            href="/shop"
            className="inline-flex w-fit shrink-0 items-center gap-1.5 border-2 border-ink bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-ink shadow-brutal-sm transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none sm:text-sm"
          >
            Shop all
            <span aria-hidden>→</span>
          </Link>
        </div>

        {/* Uniform compact grid — 2 rows on desktop */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5 lg:grid-cols-5 lg:gap-3">
          {categoriesData.map((item, index) => (
            <SingleItem key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
