import React from "react";

const Discount = () => {
  return (
    <div className="w-full border-2 border-ink bg-white shadow-brutal">
      <div className="border-b-2 border-ink bg-sunny-yellow px-5 py-4 sm:px-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-green-700 sm:text-2xs">
          Promo code
        </p>
        <h3 className="mt-1 font-extrabold text-ink sm:text-lg">
          Have a discount code?
        </h3>
        <p className="mt-1 text-sm font-medium text-dark-3">
          Apply your coupon at checkout
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
        }}
        className="flex flex-col gap-3 px-5 py-5 sm:flex-row sm:items-stretch sm:px-6 sm:py-6"
      >
        <input
          type="text"
          name="coupon"
          id="coupon"
          placeholder="Enter coupon code"
          className="min-w-0 flex-1 border-2 border-ink bg-white px-4 py-3 text-sm font-medium text-ink outline-none placeholder:text-dark-5 focus:border-green-600 sm:py-3.5"
        />
        <button
          type="submit"
          className="inline-flex shrink-0 items-center justify-center border-2 border-ink bg-ink px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-sunny-yellow shadow-brutal-sm transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none sm:px-8"
        >
          Apply
        </button>
      </form>
    </div>
  );
};

export default Discount;
