import Contact from "@/components/Contact";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Greedy Spot",
  description:
    "Get in touch with Greedy Spot. We are here to help with your orders and questions.",
};

const ContactPage = () => {
  return <Contact />;
};

export default ContactPage;
