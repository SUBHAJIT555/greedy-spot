"use client";
import React, { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import CustomSelect from "./CustomSelect";
import { menuData } from "./menuData";
import Dropdown from "./Dropdown";
import { useAppSelector } from "@/redux/store";
import { useSelector } from "react-redux";
import { selectTotalPrice } from "@/redux/features/cart-slice";
import { useCartModalContext } from "@/app/context/CartSidebarModalContext";
import Image from "next/image";
import categoryData from "@/constants/categoryData";
import { selectProducts } from "@/lib/productSelector";
import { Menu } from "@/types/Menu";
import { siteConfig } from "@/config/site";

const Header = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [navigationOpen, setNavigationOpen] = useState(false);
  const [stickyMenu, setStickyMenu] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("0");
  const searchRef = useRef<HTMLDivElement>(null);
  const { openCartModal } = useCartModalContext();

  const product = useAppSelector((state) => state.cartReducer.items);
  const totalPrice = useSelector(selectTotalPrice);

  // Get the selected products for this site using productSelector
  // All products come from selectProducts function
  const products = useMemo(() => {
    try {
      // Get site number from NEXT_PUBLIC_SITE_NUMBER (required for client components)
      const siteNumberEnv = process.env.NEXT_PUBLIC_SITE_NUMBER;
      const siteNumber = siteNumberEnv
        ? parseInt(siteNumberEnv, 10)
        : 1; // Default to 1 if not provided

      if (isNaN(siteNumber) || siteNumber < 1 || siteNumber > 40) {
        console.warn(`Invalid site number: ${siteNumberEnv}, defaulting to 1`);
        return selectProducts(1);
      }

      return selectProducts(siteNumber);
    } catch (error) {
      console.error("Error selecting products:", error);
      // Fallback to site 1 if there's an error
      return selectProducts(1);
    }
  }, []);

  const handleOpenCartModal = () => {
    openCartModal();
  };

  // Sticky menu
  const handleStickyMenu = () => {
    if (window.scrollY >= 80) {
      setStickyMenu(true);
    } else {
      setStickyMenu(false);
    }
  };

  // Filter products based on search query and selected category
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];

    let filtered = [...products];

    // Filter by category if not "All Categories"
    if (selectedCategory !== "0") {
      const categoryId = parseInt(selectedCategory);
      filtered = filtered.filter((p) => p.categoryId === categoryId);
    }

    // Filter by search query (search in title and description)
    const query = searchQuery.toLowerCase().trim();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
    );

    // Return max 10 results
    return filtered.slice(0, 10);
  }, [searchQuery, selectedCategory, products]);

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchResults(false);
      }
    };

    if (showSearchResults) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showSearchResults]);

  useEffect(() => {
    window.addEventListener("scroll", handleStickyMenu);
  });

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setShowSearchResults(true);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setShowSearchResults(false);
      setSearchQuery("");
    }
  };

  const handleProductClick = (productId: number) => {
    // Navigate to shop page with product ID in query to open modal
    router.push(`/shop?productId=${productId}`);
    setShowSearchResults(false);
    setSearchQuery("");
  };

  const options = [
    { label: "All Categories", value: "0" },
    ...categoryData.map((category) => ({
      label: category.title,
      value: category.id.toString(),
    })),
  ];

  const closeMobileNav = () => setNavigationOpen(false);

  const cartButton = (
    <button
      type="button"
      onClick={handleOpenCartModal}
      className="flex items-center gap-2 rounded-none border-2 border-ink bg-white px-2.5 py-1.5 shadow-brutal-sm transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none active:translate-x-0.5 active:translate-y-0.5 active:shadow-none sm:gap-2.5 sm:px-3 sm:py-2"
    >
      <span className="relative inline-block">
        <svg
          className="text-green-600"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <path
            d="M15.5433 9.5172C15.829 9.21725 15.8174 8.74252 15.5174 8.45686C15.2175 8.17119 14.7428 8.18277 14.4571 8.48272L12.1431 10.9125L11.5433 10.2827C11.2576 9.98277 10.7829 9.97119 10.483 10.2569C10.183 10.5425 10.1714 11.0173 10.4571 11.3172L11.6 12.5172C11.7415 12.6658 11.9378 12.75 12.1431 12.75C12.3483 12.75 12.5446 12.6658 12.6862 12.5172L15.5433 9.5172Z"
            fill="currentColor"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M1.29266 2.7512C1.43005 2.36044 1.8582 2.15503 2.24896 2.29242L2.55036 2.39838C3.16689 2.61511 3.69052 2.79919 4.10261 3.00139C4.54324 3.21759 4.92109 3.48393 5.20527 3.89979C5.48725 4.31243 5.60367 4.76515 5.6574 5.26153C5.66124 5.29706 5.6648 5.33321 5.66809 5.36996L17.1203 5.36996C17.9389 5.36995 18.7735 5.36993 19.4606 5.44674C19.8103 5.48584 20.1569 5.54814 20.4634 5.65583C20.7639 5.76141 21.0942 5.93432 21.3292 6.23974C21.711 6.73613 21.7777 7.31414 21.7416 7.90034C21.7071 8.45845 21.5686 9.15234 21.4039 9.97723L21.3935 10.0295L21.3925 10.0341L20.8836 12.5033C20.7339 13.2298 20.6079 13.841 20.4455 14.3231C20.2731 14.8346 20.0341 15.2842 19.6076 15.6318C19.1811 15.9793 18.6925 16.1226 18.1568 16.1882C17.6518 16.25 17.0278 16.25 16.2862 16.25L10.8804 16.25C9.53464 16.25 8.44479 16.25 7.58656 16.1283C6.69032 16.0012 5.93752 15.7285 5.34366 15.1022C4.79742 14.526 4.50529 13.9144 4.35897 13.0601C4.22191 12.2598 4.20828 11.2125 4.20828 9.75996V7.03832C4.20828 6.29837 4.20726 5.80316 4.16611 5.42295C4.12678 5.0596 4.05708 4.87818 3.96682 4.74609C3.87876 4.61723 3.74509 4.4968 3.44186 4.34802C3.11902 4.18961 2.68026 4.03406 2.01266 3.79934L1.75145 3.7075C1.36068 3.57012 1.15527 3.14197 1.29266 2.7512ZM5.70828 6.86996L5.70828 9.75996C5.70828 11.249 5.72628 12.1578 5.83744 12.8068C5.93933 13.4018 6.11202 13.7324 6.43219 14.0701C6.70473 14.3576 7.08235 14.5418 7.79716 14.6432C8.53783 14.7482 9.5209 14.75 10.9377 14.75H16.2406C17.0399 14.75 17.5714 14.7487 17.9746 14.6993C18.3573 14.6525 18.5348 14.571 18.66 14.469C18.7853 14.3669 18.9009 14.2095 19.024 13.8441C19.1537 13.4592 19.2623 12.9389 19.4237 12.156L19.9225 9.73591L19.9229 9.73369C20.1005 8.84376 20.217 8.2515 20.2444 7.80793C20.2704 7.38648 20.2043 7.23927 20.1429 7.15786C20.1367 7.15259 20.0931 7.11565 19.9661 7.07101C19.8107 7.01639 19.5895 6.97049 19.2939 6.93745C18.6991 6.87096 17.9454 6.86996 17.089 6.86996H5.70828Z"
            fill="currentColor"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M5.2502 19.5C5.2502 20.7426 6.25756 21.75 7.5002 21.75C8.74285 21.75 9.7502 20.7426 9.7502 19.5C9.7502 18.2573 8.74285 17.25 7.5002 17.25C6.25756 17.25 5.2502 18.2573 5.2502 19.5ZM7.5002 20.25C7.08599 20.25 6.7502 19.9142 6.7502 19.5C6.7502 19.0857 7.08599 18.75 7.5002 18.75C7.91442 18.75 8.2502 19.0857 8.2502 19.5C8.2502 19.9142 7.91442 20.25 7.5002 20.25Z"
            fill="currentColor"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M14.25 19.5001C14.25 20.7427 15.2574 21.7501 16.5 21.7501C17.7426 21.7501 18.75 20.7427 18.75 19.5001C18.75 18.2574 17.7426 17.2501 16.5 17.2501C15.2574 17.2501 14.25 18.2574 14.25 19.5001ZM16.5 20.2501C16.0858 20.2501 15.75 19.9143 15.75 19.5001C15.75 19.0859 16.0858 18.7501 16.5 18.7501C16.9142 18.7501 17.25 19.0859 17.25 19.5001C17.25 19.9143 16.9142 20.2501 16.5 20.2501Z"
            fill="currentColor"
          />
        </svg>
        <span className="absolute -right-2.5 -top-2.5 flex h-5 w-5 items-center justify-center rounded-none border-2 border-ink bg-sunny-yellow text-2xs font-bold text-ink">
          {product.length}
        </span>
      </span>
      <div className="hidden text-left sm:block">
        <span className="block text-2xs font-semibold uppercase tracking-wide text-dark-4">
          cart
        </span>
        <p className="font-bold text-custom-sm text-ink">
          ₹{totalPrice.toLocaleString("en-IN")}
        </p>
      </div>
    </button>
  );

  const menuToggleButton = (className = "") => (
    <button
      id="Toggle"
      type="button"
      aria-label={navigationOpen ? "Close menu" : "Open menu"}
      aria-expanded={navigationOpen}
      onClick={() => setNavigationOpen(!navigationOpen)}
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-none border-2 border-ink shadow-brutal-sm transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none active:shadow-none ${
        navigationOpen ? "bg-ink text-sunny-yellow" : "bg-sunny-yellow text-ink"
      } ${className}`}
    >
      {navigationOpen ? (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M6 6L18 18M18 6L6 18"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M4 7H20M4 12H20M4 17H20"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      )}
    </button>
  );

  const navigationMenu = (onNavigate?: () => void, variant: "mobile" | "desktop" = "desktop") => (
    <nav className="w-full">
      <ul
        className={`flex flex-col gap-2 xl:flex-row xl:items-center xl:gap-1 ${
          variant === "mobile" ? "gap-2" : ""
        }`}
      >
        {menuData.map((menuItem, i) =>
          menuItem.submenu ? (
            <Dropdown
              key={i}
              menuItem={menuItem as Menu & { submenu: Menu[] }}
              stickyMenu={stickyMenu}
              variant={variant}
            />
          ) : (
            <li key={i} className="group relative xl:before:hidden">
              <Link
                href={menuItem.path}
                onClick={onNavigate}
                className={`flex rounded-none border-2 border-transparent px-4 py-3 text-custom-sm font-bold text-ink transition-all duration-150 hover:border-ink hover:bg-sunny-yellow hover:shadow-brutal-sm xl:border-0 xl:rounded-none xl:px-3 xl:py-0 xl:font-semibold xl:hover:border-transparent xl:hover:bg-transparent xl:hover:text-green-600 xl:hover:shadow-none ${
                  stickyMenu ? "xl:py-4" : "xl:py-6"
                } ${variant === "mobile" ? "border-ink bg-white shadow-brutal-sm" : ""}`}
              >
                {menuItem.title}
              </Link>
            </li>
          )
        )}
      </ul>
    </nav>
  );

  return (
    <header
      className={`fixed left-0 top-0 z-9999 w-full border-b-2 border-ink bg-cream transition-all duration-300 ease-in-out ${
        stickyMenu && "shadow-brutal-sm"
      }`}
    >
      <div className="mx-auto max-w-[1170px] px-4 sm:px-7.5 xl:px-0">
        {/* Mobile: cart | logo | menu */}
        <div className="relative py-3 lg:hidden">
          <div className="grid grid-cols-3 items-center gap-2">
            <div className="min-w-0 justify-self-start">{cartButton}</div>
            <Link href="/" className="justify-self-center px-1">
              <Image
                src="/images/logo/logo.svg"
                alt={siteConfig.brand.name}
                width={160}
                height={28}
                className="h-7 w-auto max-w-[140px] sm:max-w-[160px]"
                priority
              />
            </Link>
            <div className="justify-self-end">{menuToggleButton()}</div>
          </div>

          {navigationOpen && (
            <div className="absolute left-0 right-0 top-full z-[10000] mx-0 mt-3 max-h-[min(70vh,420px)] overflow-y-auto rounded-none border-2 border-ink bg-white p-4 shadow-brutal">
              <p className="mb-3 px-1 text-2xs font-bold uppercase tracking-widest text-dark-4">
                Menu
              </p>
              {navigationMenu(closeMobileNav, "mobile")}
            </div>
          )}
        </div>

        {/* Desktop header top */}
        <div
          className={`hidden flex-col gap-5 ease-out duration-200 lg:flex lg:flex-row lg:items-center xl:justify-between ${
            stickyMenu ? "py-4" : "py-6"
          }`}
        >
          <div className="flex w-full flex-col items-center gap-5 sm:flex-row sm:justify-between sm:gap-10 xl:w-auto">
            <Link className="flex-shrink-0" href="/">
              <Image
                src="/images/logo/logo.svg"
                alt={siteConfig.brand.name}
                width={219}
                height={36}
              />
            </Link>

            <div className="relative hidden w-full max-w-[475px] lg:block" ref={searchRef}>
              <form onSubmit={handleSearchSubmit} className="relative w-full">
                <div className="header-search-bar flex w-full items-stretch overflow-hidden rounded-none border-2 border-ink bg-white shadow-brutal-sm">
                  <CustomSelect
                    options={options}
                    onSelectChange={setSelectedCategory}
                  />

                  <div className="relative flex min-w-0 flex-1 items-center border-l-2 border-ink/15">
                    <input
                      onChange={handleSearchChange}
                      onFocus={() => searchQuery.trim() && setShowSearchResults(true)}
                      value={searchQuery}
                      type="search"
                      name="search"
                      id="search"
                      placeholder="I am shopping for..."
                      autoComplete="off"
                      className="w-full min-w-0 border-0 bg-white py-2.5 pl-4 pr-11 text-custom-sm font-medium text-ink outline-none placeholder:text-dark-5"
                    />

                    <button
                      type="submit"
                      id="search-btn"
                      aria-label="Search"
                      className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center justify-center text-ink transition-colors hover:text-green-600"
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
                          d="M17.2687 15.6656L12.6281 11.8969C14.5406 9.28123 14.3437 5.5406 11.9531 3.1781C10.6875 1.91248 8.99995 1.20935 7.19995 1.20935C5.39995 1.20935 3.71245 1.91248 2.44683 3.1781C-0.168799 5.79373 -0.168799 10.0687 2.44683 12.6844C3.71245 13.95 5.39995 14.6531 7.19995 14.6531C8.91558 14.6531 10.5187 14.0062 11.7843 12.8531L16.4812 16.65C16.5937 16.7344 16.7343 16.7906 16.875 16.7906C17.0718 16.7906 17.2406 16.7062 17.3531 16.5656C17.5781 16.2844 17.55 15.8906 17.2687 15.6656ZM7.19995 13.3875C5.73745 13.3875 4.38745 12.825 3.34683 11.7844C1.20933 9.64685 1.20933 6.18748 3.34683 4.0781C4.38745 3.03748 5.73745 2.47498 7.19995 2.47498C8.66245 2.47498 10.0125 3.03748 11.0531 4.0781C13.1906 6.2156 13.1906 9.67498 11.0531 11.7844C10.0406 12.825 8.66245 13.3875 7.19995 13.3875Z"
                          fill=""
                        />
                      </svg>
                    </button>
                  </div>
                </div>

                {showSearchResults && searchResults.length > 0 && (
                  <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-[100001] max-h-[400px] overflow-y-auto rounded-none border-2 border-ink bg-white shadow-brutal">
                    <div className="p-2">
                      {searchResults.map((product) => (
                        <div
                          key={product.id}
                          onClick={() => handleProductClick(product.id)}
                          className="flex cursor-pointer items-center gap-3 rounded-none p-2 transition-colors hover:bg-cream"
                        >
                          <div className="relative h-12 w-12 shrink-0">
                            <Image
                              src={product.img}
                              alt={product.title}
                              fill
                              className="rounded-none object-cover"
                              sizes="48px"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium text-ink">
                              {product.title}
                            </p>
                            <p className="truncate text-xs text-dark-4">
                              ₹{product.discountedPrice.toLocaleString("en-IN")}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* <!-- header top right --> */}
          <div className="flex w-full lg:w-auto items-center gap-7.5">
            <div className="hidden xl:flex items-center gap-3.5">
            </div>

            <div className="flex items-center gap-5">
              {cartButton}
              {menuToggleButton("xl:hidden")}
            </div>
          </div>
        </div>
        {/* <!-- header top end --> */}
      </div>

      <div className="relative hidden border-t-2 border-ink/15 lg:block xl:static">
        <div className="mx-auto max-w-[1170px] px-4 sm:px-7.5 xl:px-0">
          <div className="flex items-center justify-between">
            {/* <!--=== Main Nav Start ===--> */}
            <div
              className={`absolute left-4 right-4 top-full z-[10000] h-0 w-auto max-w-[calc(100%-2rem)] items-center justify-between invisible lg:flex xl:static xl:left-auto xl:right-auto xl:z-auto xl:h-auto xl:max-w-none xl:visible ${
                navigationOpen &&
                "lg:!visible lg:!h-auto lg:max-h-[min(70vh,400px)] lg:overflow-y-auto lg:rounded-none lg:border-2 lg:border-ink lg:bg-white lg:p-5 lg:shadow-brutal"
              }`}
            >
              {navigationMenu(() => setNavigationOpen(false), "desktop")}
            </div>
            {/* // <!--=== Main Nav End ===--> */}

            {/* // <!--=== Nav Right Start ===--> */}
            <div className="hidden xl:block">
              <ul className="flex items-center gap-5.5">
                <li className="py-4">
                </li>

                <li className="py-4">
                  <Link
                    href="/wishlist"
                    className="flex items-center gap-1.5 rounded-none border-2 border-transparent px-3 py-1.5 font-semibold text-custom-sm text-ink transition-all duration-150 hover:border-ink hover:bg-white hover:shadow-brutal-sm"
                  >
                    <svg
                      className="fill-current"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M5.97441 12.6073L6.43872 12.0183L5.97441 12.6073ZM7.99992 3.66709L7.45955 4.18719C7.60094 4.33408 7.79604 4.41709 7.99992 4.41709C8.2038 4.41709 8.3989 4.33408 8.54028 4.18719L7.99992 3.66709ZM10.0254 12.6073L10.4897 13.1962L10.0254 12.6073ZM6.43872 12.0183C5.41345 11.21 4.33627 10.4524 3.47904 9.48717C2.64752 8.55085 2.08325 7.47831 2.08325 6.0914H0.583252C0.583252 7.94644 1.3588 9.35867 2.35747 10.4832C3.33043 11.5788 4.57383 12.4582 5.51009 13.1962L6.43872 12.0183ZM2.08325 6.0914C2.08325 4.75102 2.84027 3.63995 3.85342 3.17683C4.81929 2.73533 6.15155 2.82823 7.45955 4.18719L8.54028 3.14699C6.84839 1.38917 4.84732 1.07324 3.22983 1.8126C1.65962 2.53035 0.583252 4.18982 0.583252 6.0914H2.08325ZM5.51009 13.1962C5.84928 13.4636 6.22932 13.7618 6.61834 13.9891C7.00711 14.2163 7.47619 14.4167 7.99992 14.4167V12.9167C7.85698 12.9167 7.65939 12.8601 7.37512 12.694C7.0911 12.5281 6.79171 12.2965 6.43872 12.0183L5.51009 13.1962ZM10.4897 13.1962C11.426 12.4582 12.6694 11.5788 13.6424 10.4832C14.641 9.35867 15.4166 7.94644 15.4166 6.0914H13.9166C13.9166 7.47831 13.3523 8.55085 12.5208 9.48717C11.6636 10.4524 10.5864 11.21 9.56112 12.0183L10.4897 13.1962ZM15.4166 6.0914C15.4166 4.18982 14.3402 2.53035 12.77 1.8126C11.1525 1.07324 9.15145 1.38917 7.45955 3.14699L8.54028 4.18719C9.84828 2.82823 11.1805 2.73533 12.1464 3.17683C13.1596 3.63995 13.9166 4.75102 13.9166 6.0914H15.4166ZM9.56112 12.0183C9.20813 12.2965 8.90874 12.5281 8.62471 12.694C8.34044 12.8601 8.14285 12.9167 7.99992 12.9167V14.4167C8.52365 14.4167 8.99273 14.2163 9.3815 13.9891C9.77052 13.7618 10.1506 13.4636 10.4897 13.1962L9.56112 12.0183Z"
                        fill=""
                      />
                    </svg>
                    Wishlist
                  </Link>
                </li>
              </ul>
            </div>
            {/* <!--=== Nav Right End ===--> */}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
