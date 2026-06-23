import React from "react";
import Cart from "@/components/Cart";
import { siteConfig } from "@/config/site";
import { Metadata } from "next";

const { brand } = siteConfig;

export const metadata: Metadata = {
  title: "Your Cart",
  description: `View your cart at ${brand.name}. Review items and proceed to secure checkout.`,
};

const CartPage = () => {
  return <Cart />;
};

export default CartPage;
