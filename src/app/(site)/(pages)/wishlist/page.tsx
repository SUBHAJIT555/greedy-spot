import React from "react";
import { Wishlist } from "@/components/Wishlist";
import { pageSeo } from "@/config/seo";
import type { Metadata } from "next";

export const metadata: Metadata = pageSeo.wishlist;

const WishlistPage = () => {
  return <Wishlist />;
};

export default WishlistPage;
