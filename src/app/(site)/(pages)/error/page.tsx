import React from "react";
import Error from "@/components/Error";
import { siteConfig } from "@/config/site";
import { Metadata } from "next";

const { brand } = siteConfig;

export const metadata: Metadata = {
  title: "Something Went Wrong",
  description: `An error occurred. Please try again or contact ${brand.name} at ${brand.email.general}.`,
};

const ErrorPage = () => {
  return (
    <main>
      <Error />
    </main>
  );
};

export default ErrorPage;
