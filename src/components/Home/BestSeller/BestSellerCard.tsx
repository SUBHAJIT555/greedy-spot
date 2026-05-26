"use client";

import Image from "next/image";
import { Product } from "@/types/product";
import { useModalContext } from "@/app/context/QuickViewModalContext";
import { updateQuickView } from "@/redux/features/quickView-slice";
import { addItemToCart, removeItemFromCart } from "@/redux/features/cart-slice";
import { updateproductDetails } from "@/redux/features/product-details";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import {
  addItemToWishlist,
  removeItemFromWishlist,
} from "@/redux/features/wishlist-slice";

const DESCRIPTION_WORD_LIMIT = 18;

interface BestSellerCardProps {
  item: Product;
  index: number;
  categoryLabel: string;
}

function getDiscountPercent(price: number, discountedPrice: number) {
  if (price <= discountedPrice) return 0;
  return Math.round(((price - discountedPrice) / price) * 100);
}

function truncateWords(text: string, maxWords: number) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return text.trim();
  return `${words.slice(0, maxWords).join(" ")}…`;
}

function ProductStars({
  rating,
  reviewCount,
}: {
  rating: number;
  reviewCount: number;
}) {
  const normalized = Math.min(5, Math.max(0, rating));

  return (
    <div className="flex items-center gap-2 border-2 border-ink bg-cream px-2 py-1.5">
      <div
        className="flex items-center gap-px"
        aria-label={`${normalized} out of 5 stars`}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${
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
      <span className="text-[10px] font-extrabold text-ink sm:text-xs">
        {normalized.toFixed(1)}
        <span className="font-semibold text-dark-4"> ({reviewCount})</span>
      </span>
    </div>
  );
}

const BestSellerCard = ({ item, index, categoryLabel }: BestSellerCardProps) => {
  const { openModal } = useModalContext();
  const dispatch = useDispatch<AppDispatch>();
  const wishlistItems = useSelector(
    (state: RootState) => state.wishlistReducer.items
  );
  const cartItems = useSelector((state: RootState) => state.cartReducer.items);
  const isInWishlist = wishlistItems.some((w) => w.id === item.id);
  const isInCart = cartItems.some((c) => c.id === item.id);

  const discountPercent = getDiscountPercent(item.price, item.discountedPrice);
  const stamp = String(index + 1).padStart(2, "0");

  const handleQuickViewUpdate = () => {
    dispatch(updateQuickView({ ...item }));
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

  const openQuickView = () => {
    handleQuickViewUpdate();
    dispatch(updateproductDetails({ ...item }));
    openModal();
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
        {discountPercent > 0 ? (
          <span className="border-l-2 border-ink bg-green-600 px-2 py-1.5 text-[10px] font-extrabold text-white sm:text-2xs">
            -{discountPercent}%
          </span>
        ) : (
          <span className="border-l-2 border-ink bg-sunny-yellow px-2 py-1.5 text-[10px] font-extrabold text-ink sm:text-2xs">
            Best
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={openQuickView}
        className="block w-full border-b-2 border-ink bg-mint-pop text-left"
        aria-label={`Quick view ${item.title}`}
      >
        <div className="flex min-h-[120px] items-center justify-center px-3 py-3 sm:min-h-[130px]">
          <Image
            src={item.img}
            alt={item.title}
            width={180}
            height={180}
            className="max-h-[100px] w-auto object-contain transition-transform duration-300 group-hover:scale-105 sm:max-h-[110px]"
          />
        </div>
      </button>

      <div className="flex flex-1 flex-col p-3">
        <h3 className="line-clamp-2 text-sm font-extrabold leading-snug text-ink sm:text-base">
          {item.title}
        </h3>

        <div className="mt-2">
          <ProductStars rating={item.rating} reviewCount={item.reviews} />
        </div>

        {item.description && (
          <p className="mt-2 line-clamp-2 text-xs font-medium leading-relaxed text-dark-4">
            {truncateWords(item.description, DESCRIPTION_WORD_LIMIT)}
          </p>
        )}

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

export default BestSellerCard;
