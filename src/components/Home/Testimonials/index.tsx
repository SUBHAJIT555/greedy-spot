"use client";

import React, { useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";
import testimonialsData from "./testimonialsData";
import {
  TestimonialsColumn,
  type ScrollingTestimonial,
} from "./TestimonialsColumn";

const toScrollingTestimonials = (): ScrollingTestimonial[] =>
  testimonialsData.map((item, index) => ({
    text: item.review,
    image: item.authorImg,
    name: item.authorName,
    role: item.authorRole,
    rating: item.rating,
    themeIndex: index,
  }));

const Testimonials = () => {
  const prefersReducedMotion = useReducedMotion();
  const testimonials = useMemo(() => toScrollingTestimonials(), []);

  const firstColumn = testimonials.slice(0, 2);
  const secondColumn = testimonials.slice(2, 4);
  const thirdColumn = testimonials.slice(4, 6);

  const avgRating =
    testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length;

  return (
    <section className="relative overflow-hidden border-t-2 border-ink bg-cream py-8 sm:py-10">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,320px)_1fr] lg:items-start lg:gap-8">
          {/* Header + stats */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="lg:sticky lg:top-28"
          >
            <div className="border-2 border-ink bg-sunny-yellow p-4 shadow-brutal sm:p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-green-700 sm:text-2xs">
                Real reviews
              </p>
              <h2 className="mt-1 text-xl font-extrabold uppercase leading-tight text-ink sm:text-2xl">
                What customers <span className="text-green-600">say</span>
              </h2>
              <p className="mt-3 text-xs font-medium leading-relaxed text-dark-3 sm:text-sm">
                Honest feedback from shoppers who trust us for quality, value,
                and fast delivery.
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div className="border-2 border-ink bg-ink p-3 text-center shadow-brutal-sm">
                <p className="text-2xl font-extrabold leading-none text-sunny-yellow sm:text-3xl">
                  {avgRating.toFixed(1)}
                </p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-white/80">
                  Avg rating
                </p>
              </div>
              <div className="border-2 border-ink bg-white p-3 text-center shadow-brutal-sm">
                <p className="text-2xl font-extrabold leading-none text-ink sm:text-3xl">
                  {testimonials.length}+
                </p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-dark-4">
                  Stories
                </p>
              </div>
            </div>

            <div className="mt-4 hidden border-2 border-ink bg-mint-pop px-4 py-3 lg:block">
              <p className="text-xs font-bold uppercase tracking-wider text-ink">
                Verified buyers
              </p>
              <p className="mt-1 text-[11px] font-medium text-dark-3">
                Scroll the wall of reviews — every card is from a real order.
              </p>
            </div>
          </motion.div>

          {/* Scrolling columns */}
          <div className="flex max-h-[min(640px,70vh)] justify-center gap-3 overflow-hidden sm:gap-4 [mask-image:linear-gradient(to_bottom,transparent,black_8%,black_92%,transparent)]">
            <TestimonialsColumn testimonials={firstColumn} duration={16} />
            <TestimonialsColumn
              testimonials={secondColumn}
              className="hidden sm:block"
              duration={20}
            />
            <TestimonialsColumn
              testimonials={thirdColumn}
              className="hidden lg:block"
              duration={18}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
