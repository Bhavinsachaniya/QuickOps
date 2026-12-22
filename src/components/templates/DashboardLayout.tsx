import type { ReactNode } from "react";
import { Footer } from "@/components/organisms/Footer";
import { Navbar } from "@/components/organisms/Navbar";
import { Sidebar } from "@/components/organisms/Sidebar";

export function DashboardLayout({ children }: { children: ReactNode }) {
  return <div className="dashboard-shell"><Navbar /><div className="dashboard-row"><Sidebar /><main className="dashboard-main">{children}</main></div><Footer /></div>;
}
