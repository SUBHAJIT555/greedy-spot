import React from "react";
import { Wishlist } from "@/components/Wishlist";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wishlist | Greedy Spot",
  description:
    "Your wishlist at Greedy Spot. Save items and buy when you are ready.",
};

const WishlistPage = () => {
  return <Wishlist />;
};

export default WishlistPage;
