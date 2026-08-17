import React from "react";
import Cart from "@/components/Cart";
import { pageSeo } from "@/config/seo";
import type { Metadata } from "next";

export const metadata: Metadata = pageSeo.cart;

const CartPage = () => {
  return <Cart />;
};

export default CartPage;
