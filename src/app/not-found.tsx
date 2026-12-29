import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/atoms/Button";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import MarketingLayout from "./(marketing)/layout";
import styles from "./status-page.module.css";

export const metadata: Metadata = {
  title: "Page Not Found — QuickOps",
  description:
    "The page you requested could not be found. Explore QuickOps services, work, engagement models, or get in touch.",
};

const recoveryLinks = [
  {
    label: "Home",
    href: "/",
    description: "Return to the QuickOps overview and capabilities.",
  },
  {
    label: "Services",
    href: "/#services",
    description: "Product strategy, design, engineering, AI, and cloud solutions.",
  },
  {
    label: "Our work",
    href: "/#work",
    description: "Explore digital products built around real business needs.",
  },
  {
    label: "Engagement models",
    href: "/#engagement",
    description: "See flexible ways to partner with our engineering teams.",
  },
  {
    label: "Contact",
    href: "#contact",
    description: "Share your project goals or schedule a meeting with us.",
  },
] as const;

export default function NotFound() {
  return (
    <MarketingLayout>
      <section className={styles.section} aria-labelledby="not-found-heading">
        <div className={styles.container}>
          <p className={styles.eyebrow}>Error 404</p>
          <h1 id="not-found-heading" className={styles.heading}>
            Page not found.
          </h1>
          <p className={styles.copy}>
            The link you followed may be outdated or the page may have moved. Use the links below to
            return to QuickOps.
          </p>
          <div className={styles.actions}>
            <ButtonLink href="/" size="xl">
              Back to home
            </ButtonLink>
            <ButtonLink href="#contact" size="xl" variant="secondary">
              Contact us
            </ButtonLink>
          </div>
          <nav className={styles.recoveryBlock} aria-label="QuickOps recovery links">
            <h2 className={styles.recoveryHeading}>Where to next</h2>
            <div className={styles.recoveryGrid}>
              {recoveryLinks.map((item) =>
                item.href.startsWith("#") ? (
                  <a key={item.label} href={item.href} className={styles.recoveryCard}>
                    <span className={styles.recoveryTitle}>{item.label}</span>
                    <p className={styles.recoveryDescription}>{item.description}</p>
                  </a>
                ) : (
                  <Link key={item.label} href={item.href} className={styles.recoveryCard}>
                    <span className={styles.recoveryTitle}>{item.label}</span>
                    <p className={styles.recoveryDescription}>{item.description}</p>
                  </Link>
                ),
              )}
            </div>
          </nav>
        </div>
      </section>
      <SectionDivider />
    </MarketingLayout>
  );
}
