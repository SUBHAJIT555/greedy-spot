import React from "react";
import Checkout from "@/components/Checkout";
import { pageSeo } from "@/config/seo";
import type { Metadata } from "next";

export const metadata: Metadata = pageSeo.checkout;

const CheckoutPage = () => {
  return <Checkout />;
};

export default CheckoutPage;
