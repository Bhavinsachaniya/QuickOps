import type { ReactNode } from "react";
import { DashboardFooter } from "@/features/dashboard/components/DashboardFooter";
import { DashboardNavbar } from "@/features/dashboard/components/DashboardNavbar";
import { DashboardSidebar } from "@/features/dashboard/components/DashboardSidebar";
import styles from "./layout.module.css";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.dashboardShell}>
      <DashboardNavbar />
      <div className={styles.dashboardRow}>
        <DashboardSidebar />
        <main className={styles.dashboardMain}>{children}</main>
      </div>
      <DashboardFooter />
    </div>
  );
}

