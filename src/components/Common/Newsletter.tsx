"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { newsletterSchema, type NewsletterFormData } from "@/lib/schemas";
import { siteConfig } from "@/config/site";

const perks = [
  "Exclusive discount codes",
  "New arrival alerts",
  "No spam — unsubscribe anytime",
];

const Newsletter = () => {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<NewsletterFormData>({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubmit = async (data: NewsletterFormData) => {
    setSubmitting(true);
    setError(null);
    setSuccess(false);

    try {
      const formData = new FormData();
      formData.append("formType", "newsletter");
      formData.append("email", data.email);

      const res = await fetch("/api/submit.php", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || "Failed to subscribe");
      }

      setSuccess(true);
      reset();
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="border-t-2 border-ink bg-white py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden border-2 border-ink bg-cream shadow-brutal">
          <div className="grid lg:grid-cols-2">
            {/* Copy panel */}
            <div className="border-b-2 border-ink bg-ink p-6 sm:p-8 lg:border-b-0 lg:border-r-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-mint-pop sm:text-2xs">
                Newsletter
              </p>

              <div className="mt-4 flex flex-col gap-2">
                <span className="inline-flex w-fit border-2 border-sunny-yellow bg-sunny-yellow px-3 py-1.5 text-xl font-extrabold uppercase leading-none text-ink sm:text-2xl">
                  Get deals
                </span>
                <span className="inline-flex w-fit border-2 border-white bg-green-600 px-3 py-1.5 text-xl font-extrabold uppercase leading-none text-white sm:text-2xl">
                  In your
                </span>
                <span className="inline-flex w-fit border-2 border-ink bg-white px-3 py-1.5 text-xl font-extrabold uppercase leading-none text-ink sm:text-2xl">
                  Inbox
                </span>
              </div>

              <p className="mt-5 max-w-md text-sm font-medium leading-relaxed text-white/80">
                Join {siteConfig.brand.name} for the latest offers, product drops,
                and shopping tips — straight to your email.
              </p>

              <ul className="mt-6 space-y-2">
                {perks.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-center gap-2 border-2 border-white/20 bg-white/5 px-3 py-2 text-xs font-semibold text-white sm:text-sm"
                  >
                    <span
                      className="flex h-5 w-5 shrink-0 items-center justify-center border border-sunny-yellow bg-sunny-yellow text-[10px] font-extrabold text-ink"
                      aria-hidden
                    >
                      ✓
                    </span>
                    {perk}
                  </li>
                ))}
              </ul>
            </div>

            {/* Form panel */}
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <h2 className="text-lg font-extrabold uppercase tracking-tight text-ink sm:text-xl">
                Subscribe now
              </h2>
              <p className="mt-2 text-sm font-medium text-dark-4">
                Enter your email — we&apos;ll send only the good stuff.
              </p>

              <form onSubmit={handleSubmit(onSubmit)} className="mt-6">
                <label
                  htmlFor="newsletter-email"
                  className="text-[10px] font-bold uppercase tracking-wider text-dark-4"
                >
                  Email address
                </label>

                <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                  <input
                    id="newsletter-email"
                    type="email"
                    {...register("email")}
                    placeholder="you@example.com"
                    className={`min-h-[46px] flex-1 border-2 bg-white px-4 py-3 text-sm font-semibold text-ink outline-none transition-all duration-150 placeholder:text-dark-5 focus:shadow-brutal-sm sm:text-base ${
                      errors.email
                        ? "border-red shadow-none"
                        : "border-ink focus:border-green-600"
                    }`}
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[46px] shrink-0 items-center justify-center border-2 border-ink bg-green-600 px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-brutal-sm transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-x-0 disabled:hover:translate-y-0 sm:px-8 sm:text-sm"
                  >
                    {submitting
                      ? "Sending…"
                      : success
                        ? "Done ✓"
                        : "Subscribe"}
                  </button>
                </div>

                {errors.email && (
                  <p className="mt-2 text-sm font-bold text-red">{errors.email.message}</p>
                )}

                {error && (
                  <p className="mt-3 border-2 border-ink bg-red-light-4 px-3 py-2 text-sm font-bold text-red-dark">
                    {error}
                  </p>
                )}
                {success && (
                  <p className="mt-3 border-2 border-ink bg-mint-pop px-3 py-2 text-sm font-extrabold text-ink">
                    You&apos;re in! Thanks for subscribing.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
