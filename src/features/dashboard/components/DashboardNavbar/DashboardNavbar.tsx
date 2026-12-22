import Link from "next/link";
import { BrandLogo } from "@/components/atoms/BrandLogo";
import { AvatarGroup } from "@/components/molecules/AvatarGroup";
import styles from "./DashboardNavbar.module.css";

export function DashboardNavbar() {
  return (
    <header className={styles.navbar}>
      <Link className={styles.brand} href="/" aria-label="QuickOps Home">
        <BrandLogo />
      </Link>
      <div className={styles.navbarRight}>
        <span className={styles.teamLabel}>Your team</span>
        <span className={styles.avatarGroupWrap}>
          <AvatarGroup names={["Alex Kim", "Sam Lee", "Jordan Ray"]} />
        </span>
        <Link className={styles.accountLink} href="/login">
          Account →
        </Link>
      </div>
    </header>
  );
}

