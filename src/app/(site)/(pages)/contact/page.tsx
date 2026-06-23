import Contact from "@/components/Contact";
import { siteConfig } from "@/config/site";
import { Metadata } from "next";

const { brand } = siteConfig;

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${brand.name}. We are here to help with your orders and questions at ${brand.email.general}.`,
};

const ContactPage = () => {
  return <Contact />;
};

export default ContactPage;
