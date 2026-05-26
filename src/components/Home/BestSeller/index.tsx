"use client";

import Link from "next/link";
import { Product } from "@/types/product";
import categoryData from "@/constants/categoryData";
import BestSellerCard from "./BestSellerCard";

interface BestSellerProps {
  products: Product[];
}

function getCategoryLabel(categoryId: number) {
  const category = categoryData.find((c) => c.id === categoryId);
  return category?.title ?? "Shop";
}

const BestSeller = ({ products }: BestSellerProps) => {
  if (products.length === 0) return null;

  return (
    <section className="border-t-2 border-ink bg-cream py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-col gap-4 border-2 border-ink bg-ink p-4 shadow-brutal sm:mb-6 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-mint-pop sm:text-2xs">
              Customer favorites
            </p>
            <h2 className="mt-1 text-xl font-extrabold uppercase leading-tight text-white sm:text-2xl">
              Best <span className="text-sunny-yellow">sellers</span>
            </h2>
            <p className="mt-2 hidden max-w-md text-xs font-medium text-white/75 sm:block sm:text-sm">
              Top-rated picks with reviews and details — selling fast this month.
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex w-fit shrink-0 items-center gap-1.5 border-2 border-sunny-yellow bg-sunny-yellow px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-ink shadow-brutal-sm transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none sm:text-sm"
          >
            View all
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 min-[520px]:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {products.map((item, index) => (
            <BestSellerCard
              key={item.id}
              item={item}
              index={index}
              categoryLabel={getCategoryLabel(item.categoryId)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSeller;
