import Link from "next/link";
import { Icon } from "@/components/atoms/Icon";
import styles from "./DashboardSidebar.module.css";

export function DashboardSidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.caption}>WORKSPACE</div>
      <nav aria-label="Main navigation">
        <Link className={`${styles.sideLink} ${styles.sideLinkActive}`} href="/">
          <Icon name="grid" size={18} /> Overview
        </Link>
        <Link className={styles.sideLink} href="/#products">
          <Icon name="box" size={18} /> Products
        </Link>
        <Link className={styles.sideLink} href="/login">
          <Icon name="settings" size={18} /> Account
        </Link>
      </nav>
      <div className={styles.note}>
        <strong>Build with clarity.</strong>
        <span>Atoms to pages, all in one starter.</span>
      </div>
    </aside>
  );
}

