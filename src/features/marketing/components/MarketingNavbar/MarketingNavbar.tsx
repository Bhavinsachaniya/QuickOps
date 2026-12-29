import { ButtonLink } from "@/components/atoms/Button";
import { BrandLogo } from "@/components/atoms/BrandLogo";
import { Container } from "@/components/layout/Container";
import styles from "./MarketingNavbar.module.css";

const links = [
  ["Services", "#services"],
  ["Our work", "#work"],
  ["How we work", "#process"],
  ["About us", "#about"],
] as const;

export function MarketingNavbar() {
  return (
    <header className={styles.navbar}>
      <Container className={styles.inner}>
        <a className={styles.logo} href="#top" aria-label="QuickOps Home">
          <BrandLogo />
        </a>
        <nav className={styles.desktopNav} aria-label="Primary navigation">
          {links.map(([label, href]) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className={styles.navActions}>
          <span className={styles.ctaWrap}>
            <ButtonLink href="#contact" variant="secondary">
              Get in touch
            </ButtonLink>
          </span>
        </div>
      </Container>
    </header>
  );
}

