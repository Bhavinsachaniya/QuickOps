import type { ReactNode } from "react";
import { SkipLink } from "@/components/atoms/SkipLink";
import { MarketingNavbar } from "@/features/marketing/components/MarketingNavbar";
import { MarketingFooter } from "@/features/marketing/components/MarketingFooter";
import styles from "./layout.module.css";

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.site}>
      <SkipLink />
      <MarketingNavbar />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <MarketingFooter />
    </div>
  );
}

