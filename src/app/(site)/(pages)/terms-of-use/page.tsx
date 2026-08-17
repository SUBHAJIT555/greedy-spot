import TermsOfUse from "@/components/TermsOfUse";
import { pageSeo } from "@/config/seo";
import type { Metadata } from "next";

export const metadata: Metadata = pageSeo.terms;

const TermsOfUsePage = () => {
  return (
    <main>
      <TermsOfUse />
    </main>
  );
};

export default TermsOfUsePage;
