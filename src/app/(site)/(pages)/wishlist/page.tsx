import React from "react";
import { Wishlist } from "@/components/Wishlist";
import { siteConfig } from "@/config/site";
import { Metadata } from "next";

const { brand } = siteConfig;

export const metadata: Metadata = {
  title: "Wishlist",
  description: `Your wishlist at ${brand.name}. Save items and buy when you are ready.`,
};

const WishlistPage = () => {
  return <Wishlist />;
};

export default WishlistPage;
