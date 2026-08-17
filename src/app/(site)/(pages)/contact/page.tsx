import Contact from "@/components/Contact";
import { pageSeo } from "@/config/seo";
import type { Metadata } from "next";

export const metadata: Metadata = pageSeo.contact;

const ContactPage = () => {
  return <Contact />;
};

export default ContactPage;
