"use client";
import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Breadcrumb from "../Common/Breadcrumb";
import CustomSelect from "./CustomSelect";
import CategoryDropdown from "./CategoryDropdown";
import PriceDropdown from "./PriceDropdown";
import categoryData from "@/constants/categoryData";
import SingleGridItem from "../Shop/SingleGridItem";
import SingleListItem from "../Shop/SingleListItem";
import { Product } from "@/types/product";
import { useModalContext } from "@/app/context/QuickViewModalContext";
import { updateQuickView } from "@/redux/features/quickView-slice";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";

interface ShopWithSidebarProps {
  products: Product[];
}

const ShopWithSidebar = ({ products }: ShopWithSidebarProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useDispatch<AppDispatch>();
  const { openModal, isModalOpen, closeModal } = useModalContext();
  const [productStyle, setProductStyle] = useState("grid");
  const [productSidebar, setProductSidebar] = useState(false);
  const productsPerPage = 12;

  // Helper function to convert slug to ID
  const slugToId = useCallback((slug: string): number | null => {
    const category = categoryData.find((cat) => cat.slug === slug);
    return category ? category.id : null;
  }, []);

  // Helper function to convert ID to slug
  const idToSlug = useCallback((id: number): string | null => {
    const category = categoryData.find((cat) => cat.id === id);
    return category ? category.slug : null;
  }, []);

  // Get URL params - support both single category (from link) and multiple categories (from filter)
  const selectedCategories = useMemo(() => {
    // Check for single category parameter (from category link)
    const singleCategory = searchParams.get("category");
    if (singleCategory) {
      const categoryId = slugToId(singleCategory);
      return categoryId ? [categoryId] : [];
    }

    // Check for multiple categories parameter (from filter)
    const categoriesParam = searchParams.get("categories");
    if (categoriesParam) {
      // If it's comma-separated slugs, convert them to IDs
      const slugs = categoriesParam.split(",");
      const ids = slugs
        .map((slug) => slugToId(slug.trim()))
        .filter((id): id is number => id !== null);
      return ids;
    }
    return [];
  }, [searchParams, slugToId]);

  const priceRange = useMemo(() => {
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    return {
      min: minPrice ? Number(minPrice) : 0,
      max: maxPrice ? Number(maxPrice) : 10000,
    };
  }, [searchParams]);

  const currentPage = useMemo(() => {
    const page = searchParams.get("page");
    return page ? Number(page) : 1;
  }, [searchParams]);

  // Get filter from URL
  const selectedFilter = useMemo(() => {
    const filter = searchParams.get("filter");
    return filter || "latest";
  }, [searchParams]);

  // Get productId from URL and open modal if present
  const productIdFromURL = useMemo(() => {
    const productId = searchParams.get("productId");
    return productId ? Number(productId) : null;
  }, [searchParams]);

  // Close modal when productId is removed from URL
  useEffect(() => {
    if (!productIdFromURL && isModalOpen) {
      closeModal();
    }
  }, [productIdFromURL, isModalOpen, closeModal]);

  // Open modal when productId is in URL (but only if modal is not already open)
  useEffect(() => {
    if (productIdFromURL && !isModalOpen) {
      const product = products.find((p) => p.id === productIdFromURL);
      if (product) {
        dispatch(updateQuickView({ ...product }));
        openModal();
      }
    }
  }, [productIdFromURL, products, dispatch, openModal, isModalOpen]);

  const options = [
    { label: "Latest Products", value: "latest" },
    { label: "New Arrival", value: "new-arrival" },
    { label: "Best Selling", value: "best-selling" },
    { label: "Trending", value: "trending" },
    { label: "Old Products", value: "old" },
  ];

  // Same categories as home page "Browse by Category"
  const categories = useMemo(() => {
    return categoryData.map((cat) => ({
      id: cat.id,
      slug: cat.slug,
      name: cat.title,
      products: products.filter((p) => p.categoryId === cat.id).length,
      isRefined: selectedCategories.includes(cat.id),
    }));
  }, [products, selectedCategories]);

  // Filter products based on URL params
  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Filter by product type (new arrival, best selling, trending, old)
    if (selectedFilter === "new-arrival") {
      filtered = filtered.filter((product) => product.isNewArrival);
    } else if (selectedFilter === "best-selling") {
      filtered = filtered.filter((product) => product.isBestSelling);
    } else if (selectedFilter === "trending") {
      filtered = filtered.filter((product) => product.isTrending);
    } else if (selectedFilter === "old") {
      // Old products are those without any special flags
      filtered = filtered.filter(
        (product) =>
          !product.isNewArrival &&
          !product.isBestSelling &&
          !product.isTrending
      );
    }
    // "latest" shows all products (no filter)

    // Filter by categories
    if (selectedCategories.length > 0) {
      filtered = filtered.filter((product) =>
        selectedCategories.includes(product.categoryId)
      );
    }

    // Filter by price range
    filtered = filtered.filter(
      (product) =>
        product.discountedPrice >= priceRange.min &&
        product.discountedPrice <= priceRange.max
    );

    return filtered;
  }, [products, selectedCategories, priceRange, selectedFilter]);

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  // Update URL params
  const updateURL = useCallback((updates: {
    categories?: number[];
    minPrice?: number;
    maxPrice?: number;
    page?: number;
    filter?: string;
  }) => {
    const params = new URLSearchParams(searchParams.toString());

    if (updates.categories !== undefined) {
      // Remove single category param if it exists (when switching from link to filter)
      params.delete("category");

      if (updates.categories.length > 0) {
        // Convert IDs to slugs for SEO-friendly URLs
        const slugs = updates.categories
          .map((id) => idToSlug(id))
          .filter((slug): slug is string => slug !== null);
        if (slugs.length > 0) {
          params.set("categories", slugs.join(","));
        }
      } else {
        params.delete("categories");
      }
    }

    if (updates.minPrice !== undefined) {
      if (updates.minPrice > 0) {
        params.set("minPrice", updates.minPrice.toString());
      } else {
        params.delete("minPrice");
      }
    }

    if (updates.maxPrice !== undefined) {
      if (updates.maxPrice < 10000) {
        params.set("maxPrice", updates.maxPrice.toString());
      } else {
        params.delete("maxPrice");
      }
    }

    if (updates.page !== undefined) {
      if (updates.page > 1) {
        params.set("page", updates.page.toString());
      } else {
        params.delete("page");
      }
    }

    if (updates.filter !== undefined) {
      if (updates.filter && updates.filter !== "latest") {
        params.set("filter", updates.filter);
      } else {
        params.delete("filter");
      }
    }

    router.push(`?${params.toString()}`, { scroll: false });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [searchParams, router, idToSlug]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      updateURL({ page });
    }
  };

  const handleCategoryChange = (categoryIds: number[]) => {
    updateURL({ categories: categoryIds, page: 1 });
  };

  const handlePriceChange = (min: number, max: number) => {
    updateURL({ minPrice: min, maxPrice: max, page: 1 });
  };

  const handleFilterChange = (filterValue: string) => {
    updateURL({ filter: filterValue, page: 1 });
  };

  const handleClearFilters = () => {
    router.push("?", { scroll: false });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      }
    }

    return pages;
  };

  // Reset page if current page exceeds total pages after filtering
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      updateURL({ page: 1 });
    }
  }, [totalPages, currentPage, updateURL]);

  useEffect(() => {
    if (!productSidebar) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [productSidebar]);

  const openFilterSidebar = () => setProductSidebar(true);

  return (
    <>
      <Breadcrumb title="Shop" pages={["Shop"]} />
      {productSidebar && (
        <button
          type="button"
          aria-label="Close filters"
          className="fixed inset-0 z-[9998] bg-ink/40 xl:hidden"
          onClick={() => setProductSidebar(false)}
        />
      )}

      {/* Mobile filter tab — fixed on left, clear of header cart */}
      <button
        type="button"
        onClick={openFilterSidebar}
        aria-label="Open filters"
        className="fixed left-0 top-1/2 z-[9997] flex h-12 w-11 -translate-y-1/2 items-center justify-center border-2 border-l-0 border-ink bg-green-600 text-white shadow-brutal transition-all duration-150 hover:bg-green-700 xl:hidden"
      >
        <svg
          className="fill-current"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10.0068 3.44714C10.3121 3.72703 10.3328 4.20146 10.0529 4.5068L5.70494 9.25H20C20.4142 9.25 20.75 9.58579 20.75 10C20.75 10.4142 20.4142 10.75 20 10.75H4.00002C3.70259 10.75 3.43327 10.5742 3.3135 10.302C3.19374 10.0298 3.24617 9.71246 3.44715 9.49321L8.94715 3.49321C9.22704 3.18787 9.70147 3.16724 10.0068 3.44714Z"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M20.6865 13.698C20.5668 13.4258 20.2974 13.25 20 13.25L4.00001 13.25C3.5858 13.25 3.25001 13.5858 3.25001 14C3.25001 14.4142 3.5858 14.75 4.00001 14.75L18.2951 14.75L13.9472 19.4932C13.6673 19.7985 13.6879 20.273 13.9932 20.5529C14.2986 20.8328 14.773 20.8121 15.0529 20.5068L20.5529 14.5068C20.7539 14.2876 20.8063 13.9703 20.6865 13.698Z"
          />
        </svg>
      </button>

      <section className="relative border-t-2 border-ink bg-cream pb-16 pt-8 lg:pb-20 lg:pt-10">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 border-2 border-ink bg-sunny-yellow p-4 shadow-brutal sm:mb-10 sm:p-5">
            <span className="mb-2 inline-flex items-center gap-2 border-2 border-ink bg-white px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-ink sm:text-2xs">
              Browse our catalog
            </span>
            <h2 className="text-2xl font-extrabold uppercase tracking-tight text-ink sm:text-3xl">
              Explore All <span className="text-green-600">Products</span>
            </h2>
            <p className="mt-1 text-sm font-medium text-dark-3 sm:text-base">
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "product" : "products"} available
            </p>
          </div>

          {/* Sticky filter access on mobile */}
          <div className="sticky top-20 z-40 mb-5 xl:hidden">
            <button
              type="button"
              onClick={openFilterSidebar}
              aria-label="Open filters"
              className="flex w-full items-center justify-center gap-2.5 border-2 border-ink bg-white py-3 text-sm font-extrabold uppercase tracking-wider text-ink shadow-brutal-sm transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:bg-cream hover:shadow-none"
            >
              <svg
                className="shrink-0"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
              >
                <path
                  d="M4 7H20M7 12H17M10 17H14"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              Filter products
            </button>
          </div>

          <div className="flex gap-6 lg:gap-7.5">
            {/* <!-- Sidebar Start --> */}
            <div
              className={`sidebar-content fixed left-0 top-0 z-9999 w-full max-w-[310px] ease-out duration-200 xl:static xl:z-1 xl:max-w-[270px] xl:translate-x-0 ${productSidebar
                ? "h-screen translate-x-0 overflow-y-auto border-2 border-ink bg-cream p-5 shadow-brutal xl:h-auto xl:overflow-visible xl:border-0 xl:bg-transparent xl:p-0 xl:shadow-none"
                : "-translate-x-full"
                }`}
            >
              <form onSubmit={(e) => e.preventDefault()}>
                <div className="flex flex-col gap-6">
                  <div className="flex items-center justify-between border-b-2 border-ink bg-ink px-1 py-3 pb-4 xl:hidden">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-sunny-yellow">
                      Filters
                    </p>
                    <button
                      type="button"
                      onClick={() => setProductSidebar(false)}
                      aria-label="Close filters"
                      className="flex h-9 w-9 items-center justify-center border-2 border-ink bg-white text-ink shadow-brutal-sm transition-all duration-150 hover:bg-red-light-4"
                    >
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden
                      >
                        <path
                          d="M6 6L18 18M18 6L6 18"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </button>
                  </div>

                  {/* <!-- filter box --> */}
                  <div className="border-2 border-ink bg-white px-5 py-4 shadow-brutal-sm">
                    <div className="flex items-center justify-between">
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-ink">
                        Active filters
                      </p>
                      <button
                        type="button"
                        onClick={handleClearFilters}
                        className="border-2 border-ink bg-cream px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-ink shadow-brutal-sm transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
                      >
                        Clear all
                      </button>
                    </div>
                  </div>

                  {/* <!-- category box --> */}
                  <CategoryDropdown
                    categories={categories}
                    selectedCategories={selectedCategories}
                    onCategoryChange={handleCategoryChange}
                  />

                  {/* <!-- price range box --> */}
                  <PriceDropdown
                    minPrice={priceRange.min}
                    maxPrice={priceRange.max}
                    onPriceChange={handlePriceChange}
                  />
                </div>
              </form>
            </div>
            {/* // <!-- Sidebar End --> */}

            {/* // <!-- Content Start --> */}
            <div className="w-full min-w-0 flex-1">
              <div className="mb-6 border-2 border-ink bg-white py-3 pl-3 pr-2.5 shadow-brutal">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {/* <!-- top bar left --> */}
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                    <button
                      type="button"
                      onClick={openFilterSidebar}
                      aria-label="Open filters"
                      className="flex h-9 shrink-0 items-center gap-2 border-2 border-ink bg-cream px-3 text-sm font-bold text-ink shadow-brutal-sm transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none xl:hidden"
                    >
                      <svg
                        className="shrink-0"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden
                      >
                        <path
                          d="M4 7H20M7 12H17M10 17H14"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                      Filters
                    </button>

                    <CustomSelect
                      options={options}
                      selectedValue={selectedFilter}
                      onChange={handleFilterChange}
                    />

                    <p className="text-custom-sm font-medium text-dark-4">
                      Showing{" "}
                      <span className="font-extrabold text-ink">
                        {filteredProducts.length === 0 ? 0 : startIndex + 1}-
                        {Math.min(endIndex, filteredProducts.length)}
                      </span>{" "}
                      of{" "}
                      <span className="font-extrabold text-ink">
                        {filteredProducts.length}
                      </span>{" "}
                      products
                    </p>
                  </div>

                  {/* <!-- top bar right --> */}
                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={() => setProductStyle("grid")}
                      aria-label="button for product grid tab"
                      className={`${
                        productStyle === "grid"
                          ? "border-ink bg-green-600 text-white shadow-brutal-sm"
                          : "border-ink bg-white text-ink shadow-brutal-sm"
                      } flex h-9 w-10.5 items-center justify-center border-2 transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:bg-green-600 hover:text-white hover:shadow-none`}
                    >
                      <svg
                        className="fill-current"
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M4.836 1.3125C4.16215 1.31248 3.60022 1.31246 3.15414 1.37244C2.6833 1.43574 2.2582 1.57499 1.91659 1.91659C1.57499 2.2582 1.43574 2.6833 1.37244 3.15414C1.31246 3.60022 1.31248 4.16213 1.3125 4.83598V4.914C1.31248 5.58785 1.31246 6.14978 1.37244 6.59586C1.43574 7.06671 1.57499 7.49181 1.91659 7.83341C2.2582 8.17501 2.6833 8.31427 3.15414 8.37757C3.60022 8.43754 4.16213 8.43752 4.83598 8.4375H4.914C5.58785 8.43752 6.14978 8.43754 6.59586 8.37757C7.06671 8.31427 7.49181 8.17501 7.83341 7.83341C8.17501 7.49181 8.31427 7.06671 8.37757 6.59586C8.43754 6.14978 8.43752 5.58787 8.4375 4.91402V4.83601C8.43752 4.16216 8.43754 3.60022 8.37757 3.15414C8.31427 2.6833 8.17501 2.2582 7.83341 1.91659C7.49181 1.57499 7.06671 1.43574 6.59586 1.37244C6.14978 1.31246 5.58787 1.31248 4.91402 1.3125H4.836ZM2.71209 2.71209C2.80983 2.61435 2.95795 2.53394 3.30405 2.4874C3.66632 2.4387 4.15199 2.4375 4.875 2.4375C5.59801 2.4375 6.08368 2.4387 6.44596 2.4874C6.79205 2.53394 6.94018 2.61435 7.03791 2.71209C7.13565 2.80983 7.21607 2.95795 7.2626 3.30405C7.31131 3.66632 7.3125 4.15199 7.3125 4.875C7.3125 5.59801 7.31131 6.08368 7.2626 6.44596C7.21607 6.79205 7.13565 6.94018 7.03791 7.03791C6.94018 7.13565 6.79205 7.21607 6.44596 7.2626C6.08368 7.31131 5.59801 7.3125 4.875 7.3125C4.15199 7.3125 3.66632 7.31131 3.30405 7.2626C2.95795 7.21607 2.80983 7.13565 2.71209 7.03791C2.61435 6.94018 2.53394 6.79205 2.4874 6.44596C2.4387 6.08368 2.4375 5.59801 2.4375 4.875C2.4375 4.15199 2.4387 3.66632 2.4874 3.30405C2.53394 2.95795 2.61435 2.80983 2.71209 2.71209Z"
                          fill=""
                        />
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M13.086 9.5625C12.4121 9.56248 11.8502 9.56246 11.4041 9.62244C10.9333 9.68574 10.5082 9.82499 10.1666 10.1666C9.82499 10.5082 9.68574 10.9333 9.62244 11.4041C9.56246 11.8502 9.56248 12.4121 9.5625 13.086V13.164C9.56248 13.8379 9.56246 14.3998 9.62244 14.8459C9.68574 15.3167 9.82499 15.7418 10.1666 16.0834C10.5082 16.425 10.9333 16.5643 11.4041 16.6276C11.8502 16.6875 12.4121 16.6875 13.0859 16.6875H13.164C13.8378 16.6875 14.3998 16.6875 14.8459 16.6276C15.3167 16.5643 15.7418 16.425 16.0834 16.0834C16.425 15.7418 16.5643 15.3167 16.6276 14.8459C16.6875 14.3998 16.6875 13.8379 16.6875 13.1641V13.086C16.6875 12.4122 16.6875 11.8502 16.6276 11.4041C16.5643 10.9333 16.425 10.5082 16.0834 10.1666C15.7418 9.82499 15.3167 9.68574 14.8459 9.62244C14.3998 9.56246 13.8379 9.56248 13.164 9.5625H13.086ZM10.9621 10.9621C11.0598 10.8644 11.208 10.7839 11.554 10.7374C11.9163 10.6887 12.402 10.6875 13.125 10.6875C13.848 10.6875 14.3337 10.6887 14.696 10.7374C15.0421 10.7839 15.1902 10.8644 15.2879 10.9621C15.3857 11.0598 15.4661 11.208 15.5126 11.554C15.5613 11.9163 15.5625 12.402 15.5625 13.125C15.5625 13.848 15.5613 14.3337 15.5126 14.696C15.4661 15.0421 15.3857 15.1902 15.2879 15.2879C15.1902 15.3857 15.0421 15.4661 14.696 15.5126C14.3337 15.5613 13.848 15.5625 13.125 15.5625C12.402 15.5625 11.9163 15.5613 11.554 15.5126C11.208 15.4661 11.0598 15.3857 10.9621 15.2879C10.8644 15.1902 10.7839 15.0421 10.7374 14.696C10.6887 14.3337 10.6875 13.848 10.6875 13.125C10.6875 12.402 10.6887 11.9163 10.7374 11.554C10.7839 11.208 10.8644 11.0598 10.9621 10.9621Z"
                          fill=""
                        />
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M4.836 9.5625H4.914C5.58786 9.56248 6.14978 9.56246 6.59586 9.62244C7.06671 9.68574 7.49181 9.82499 7.83341 10.1666C8.17501 10.5082 8.31427 10.9333 8.37757 11.4041C8.43754 11.8502 8.43752 12.4121 8.4375 13.086V13.164C8.43752 13.8378 8.43754 14.3998 8.37757 14.8459C8.31427 15.3167 8.17501 15.7418 7.83341 16.0834C7.49181 16.425 7.06671 16.5643 6.59586 16.6276C6.14979 16.6875 5.58789 16.6875 4.91405 16.6875H4.83601C4.16217 16.6875 3.60022 16.6875 3.15414 16.6276C2.6833 16.5643 2.2582 16.425 1.91659 16.0834C1.57499 15.7418 1.43574 15.3167 1.37244 14.8459C1.31246 14.3998 1.31248 13.8379 1.3125 13.164V13.086C1.31248 12.4122 1.31246 11.8502 1.37244 11.4041C1.43574 10.9333 1.57499 10.5082 1.91659 10.1666C2.2582 9.82499 2.6833 9.68574 3.15414 9.62244C3.60023 9.56246 4.16214 9.56248 4.836 9.5625ZM3.30405 10.7374C2.95795 10.7839 2.80983 10.8644 2.71209 10.9621C2.61435 11.0598 2.53394 11.208 2.4874 11.554C2.4387 11.9163 2.4375 12.402 2.4375 13.125C2.4375 13.848 2.4387 14.3337 2.4874 14.696C2.53394 15.0421 2.61435 15.1902 2.71209 15.2879C2.80983 15.3857 2.95795 15.4661 3.30405 15.5126C3.66632 15.5613 4.15199 15.5625 4.875 15.5625C5.59801 15.5625 6.08368 15.5613 6.44596 15.5126C6.79205 15.4661 6.94018 15.3857 7.03791 15.2879C7.13565 15.1902 7.21607 15.0421 7.2626 14.696C7.31131 14.3337 7.3125 13.848 7.3125 13.125C7.3125 12.402 7.31131 11.9163 7.2626 11.554C7.21607 11.208 7.13565 11.0598 7.03791 10.9621C6.94018 10.8644 6.79205 10.7839 6.44596 10.7374C6.08368 10.6887 5.59801 10.6875 4.875 10.6875C4.15199 10.6875 3.66632 10.6887 3.30405 10.7374Z"
                          fill=""
                        />
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M13.086 1.3125C12.4122 1.31248 11.8502 1.31246 11.4041 1.37244C10.9333 1.43574 10.5082 1.57499 10.1666 1.91659C9.82499 2.2582 9.68574 2.6833 9.62244 3.15414C9.56246 3.60023 9.56248 4.16214 9.5625 4.836V4.914C9.56248 5.58786 9.56246 6.14978 9.62244 6.59586C9.68574 7.06671 9.82499 7.49181 10.1666 7.83341C10.5082 8.17501 10.9333 8.31427 11.4041 8.37757C11.8502 8.43754 12.4121 8.43752 13.086 8.4375H13.164C13.8378 8.43752 14.3998 8.43754 14.8459 8.37757C15.3167 8.31427 15.7418 8.17501 16.0834 7.83341C16.425 7.49181 16.5643 7.06671 16.6276 6.59586C16.6875 6.14978 16.6875 5.58787 16.6875 4.91402V4.83601C16.6875 4.16216 16.6875 3.60022 16.6276 3.15414C16.5643 2.6833 16.425 2.2582 16.0834 1.91659C15.7418 1.57499 15.3167 1.43574 14.8459 1.37244C14.3998 1.31246 13.8379 1.31248 13.164 1.3125H13.086ZM10.9621 2.71209C11.0598 2.61435 11.208 2.53394 11.554 2.4874C11.9163 2.4387 12.402 2.4375 13.125 2.4375C13.848 2.4375 14.3337 2.4387 14.696 2.4874C15.0421 2.53394 15.1902 2.61435 15.2879 2.71209C15.3857 2.80983 15.4661 2.95795 15.5126 3.30405C15.5613 3.66632 15.5625 4.15199 15.5625 4.875C15.5625 5.59801 15.5613 6.08368 15.5126 6.44596C15.4661 6.79205 15.3857 6.94018 15.2879 7.03791C15.1902 7.13565 15.0421 7.21607 14.696 7.2626C14.3337 7.31131 13.848 7.3125 13.125 7.3125C12.402 7.3125 11.9163 7.31131 11.554 7.2626C11.208 7.21607 11.0598 7.13565 10.9621 7.03791C10.8644 6.94018 10.7839 6.79205 10.7374 6.44596C10.6887 6.08368 10.6875 5.59801 10.6875 4.875C10.6875 4.15199 10.6887 3.66632 10.7374 3.30405C10.7839 2.95795 10.8644 2.80983 10.9621 2.71209Z"
                          fill=""
                        />
                      </svg>
                    </button>

                    <button
                      onClick={() => setProductStyle("list")}
                      aria-label="button for product list tab"
                      className={`${
                        productStyle === "list"
                          ? "border-ink bg-green-600 text-white shadow-brutal-sm"
                          : "border-ink bg-white text-ink shadow-brutal-sm"
                      } flex h-9 w-10.5 items-center justify-center border-2 transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:bg-green-600 hover:text-white hover:shadow-none`}
                    >
                      <svg
                        className="fill-current"
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M4.4234 0.899903C3.74955 0.899882 3.18763 0.899864 2.74155 0.959838C2.2707 1.02314 1.8456 1.16239 1.504 1.504C1.16239 1.8456 1.02314 2.2707 0.959838 2.74155C0.899864 3.18763 0.899882 3.74953 0.899903 4.42338V4.5014C0.899882 5.17525 0.899864 5.73718 0.959838 6.18326C1.02314 6.65411 1.16239 7.07921 1.504 7.42081C1.8456 7.76241 2.2707 7.90167 2.74155 7.96497C3.18763 8.02495 3.74953 8.02493 4.42339 8.02491H4.5014C5.17525 8.02493 14.7372 8.02495 15.1833 7.96497C15.6541 7.90167 16.0792 7.76241 16.4208 7.42081C16.7624 7.07921 16.9017 6.65411 16.965 6.18326C17.0249 5.73718 17.0249 5.17527 17.0249 4.50142V4.42341C17.0249 3.74956 17.0249 3.18763 16.965 2.74155C16.9017 2.2707 16.7624 1.8456 16.4208 1.504C16.0792 1.16239 15.6541 1.02314 15.1833 0.959838C14.7372 0.899864 5.17528 0.899882 4.50142 0.899903H4.4234ZM2.29949 2.29949C2.39723 2.20175 2.54535 2.12134 2.89145 2.07481C3.25373 2.0261 3.7394 2.0249 4.4624 2.0249C5.18541 2.0249 14.6711 2.0261 15.0334 2.07481C15.3795 2.12134 15.5276 2.20175 15.6253 2.29949C15.7231 2.39723 15.8035 2.54535 15.85 2.89145C15.8987 3.25373 15.8999 3.7394 15.8999 4.4624C15.8999 5.18541 15.8987 5.67108 15.85 6.03336C15.8035 6.37946 15.7231 6.52758 15.6253 6.62532C15.5276 6.72305 15.3795 6.80347 15.0334 6.85C14.6711 6.89871 5.18541 6.8999 4.4624 6.8999C3.7394 6.8999 3.25373 6.89871 2.89145 6.85C2.54535 6.80347 2.39723 6.72305 2.29949 6.62532C2.20175 6.52758 2.12134 6.37946 2.07481 6.03336C2.0261 5.67108 2.0249 5.18541 2.0249 4.4624C2.0249 3.7394 2.0261 3.25373 2.07481 2.89145C2.12134 2.54535 2.20175 2.39723 2.29949 2.29949Z"
                          fill=""
                        />
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M4.4234 9.1499H4.5014C5.17526 9.14988 14.7372 9.14986 15.1833 9.20984C15.6541 9.27314 16.0792 9.41239 16.4208 9.754C16.7624 10.0956 16.9017 10.5207 16.965 10.9915C17.0249 11.4376 17.0249 11.9995 17.0249 12.6734V12.7514C17.0249 13.4253 17.0249 13.9872 16.965 14.4333C16.9017 14.9041 16.7624 15.3292 16.4208 15.6708C16.0792 16.0124 15.6541 16.1517 15.1833 16.215C14.7372 16.2749 5.17529 16.2749 4.50145 16.2749H4.42341C3.74957 16.2749 3.18762 16.2749 2.74155 16.215C2.2707 16.1517 1.8456 16.0124 1.504 15.6708C1.16239 15.3292 1.02314 14.9041 0.959838 14.4333C0.899864 13.9872 0.899882 13.4253 0.899903 12.7514V12.6734C0.899882 11.9996 0.899864 11.4376 0.959838 10.9915C1.02314 10.5207 1.16239 10.0956 1.504 9.754C1.8456 9.41239 2.2707 9.27314 2.74155 9.20984C3.18763 9.14986 3.74955 9.14988 4.4234 9.1499ZM2.89145 10.3248C2.54535 10.3713 2.39723 10.4518 2.29949 10.5495C2.20175 10.6472 2.12134 10.7954 2.07481 11.1414C2.0261 11.5037 2.0249 11.9894 2.0249 12.7124C2.0249 13.4354 2.0261 13.9211 2.07481 14.2834C2.12134 14.6295 2.20175 14.7776 2.29949 14.8753C2.39723 14.9731 2.54535 15.0535 2.89145 15.1C3.25373 15.1487 3.7394 15.1499 4.4624 15.1499C5.18541 15.1499 14.6711 15.1487 15.0334 15.1C15.3795 15.0535 15.5276 14.9731 15.6253 14.8753C15.7231 14.7776 15.8035 14.6295 15.85 14.2834C15.8987 13.9211 15.8999 13.4354 15.8999 12.7124C15.8999 11.9894 15.8987 11.5037 15.85 11.1414C15.8035 10.7954 15.7231 10.6472 15.6253 10.5495C15.5276 10.4518 15.3795 10.3713 15.0334 10.3248C14.6711 10.2761 5.18541 10.2749 4.4624 10.2749C3.7394 10.2749 3.25373 10.2761 2.89145 10.3248Z"
                          fill=""
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              {/* <!-- Products Grid Tab Content Start --> */}
              <div
                className={`${productStyle === "grid"
                  ? "grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
                  : "flex flex-col gap-5 sm:gap-6"
                  }`}
              >
                {currentProducts.length === 0 ? (
                  <div className="col-span-full border-2 border-dashed border-ink/30 bg-white px-6 py-16 text-center shadow-brutal-sm">
                    <p className="text-2xs font-bold uppercase tracking-widest text-ink">
                      No results
                    </p>
                    <p className="mt-3 text-base font-extrabold text-ink">
                      No products match your filters
                    </p>
                    <p className="mt-2 text-sm font-medium text-dark-4">
                      Try adjusting categories or price range.
                    </p>
                    <button
                      type="button"
                      onClick={handleClearFilters}
                      className="mt-6 inline-flex items-center justify-center border-2 border-ink bg-green-600 px-6 py-2.5 text-sm font-extrabold text-white shadow-brutal transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:bg-green-700 hover:shadow-none"
                    >
                      Clear all filters
                    </button>
                  </div>
                ) : null}
                {currentProducts.map((item, key) =>
                  productStyle === "grid" ? (
                    <SingleGridItem
                      item={item}
                      key={item.id}
                      index={startIndex + key}
                    />
                  ) : (
                    <SingleListItem item={item} key={item.id} />
                  )
                )}
              </div>
              {/* <!-- Products Grid Tab Content End --> */}

              {/* <!-- Products Pagination Start --> */}
              {totalPages > 1 && (
                <div className="mt-12 flex justify-center">
                  <div className="border-2 border-ink bg-white p-2 shadow-brutal-sm">
                    <ul className="flex items-center gap-0.5">
                      <li>
                        <button
                          onClick={() => handlePageChange(currentPage - 1)}
                          aria-label="button for pagination previous"
                          type="button"
                          disabled={currentPage === 1}
                          className={`flex h-9 w-9 items-center justify-center border-2 transition-all duration-150 ${
                            currentPage === 1
                              ? "cursor-not-allowed border-transparent text-dark-5"
                              : "border-ink bg-white text-ink shadow-brutal-sm hover:translate-x-0.5 hover:translate-y-0.5 hover:bg-green-600 hover:text-white hover:shadow-none"
                          }`}
                        >
                          <svg
                            className="fill-current"
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M12.1782 16.1156C12.0095 16.1156 11.8407 16.0594 11.7282 15.9187L5.37197 9.45C5.11885 9.19687 5.11885 8.80312 5.37197 8.55L11.7282 2.08125C11.9813 1.82812 12.3751 1.82812 12.6282 2.08125C12.8813 2.33437 12.8813 2.72812 12.6282 2.98125L6.72197 9L12.6563 15.0187C12.9095 15.2719 12.9095 15.6656 12.6563 15.9187C12.4876 16.0312 12.347 16.1156 12.1782 16.1156Z"
                              fill=""
                            />
                          </svg>
                        </button>
                      </li>

                      {getPageNumbers().map((page, index) => (
                        <li key={index}>
                          {page === "..." ? (
                            <span className="flex px-3.5 py-1.5 font-bold text-ink">
                              ...
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handlePageChange(page as number)}
                              className={`flex border-2 px-3.5 py-1.5 text-sm font-bold transition-all duration-150 ${
                                currentPage === page
                                  ? "border-ink bg-green-600 text-white shadow-brutal-sm"
                                  : "border-ink bg-white text-ink shadow-brutal-sm hover:translate-x-0.5 hover:translate-y-0.5 hover:bg-cream hover:shadow-none"
                              }`}
                            >
                              {page}
                            </button>
                          )}
                        </li>
                      ))}

                      <li>
                        <button
                          onClick={() => handlePageChange(currentPage + 1)}
                          aria-label="button for pagination next"
                          type="button"
                          disabled={currentPage === totalPages}
                          className={`flex h-9 w-9 items-center justify-center border-2 transition-all duration-150 ${
                            currentPage === totalPages
                              ? "cursor-not-allowed border-transparent text-dark-5"
                              : "border-ink bg-white text-ink shadow-brutal-sm hover:translate-x-0.5 hover:translate-y-0.5 hover:bg-green-600 hover:text-white hover:shadow-none"
                          }`}
                        >
                          <svg
                            className="fill-current"
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M5.82197 16.1156C5.65322 16.1156 5.5126 16.0594 5.37197 15.9469C5.11885 15.6937 5.11885 15.3 5.37197 15.0469L11.2782 9L5.37197 2.98125C5.11885 2.72812 5.11885 2.33437 5.37197 2.08125C5.6251 1.82812 6.01885 1.82812 6.27197 2.08125L12.6282 8.55C12.8813 8.80312 12.8813 9.19687 12.6282 9.45L6.27197 15.9187C6.15947 16.0312 5.99072 16.1156 5.82197 16.1156Z"
                              fill=""
                            />
                          </svg>
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
              {/* <!-- Products Pagination End --> */}
            </div>
            {/* // <!-- Content End --> */}
          </div>
        </div>
      </section>
    </>
  );
};

export default ShopWithSidebar;
