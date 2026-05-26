import React from "react";
import Cart from "@/components/Cart";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your Cart | Greedy Spot",
  description:
    "View your cart at Greedy Spot. Review items and proceed to secure checkout.",
};

const CartPage = () => {
  return <Cart />;
};

export default CartPage;
