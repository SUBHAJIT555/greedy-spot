import React from "react";
import Checkout from "@/components/Checkout";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout | Greedy Spot",
  description:
    "Complete your quote request at Greedy Spot. Secure checkout for your order.",
};

const CheckoutPage = () => {
  return <Checkout />;
};

export default CheckoutPage;
