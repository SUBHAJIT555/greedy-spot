"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

export type ScrollingTestimonial = {
  text: string;
  image: string;
  name: string;
  role: string;
  rating: number;
  themeIndex: number;
};

type TestimonialsColumnProps = {
  className?: string;
  testimonials: ScrollingTestimonial[];
  duration?: number;
};

function TestimonialStars({ rating }: { rating: number }) {
  const normalized = Math.min(5, Math.max(0, rating));

  return (
    <div
      className="flex items-center gap-px"
      aria-label={`${normalized} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`h-3.5 w-3.5 ${
            normalized >= i + 1 ? "text-green-600" : "text-ink/30"
          }`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({
  item,
  stamp,
}: {
  item: ScrollingTestimonial;
  stamp: string;
}) {
  return (
    <article className="w-full max-w-[300px] border-2 border-ink bg-white shadow-brutal-sm">
      <div className="flex items-stretch border-b-2 border-ink">
        <span className="flex items-center border-r-2 border-ink bg-ink px-2.5 py-1.5 text-[10px] font-extrabold tracking-widest text-sunny-yellow">
          #{stamp}
        </span>
        <div className="flex flex-1 items-center gap-2 border-r-2 border-ink bg-cream px-2.5 py-1.5">
          <TestimonialStars rating={item.rating} />
        </div>
        <span className="flex items-center bg-green-600 px-2.5 py-1.5 text-xs font-extrabold text-white">
          {item.rating.toFixed(1)}
        </span>
      </div>

      <div className="border-b-2 border-ink bg-mint-pop/30 px-4 py-4">
        <p className="text-sm font-medium leading-relaxed text-ink">
          &ldquo;{item.text}&rdquo;
        </p>
      </div>

      <div className="flex items-center gap-3 bg-white p-3">
        <div className="relative h-11 w-11 shrink-0 overflow-hidden border-2 border-ink">
          <Image
            src={item.image}
            alt={item.name}
            width={44}
            height={44}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-extrabold text-ink">{item.name}</p>
          <p className="truncate text-xs font-semibold uppercase tracking-wide text-dark-4">
            {item.role}
          </p>
        </div>
        <span
          className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-ink bg-sunny-yellow text-sm font-extrabold text-ink"
          aria-hidden
        >
          ✓
        </span>
      </div>
    </article>
  );
}

export const TestimonialsColumn = ({
  className,
  testimonials,
  duration = 10,
}: TestimonialsColumnProps) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className={`flex flex-col gap-4 ${className ?? ""}`}>
        {testimonials.map((item, i) => (
          <TestimonialCard
            key={`${item.name}-${i}`}
            item={item}
            stamp={String(item.themeIndex + 1).padStart(2, "0")}
          />
        ))}
      </div>
    );
  }

  return (
    <div className={className}>
      <motion.div
        animate={{ translateY: "-50%" }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-4 pb-4"
      >
        {[0, 1].map((loopIndex) => (
          <React.Fragment key={loopIndex}>
            {testimonials.map((item, i) => (
              <TestimonialCard
                key={`${loopIndex}-${item.name}-${i}`}
                item={item}
                stamp={String(item.themeIndex + 1).padStart(2, "0")}
              />
            ))}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
};
