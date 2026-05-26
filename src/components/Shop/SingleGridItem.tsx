"use client";

import React from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Product } from "@/types/product";
import { useModalContext } from "@/app/context/QuickViewModalContext";
import { updateQuickView } from "@/redux/features/quickView-slice";
import { updateproductDetails } from "@/redux/features/product-details";
import { addItemToCart, removeItemFromCart } from "@/redux/features/cart-slice";
import {
  addItemToWishlist,
  removeItemFromWishlist,
} from "@/redux/features/wishlist-slice";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import categoryData from "@/constants/categoryData";
import { getDiscountPercent } from "./ProductStars";

function getCategoryLabel(categoryId: number) {
  const category = categoryData.find((c) => c.id === categoryId);
  return category?.title ?? "Shop";
}

const SingleGridItem = ({
  item,
  index = 0,
}: {
  item: Product;
  index?: number;
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { openModal } = useModalContext();
  const dispatch = useDispatch<AppDispatch>();
  const wishlistItems = useSelector(
    (state: RootState) => state.wishlistReducer.items
  );
  const cartItems = useSelector((state: RootState) => state.cartReducer.items);
  const isInWishlist = wishlistItems.some((w) => w.id === item.id);
  const isInCart = cartItems.some((c) => c.id === item.id);
  const discountPercent = getDiscountPercent(item.price, item.discountedPrice);
  const categoryLabel = getCategoryLabel(item.categoryId);
  const stamp = String(index + 1).padStart(2, "0");

  const openQuickView = () => {
    dispatch(updateQuickView({ ...item }));
    dispatch(updateproductDetails({ ...item }));
    const params = new URLSearchParams(searchParams.toString());
    params.set("productId", item.id.toString());
    router.push(`?${params.toString()}`, { scroll: false });
    openModal();
  };

  const handleCartToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isInCart) {
      dispatch(removeItemFromCart(item.id));
    } else {
      dispatch(addItemToCart({ ...item, quantity: 1 }));
    }
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isInWishlist) {
      dispatch(removeItemFromWishlist(item.id));
    } else {
      dispatch(
        addItemToWishlist({
          ...item,
          status: "available",
          quantity: 1,
        })
      );
    }
  };

  return (
    <article className="group flex h-full flex-col border-2 border-ink bg-white shadow-brutal-sm transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none">
      <div className="flex items-stretch border-b-2 border-ink">
        <span className="flex items-center border-r-2 border-ink bg-ink px-2.5 py-1.5 text-[10px] font-extrabold tracking-widest text-sunny-yellow sm:text-2xs">
          #{stamp}
        </span>
        <span className="flex flex-1 items-center px-2 py-1.5 text-[9px] font-bold uppercase tracking-wider text-green-600 sm:text-[10px]">
          {categoryLabel}
        </span>
        {discountPercent > 0 && (
          <span className="border-l-2 border-ink bg-green-600 px-2 py-1.5 text-[10px] font-extrabold text-white sm:text-2xs">
            -{discountPercent}%
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={openQuickView}
        className="block w-full border-b-2 border-ink bg-mint-pop/50 text-left"
        aria-label={`Quick view ${item.title}`}
      >
        <div className="flex min-h-[130px] items-center justify-center px-3 py-4 sm:min-h-[140px]">
          <Image
            src={item.img}
            alt={item.title}
            width={180}
            height={180}
            className="max-h-[110px] w-auto object-contain transition-transform duration-300 group-hover:scale-105 sm:max-h-[120px]"
          />
        </div>
      </button>

      <div className="flex flex-1 flex-col p-3">
        <h3 className="line-clamp-2 text-sm font-extrabold leading-snug text-ink sm:text-base">
          {item.title}
        </h3>

        <div className="mt-2.5 flex items-stretch border-2 border-ink">
          <div className="flex flex-1 flex-col justify-center bg-sunny-yellow px-2.5 py-2">
            <p className="text-[9px] font-bold uppercase tracking-wider text-ink/70">
              Now
            </p>
            <p className="text-base font-extrabold leading-none text-ink sm:text-lg">
              ₹{item.discountedPrice.toLocaleString("en-IN")}
            </p>
          </div>
          {discountPercent > 0 && (
            <div className="flex flex-col justify-center border-l-2 border-ink bg-cream px-2.5 py-2">
              <p className="text-[9px] font-bold uppercase tracking-wider text-dark-4">
                Was
              </p>
              <p className="text-xs font-semibold text-dark-4 line-through sm:text-sm">
                ₹{item.price.toLocaleString("en-IN")}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-auto flex border-t-2 border-ink">
        <button
          type="button"
          onClick={openQuickView}
          className="flex flex-1 items-center justify-center border-r-2 border-ink bg-white py-2.5 text-[10px] font-extrabold uppercase tracking-wide text-ink transition-colors hover:bg-cream sm:text-2xs"
        >
          Quick view
        </button>
        <button
          type="button"
          onClick={handleWishlistToggle}
          aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
          className={`flex w-10 shrink-0 items-center justify-center border-r-2 border-ink transition-colors sm:w-11 ${
            isInWishlist ? "bg-sunny-yellow text-ink" : "bg-white text-green-600 hover:bg-cream"
          }`}
        >
          <svg className="h-4 w-4 fill-current" viewBox="0 0 16 16" aria-hidden>
            {isInWishlist ? (
              <path d="M8 13.5C8 13.5 2 9 2 5.5C2 3.5 3.5 2 5.5 2C6.5 2 7.5 2.5 8 3.5C8.5 2.5 9.5 2 10.5 2C12.5 2 14 3.5 14 5.5C14 9 8 13.5 8 13.5Z" />
            ) : (
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                d="M8 13.5C8 13.5 2 9 2 5.5C2 3.5 3.5 2 5.5 2C6.5 2 7.5 2.5 8 3.5C8.5 2.5 9.5 2 10.5 2C12.5 2 14 3.5 14 5.5C14 9 8 13.5 8 13.5Z"
              />
            )}
          </svg>
        </button>
        <button
          type="button"
          onClick={handleCartToggle}
          aria-label={isInCart ? "Remove from cart" : "Add to cart"}
          className={`flex flex-1 items-center justify-center py-2.5 text-[10px] font-extrabold uppercase tracking-wide transition-colors sm:text-2xs ${
            isInCart
              ? "bg-sunny-yellow text-ink"
              : "bg-ink text-sunny-yellow hover:bg-green-600 hover:text-white"
          }`}
        >
          {isInCart ? "In cart" : "Add"}
        </button>
      </div>
    </article>
  );
};

export default SingleGridItem;
