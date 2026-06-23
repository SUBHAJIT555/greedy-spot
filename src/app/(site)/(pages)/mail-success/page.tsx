import React from "react";
import MailSuccess from "@/components/MailSuccess";
import { siteConfig } from "@/config/site";
import { Metadata } from "next";

const { brand } = siteConfig;

export const metadata: Metadata = {
  title: "Message Sent",
  description: `Thank you for contacting ${brand.name}. We will get back to you soon.`,
};

const MailSuccessPage = () => {
  return (
    <main>
      <MailSuccess />
    </main>
  );
};

export default MailSuccessPage;
