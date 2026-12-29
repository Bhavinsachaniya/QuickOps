import Link from "next/link";
import { ButtonLink } from "@/components/atoms/Button";
import { BrandLogo } from "@/components/atoms/BrandLogo";
import styles from "./MarketingNavbar.module.css";

const links = [
  ["Services", "/#services"],
  ["Our work", "/#work"],
  ["How we work", "/#process"],
  ["About us", "/#about"],
] as const;

export function MarketingNavbar() {
  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        <Link className={styles.logo} href="/" aria-label="QuickOps Home">
          <BrandLogo />
        </Link>
        <nav className={styles.desktopNav} aria-label="Primary navigation">
          {links.map(([label, href]) => (
            <Link key={label} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className={styles.navActions}>
          <span className={styles.ctaWrap}>
            <ButtonLink href="/contact?source=navbar" variant="secondary">
              Get in touch
            </ButtonLink>
          </span>
        </div>
      </div>
    </header>
  );
}

