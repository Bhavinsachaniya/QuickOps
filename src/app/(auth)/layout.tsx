import type { ReactNode } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/atoms/BrandLogo";
import styles from "./layout.module.css";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.authShell}>
      <div className={styles.authPanel}>
        <Link className={styles.brand} href="/" aria-label="QuickOps Home">
          <BrandLogo />
        </Link>
        <div className={styles.authCard}>{children}</div>
        <p className={styles.authBottom}>A clean foundation for your next project.</p>
      </div>
      <div className={styles.authAside}>
        <div>
          <span className={styles.eyebrow}>ATOMIC DESIGN</span>
          <h2>Build from the smallest pieces up.</h2>
          <p>Reusable elements. Composed screens. A structure that grows with your app.</p>
        </div>
      </div>
    </div>
  );
}

