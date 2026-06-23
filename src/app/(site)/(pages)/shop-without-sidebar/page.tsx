import React from "react";
import ShopWithoutSidebar from "@/components/ShopWithoutSidebar";
import { getSiteNumber } from "@/lib/siteConfig";
import { selectProducts } from "@/lib/productSelector";
import { siteConfig } from "@/config/site";
import { Metadata } from "next";

const { brand } = siteConfig;

export const metadata: Metadata = {
  title: "Shop",
  description: `Shop electronics, books, stationery, and garments at ${brand.name}. Honest prices, fast delivery across India.`,
};

const ShopWithoutSidebarPage = () => {
  const siteNumber = getSiteNumber();
  const products = selectProducts(siteNumber);

  return (
    <main>
      <ShopWithoutSidebar products={products} />
    </main>
  );
};

export default ShopWithoutSidebarPage;
