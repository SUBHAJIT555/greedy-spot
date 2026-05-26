"use client";

import React, { useState } from "react";
import Link from "next/link";
import Breadcrumb from "../Common/Breadcrumb";
import { siteConfig } from "@/config/site";

const { brand } = siteConfig;

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: `What does ${brand.name} sell?`,
      answer: `${brand.name} is an Indian online store selling electronics (mobile accessories, smart gadgets, computer accessories, home electronics), books, stationery, and garments for men, women, and kids. We focus on honest pricing and great value for Indian customers.`,
    },
    {
      question: "Do you deliver across India?",
      answer:
        "Yes. We ship to all states and union territories in India. Delivery times vary by location—usually 3–7 business days. Free delivery is available on orders above ₹499.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept UPI, debit and credit cards (Visa, MasterCard, RuPay), net banking, and other popular Indian payment options. All payments are processed securely.",
    },
    {
      question: "What is your return policy?",
      answer:
        "We offer a 7-day easy return policy. Items should be unused and in original packaging with tags. For full details, visit our Refund Policy or Terms and Conditions page.",
    },
    {
      question: "How do I track my order?",
      answer:
        "After your order is shipped, you'll get an email and SMS with a tracking link. You can track your order on our website or on the courier partner's site using that link.",
    },
    {
      question: "Can I cancel or change my order?",
      answer:
        "You can cancel or change your order before it is shipped. Contact our support as soon as possible with your order number so we can try to update it.",
    },
    {
      question: "What if I receive a damaged or wrong item?",
      answer:
        "If you receive a damaged or incorrect product, contact us within 48 hours with your order number and photos. We will arrange a replacement or refund as per our policy.",
    },
    {
      question: `What kind of prices does ${brand.name} offer?`,
      answer: `${brand.name} focuses on value for Indian customers. We offer honest prices on electronics, books, stationery, and garments—with regular offers and great deals.`,
    },
    {
      question: `How do I contact ${brand.name}?`,
      answer: `Reach us by email at ${brand.email.general}, phone at ${brand.phone}, or the contact form on our website. We're here to help during ${brand.businessHours}.`,
    },
    {
      question: "Do you have offers or discounts?",
      answer:
        "We run regular promotions and seasonal sales. Check the homepage and product pages for current offers. You can also subscribe to our newsletter for updates on deals and new arrivals.",
    },
    {
      question: `Is my data safe with ${brand.name}?`,
      answer:
        "We take privacy seriously. Your personal and payment information is protected. For full details on how we collect, use, and protect your data, see our Privacy Policy and Cookie Policy.",
    },
    {
      question: `Where is ${brand.name} based?`,
      answer: `${brand.name} is an Indian brand. Our registered address is ${brand.address.full}. For business hours and contact details, visit our Contact page.`,
    },
  ];

  return (
    <>
      <Breadcrumb title="FAQs" pages={["FAQs"]} />

      <section className="border-t-2 border-ink bg-cream py-10 sm:py-12 lg:py-14">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Page header */}
          <div className="mb-8 border-2 border-ink bg-sunny-yellow p-4 shadow-brutal sm:mb-10 sm:p-5">
            <span className="mb-2 inline-flex items-center gap-2 border-2 border-ink bg-white px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-ink sm:text-2xs">
              Help center
            </span>
            <h2 className="text-2xl font-extrabold uppercase tracking-tight text-ink sm:text-3xl">
              Frequently Asked <span className="text-green-600">Questions</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm font-medium text-dark-3 sm:text-base">
              Answers about {brand.name} products, shipping, returns, and more.
              Can&apos;t find what you need?{" "}
              <Link
                href="/contact"
                className="font-extrabold text-green-600 underline decoration-2 underline-offset-2 hover:text-green-700"
              >
                Contact us
              </Link>
              .
            </p>
          </div>

          <div className="border-2 border-ink bg-white shadow-brutal">
            <div className="border-b-2 border-ink bg-ink px-5 py-4 sm:px-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-sunny-yellow sm:text-2xs">
                {brand.name}
              </p>
              <p className="mt-1 text-sm font-medium text-white/80">
                {faqs.length} questions answered below
              </p>
            </div>

            <div className="divide-y-2 divide-ink">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                const stamp = String(index + 1).padStart(2, "0");

                return (
                  <div key={index} className={isOpen ? "bg-cream" : "bg-white"}>
                    <button
                      type="button"
                      onClick={() => toggleFAQ(index)}
                      aria-expanded={isOpen}
                      className={`flex w-full items-stretch gap-0 text-left transition-colors duration-150 ${
                        isOpen ? "bg-mint-pop/30" : "hover:bg-cream"
                      }`}
                    >
                      <span className="flex w-12 shrink-0 items-center justify-center border-r-2 border-ink bg-ink text-[10px] font-extrabold tracking-widest text-sunny-yellow sm:w-14 sm:text-2xs">
                        {stamp}
                      </span>
                      <span className="flex min-w-0 flex-1 items-center justify-between gap-4 px-4 py-4 sm:px-5 sm:py-5">
                        <span className="text-sm font-extrabold leading-snug text-ink sm:text-base">
                          {faq.question}
                        </span>
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center border-2 border-ink text-ink shadow-brutal-sm transition-all duration-200 ${
                            isOpen
                              ? "rotate-180 bg-sunny-yellow"
                              : "bg-white"
                          }`}
                          aria-hidden
                        >
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2.5}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </span>
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t-2 border-ink bg-white px-4 pb-5 pt-0 sm:pl-[3.75rem] sm:pr-6 sm:pb-6">
                        <p className="pt-4 text-sm font-medium leading-relaxed text-dark-4 sm:text-[15px]">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* CTA footer */}
            <div className="border-t-2 border-ink bg-cream p-5 sm:p-8">
              <div className="border-2 border-ink bg-white p-5 shadow-brutal sm:p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-green-600 sm:text-2xs">
                  Need more help?
                </p>
                <h3 className="mt-1 text-lg font-extrabold text-ink sm:text-xl">
                  Still have questions?
                </h3>
                <p className="mt-2 text-sm font-medium text-dark-4">
                  Our customer service team is ready to help during{" "}
                  {brand.businessHours}.
                </p>

                <div className="mt-4 flex flex-col gap-2 border-2 border-ink bg-cream p-4 text-sm sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
                  <a
                    href={`mailto:${brand.email.support}`}
                    className="font-extrabold text-green-600 hover:text-green-700"
                  >
                    {brand.email.support}
                  </a>
                  <a
                    href={`tel:${brand.phone.replace(/\s/g, "")}`}
                    className="font-extrabold text-green-600 hover:text-green-700"
                  >
                    {brand.phone}
                  </a>
                  <span className="font-medium text-dark-4">{brand.address.full}</span>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center border-2 border-ink bg-green-600 px-6 py-3 text-sm font-extrabold text-white shadow-brutal transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:bg-green-700 hover:shadow-none"
                  >
                    Contact Us
                  </Link>
                  <a
                    href={`mailto:${brand.email.support}`}
                    className="inline-flex items-center justify-center border-2 border-ink bg-white px-6 py-3 text-sm font-bold text-ink shadow-brutal-sm transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:bg-cream hover:shadow-none"
                  >
                    Email Support
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FAQs;
