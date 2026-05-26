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
import { ProductStars, getDiscountPercent } from "./ProductStars";

function getCategoryLabel(categoryId: number) {
  const category = categoryData.find((c) => c.id === categoryId);
  return category?.title ?? "Shop";
}

const SingleListItem = ({ item }: { item: Product }) => {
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

  const openQuickView = () => {
    dispatch(updateQuickView({ ...item }));
    dispatch(updateproductDetails({ ...item }));
    const params = new URLSearchParams(searchParams.toString());
    params.set("productId", item.id.toString());
    router.push(`?${params.toString()}`, { scroll: false });
    openModal();
  };

  const handleCartToggle = () => {
    if (isInCart) {
      dispatch(removeItemFromCart(item.id));
    } else {
      dispatch(addItemToCart({ ...item, quantity: 1 }));
    }
  };

  const handleWishlistToggle = () => {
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
    <article className="border-2 border-ink bg-white shadow-brutal-sm transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none">
      <div className="flex flex-col sm:flex-row">
        <div className="relative shrink-0 border-b-2 border-ink sm:w-[200px] sm:border-b-0 sm:border-r-2">
          {discountPercent > 0 && (
            <span className="absolute left-0 top-0 z-10 border-b-2 border-r-2 border-ink bg-green-600 px-2 py-1 text-[10px] font-extrabold text-white">
              -{discountPercent}%
            </span>
          )}
          <button
            type="button"
            onClick={openQuickView}
            className="block h-full w-full bg-mint-pop/50 text-left"
            aria-label={`Quick view ${item.title}`}
          >
            <div className="flex min-h-[160px] items-center justify-center p-4 sm:min-h-[180px]">
              <Image
                src={item.img}
                alt={item.title}
                width={160}
                height={160}
                className="max-h-[120px] w-auto object-contain sm:max-h-[140px]"
              />
            </div>
          </button>
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-stretch border-b-2 border-ink bg-cream">
            <span className="border-r-2 border-ink bg-ink px-2.5 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-sunny-yellow">
              {categoryLabel}
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-4 p-4 sm:p-5">
            <div>
              <h3 className="line-clamp-2 text-lg font-extrabold leading-snug text-ink">
                {item.title}
              </h3>
              <div className="mt-2">
                <ProductStars rating={item.rating} reviewCount={item.reviews} />
              </div>
              <div className="mt-3 inline-flex items-stretch border-2 border-ink">
                <div className="bg-sunny-yellow px-3 py-2">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-ink/70">
                    Now
                  </p>
                  <p className="text-xl font-extrabold text-ink">
                    ₹{item.discountedPrice.toLocaleString("en-IN")}
                  </p>
                </div>
                {discountPercent > 0 && (
                  <div className="border-l-2 border-ink bg-white px-3 py-2">
                    <p className="text-[9px] font-bold uppercase text-dark-4">Was</p>
                    <p className="text-sm font-medium text-dark-4 line-through">
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex border-2 border-ink">
              <button
                type="button"
                onClick={openQuickView}
                className="flex flex-1 items-center justify-center border-r-2 border-ink bg-white py-2.5 text-[10px] font-extrabold uppercase tracking-wide text-ink hover:bg-cream sm:text-2xs"
              >
                Quick view
              </button>
              <button
                type="button"
                onClick={handleWishlistToggle}
                aria-label={
                  isInWishlist ? "Remove from wishlist" : "Add to wishlist"
                }
                className={`flex w-11 shrink-0 items-center justify-center border-r-2 border-ink ${
                  isInWishlist ? "bg-sunny-yellow text-ink" : "bg-white text-green-600"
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
                className={`flex flex-1 items-center justify-center py-2.5 text-[10px] font-extrabold uppercase tracking-wide sm:text-2xs ${
                  isInCart
                    ? "bg-sunny-yellow text-ink"
                    : "bg-ink text-sunny-yellow hover:bg-green-600 hover:text-white"
                }`}
              >
                {isInCart ? "In cart" : "Add to cart"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default SingleListItem;
