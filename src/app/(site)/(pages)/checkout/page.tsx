import React from "react";
import Checkout from "@/components/Checkout";
import { siteConfig } from "@/config/site";
import { Metadata } from "next";

const { brand } = siteConfig;

export const metadata: Metadata = {
  title: "Checkout",
  description: `Complete your quote request at ${brand.name}. Secure checkout for your order.`,
};

const CheckoutPage = () => {
  return <Checkout />;
};

export default CheckoutPage;
