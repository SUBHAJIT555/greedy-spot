import About from "@/components/About";
import { pageSeo } from "@/config/seo";
import type { Metadata } from "next";

export const metadata: Metadata = pageSeo.about;

const AboutPage = () => {
  return <About />;
};

export default AboutPage;
