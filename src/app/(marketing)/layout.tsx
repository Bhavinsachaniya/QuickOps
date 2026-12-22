import type { ReactNode } from "react";
import { MarketingNavbar } from "@/features/marketing/components/MarketingNavbar";
import { MarketingFooter } from "@/features/marketing/components/MarketingFooter";
import styles from "./layout.module.css";

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.site}>
      <MarketingNavbar />
      <main>{children}</main>
      <MarketingFooter />
    </div>
  );
}

