import type { ReactNode } from "react";
import { MarketingNavbar } from "@/components/organisms/marketing/MarketingNavbar";
import { MarketingFooter } from "@/components/organisms/marketing/MarketingFooter";
import styles from "@/components/organisms/marketing/Marketing.module.css";

export function MarketingLayout({ children }: { children: ReactNode }) {
  return <div className={styles.site}><MarketingNavbar /><main>{children}</main><MarketingFooter /></div>;
}
