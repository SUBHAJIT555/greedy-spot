import ShopWithSidebar from "@/components/ShopWithSidebar";
import { getSiteNumber } from "@/lib/siteConfig";
import { selectProducts } from "@/lib/productSelector";
import { pageSeo } from "@/config/seo";
import type { Metadata } from "next";

export const metadata: Metadata = pageSeo.shop;

const ShopWithSidebarPage = () => {
  const siteNumber = getSiteNumber();
  const products = selectProducts(siteNumber);

  return <ShopWithSidebar products={products} />;
};

export default ShopWithSidebarPage;
