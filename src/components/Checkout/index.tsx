"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppSelector, AppDispatch } from "@/redux/store";
import { useDispatch } from "react-redux";
import {
  selectCartItems,
  selectTotalPrice,
  removeAllItemsFromCart,
} from "@/redux/features/cart-slice";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { quoteSchema, type QuoteFormData } from "@/lib/schemas";
import Breadcrumb from "../Common/Breadcrumb";
import Billing from "./Billing";

const Checkout = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const cartItems = useAppSelector(selectCartItems);
  const total = useAppSelector(selectTotalPrice);
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteSchema),
  });

  const onSubmit = async (data: QuoteFormData) => {
    if (cartItems.length === 0) {
      setError("Your cart is empty. Add items before checkout.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const orderItems = cartItems.map((item) => ({
        name: item.title,
        quantity: item.quantity,
        price: item.discountedPrice,
      }));

      const formData = new FormData();
      formData.append("formType", "quote");
      formData.append("billing_first_name", data.firstName);
      formData.append("billing_last_name", data.lastName);
      formData.append("billing_email", data.email);
      formData.append("billing_phone", data.phone);
      formData.append("billing_address", data.address);
      formData.append("billing_town", data.town);
      formData.append("billing_state", data.state || "");
      formData.append("cart_items", JSON.stringify(orderItems));
      formData.append("cart_total", total.toString());
      formData.append("order_total", total.toString());
      if (data.notes) formData.append("notes", data.notes);

      const res = await fetch("/api/submit.php", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || "Failed to submit quote request");
      }

      dispatch(removeAllItemsFromCart());
      router.push("/mail-success");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
      setSubmitting(false);
    }
  };

  return (
    <>
      <Breadcrumb title="Checkout" pages={["Checkout"]} />

      {cartItems.length === 0 ? (
        <section className="border-t-2 border-ink bg-cream py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-lg px-4 text-center sm:px-6">
            <div className="border-2 border-dashed border-ink/40 bg-white px-6 py-14 shadow-brutal">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center border-2 border-ink bg-sunny-yellow text-green-600 shadow-brutal-sm">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M15.5433 9.5172C15.829 9.21725 15.8174 8.74252 15.5174 8.45686C15.2175 8.17119 14.7428 8.18277 14.4571 8.48272L12.1431 10.9125L11.5433 10.2827C11.2576 9.98277 10.7829 9.97119 10.483 10.2569C10.183 10.5425 10.1714 11.0173 10.4571 11.3172L11.6 12.5172C11.7415 12.6658 11.9378 12.75 12.1431 12.75C12.3483 12.75 12.5446 12.6658 12.6862 12.5172L15.5433 9.5172Z" />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M1.29266 2.7512C1.43005 2.36044 1.8582 2.15503 2.24896 2.29242L2.55036 2.39838C3.16689 2.61511 3.69052 2.79919 4.10261 3.00139C4.54324 3.21759 4.92109 3.48393 5.20527 3.89979C5.48725 4.31243 5.60367 4.76515 5.6574 5.26153C5.66124 5.29706 5.6648 5.33321 5.66809 5.36996L17.1203 5.36996C17.9389 5.36995 18.7735 5.36993 19.4606 5.44674C19.8103 5.48584 20.1569 5.54814 20.4634 5.65583C20.7639 5.76141 21.0942 5.93432 21.3292 6.23974C21.711 6.73613 21.7777 7.31414 21.7416 7.90034C21.7071 8.45845 21.5686 9.15234 21.4039 9.97723L21.3935 10.0295L21.3925 10.0341L20.8836 12.5033C20.7339 13.2298 20.6079 13.841 20.4455 14.3231C20.2731 14.8346 20.0341 15.2842 19.6076 15.6318C19.1811 15.9793 18.6925 16.1226 18.1568 16.1882C17.6518 16.25 17.0278 16.25 16.2862 16.25L10.8804 16.25C9.53464 16.25 8.44479 16.25 7.58656 16.1283C6.69032 16.0012 5.93752 15.7285 5.34366 15.1022C4.79742 14.526 4.50529 13.9144 4.35897 13.0601C4.22191 12.2598 4.20828 11.2125 4.20828 9.75996V7.03832C4.20828 6.29837 4.20726 5.80316 4.16611 5.42295C4.12678 5.0596 4.05708 4.87818 3.96682 4.74609C3.87876 4.61723 3.74509 4.4968 3.44186 4.34802C3.11902 4.18961 2.68026 4.03406 2.01266 3.79934L1.75145 3.7075C1.36068 3.57012 1.15527 3.14197 1.29266 2.7512ZM5.70828 6.86996L5.70828 9.75996C5.70828 11.249 5.72628 12.1578 5.83744 12.8068C5.93933 13.4018 6.11202 13.7324 6.43219 14.0701C6.70473 14.3576 7.08235 14.5418 7.79716 14.6432C8.53783 14.7482 9.5209 14.75 10.9377 14.75H16.2406C17.0399 14.75 17.5714 14.7487 17.9746 14.6993C18.3573 14.6525 18.5348 14.571 18.66 14.469C18.7853 14.3669 18.9009 14.2095 19.024 13.8441C19.1537 13.4592 19.2623 12.9389 19.4237 12.156L19.9225 9.73591L19.9229 9.73369C20.1005 8.84376 20.217 8.2515 20.2444 7.80793C20.2704 7.38648 20.2043 7.23927 20.1429 7.15786C20.1367 7.15259 20.0931 7.11565 19.9661 7.07101C19.8107 7.01639 19.5895 6.97049 19.2939 6.93745C18.6991 6.87096 17.9454 6.86996 17.089 6.86996H5.70828Z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-extrabold text-ink">
                Nothing to checkout
              </h3>
              <p className="mb-8 text-sm font-medium leading-relaxed text-dark-4">
                Your cart is empty. Add products before requesting a quote.
              </p>
              <Link
                href="/shop"
                className="inline-flex items-center justify-center border-2 border-ink bg-green-600 px-8 py-3 text-sm font-extrabold text-white shadow-brutal transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:bg-green-700 hover:shadow-none"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </section>
      ) : (
        <section className="border-t-2 border-ink bg-cream py-10 sm:py-12 lg:py-14">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Page header */}
            <div className="mb-8 border-2 border-ink bg-sunny-yellow p-4 shadow-brutal sm:mb-10 sm:p-5">
              <span className="mb-2 inline-flex items-center gap-2 border-2 border-ink bg-white px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-ink sm:text-2xs">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-green-600"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                Secure checkout
              </span>
              <h2 className="text-2xl font-extrabold uppercase tracking-tight text-ink sm:text-3xl">
                Request for <span className="text-green-600">Quote</span>
              </h2>
              <p className="mt-1 text-sm font-medium text-dark-3">
                {itemCount} {itemCount === 1 ? "item" : "items"} · Fill in your
                details and we will get back to you
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="space-y-6 lg:col-span-8">
                  <Billing register={register} errors={errors} />

                  <div className="border-2 border-ink bg-white shadow-brutal">
                    <div className="border-b-2 border-ink bg-ink px-5 py-4 sm:px-6">
                      <label
                        htmlFor="notes"
                        className="text-[10px] font-bold uppercase tracking-[0.2em] text-sunny-yellow sm:text-2xs"
                      >
                        Order notes
                      </label>
                      <p className="mt-1 text-sm font-medium text-white/80">
                        Optional delivery instructions
                      </p>
                    </div>
                    <div className="p-5 sm:p-6">
                      <textarea
                        {...register("notes")}
                        id="notes"
                        rows={5}
                        placeholder="Any special requests for delivery or packaging…"
                        className="w-full resize-none border-2 border-ink bg-white p-4 text-sm font-medium text-ink outline-none placeholder:text-dark-5 focus:border-green-600"
                      />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4">
                  <div className="lg:sticky lg:top-28">
                    <div className="border-2 border-ink bg-white shadow-brutal">
                      <div className="border-b-2 border-ink bg-green-600 px-5 py-4 sm:px-6">
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-sunny-yellow sm:text-2xs">
                          Summary
                        </p>
                        <h3 className="mt-1 text-lg font-extrabold text-white sm:text-xl">
                          Your Order
                        </h3>
                        <p className="mt-1 text-sm font-medium text-white/80">
                          {itemCount} {itemCount === 1 ? "item" : "items"}
                        </p>
                      </div>

                      <div className="px-5 py-6 sm:px-6">
                        <div className="mb-4 flex items-center justify-between border-b-2 border-ink pb-3">
                          <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-dark-4">
                            Product
                          </p>
                          <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-dark-4">
                            Subtotal
                          </p>
                        </div>

                        <div className="max-h-[240px] space-y-3 overflow-y-auto no-scrollbar">
                          {cartItems.map((item) => (
                            <div
                              key={item.id}
                              className="flex items-start justify-between gap-3 border-b border-ink/10 pb-3 last:border-0 last:pb-0"
                            >
                              <p className="line-clamp-2 flex-1 text-sm font-semibold text-ink">
                                {item.title}
                                <span className="text-dark-4">
                                  {" "}
                                  × {item.quantity}
                                </span>
                              </p>
                              <p className="shrink-0 text-sm font-extrabold text-ink">
                                ₹
                                {(
                                  item.discountedPrice * item.quantity
                                ).toLocaleString("en-IN")}
                              </p>
                            </div>
                          ))}
                        </div>

                        <div className="mt-5 flex items-center justify-between border-2 border-ink bg-cream px-4 py-3.5 shadow-brutal">
                          <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-ink sm:text-sm">
                            Total
                          </p>
                          <p className="text-xl font-extrabold text-green-600 sm:text-2xl">
                            ₹{total.toLocaleString("en-IN")}
                          </p>
                        </div>
                      </div>
                    </div>

                    {error && (
                      <p
                        className="mt-4 border-2 border-red-dark bg-red-light-4 px-4 py-3 text-sm font-semibold text-red-dark"
                        role="alert"
                      >
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="mt-6 flex w-full items-center justify-center border-2 border-ink bg-green-600 px-6 py-3.5 text-sm font-extrabold text-white shadow-brutal transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:bg-green-700 hover:shadow-none disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-brutal"
                    >
                      {submitting ? "Processing…" : "Ask for Quote"}
                    </button>

                    <Link
                      href="/cart"
                      className="mt-3 flex w-full items-center justify-center border-2 border-ink bg-white px-6 py-3 text-sm font-bold text-ink shadow-brutal-sm transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:bg-cream hover:shadow-none"
                    >
                      Back to Cart
                    </Link>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </section>
      )}
    </>
  );
};

export default Checkout;
