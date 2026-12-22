import type { ReactNode } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/atoms/BrandLogo";

export function AuthenticationLayout({ children }: { children: ReactNode }) {
  return <div className="auth-shell"><div className="auth-panel"><Link className="brand" href="/" aria-label="QuickOps Home"><BrandLogo /></Link><div className="auth-card">{children}</div><p className="auth-bottom">A clean foundation for your next project.</p></div><div className="auth-aside"><div><span className="eyebrow">ATOMIC DESIGN</span><h2>Build from the smallest pieces up.</h2><p>Reusable elements. Composed screens. A structure that grows with your app.</p></div></div></div>;
}
