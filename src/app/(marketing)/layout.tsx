import type { ReactNode } from "react";
import { MarketingNavbar } from "@/features/marketing/components/MarketingNavbar";
import { MarketingFooter } from "@/features/marketing/components/MarketingFooter";
import { InquiryProvider } from "@/features/marketing/context";
import styles from "./layout.module.css";

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <InquiryProvider>
      <div className={styles.site}>
        <MarketingNavbar />
        <main>{children}</main>
        <MarketingFooter />
      </div>
    </InquiryProvider>
  );
}

