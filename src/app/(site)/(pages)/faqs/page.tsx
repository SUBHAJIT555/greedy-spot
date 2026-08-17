import FAQs from "@/components/FAQs";
import { pageSeo } from "@/config/seo";
import type { Metadata } from "next";

export const metadata: Metadata = pageSeo.faqs;

const FAQsPage = () => {
  return <FAQs />;
};

export default FAQsPage;
