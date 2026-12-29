import type { Metadata } from "next";
import { ButtonLink } from "@/components/atoms/Button";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import { MarketingNavbar } from "@/features/marketing/components/MarketingNavbar";
import { MarketingFooter } from "@/features/marketing/components/MarketingFooter";
import layoutStyles from "@/app/(marketing)/layout.module.css";
import styles from "@/features/marketing/styles/subpage.module.css";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested QuickOps page could not be found.",
};

export default function NotFound() {
  return (
    <div className={layoutStyles.site}>
      <MarketingNavbar />
      <main>
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.notFoundBox}>
              <span className={styles.notFoundCode}>404 — Page not found</span>
              <h1 style={{ fontSize: "clamp(32px, 4vw, 48px)", marginBottom: "16px", letterSpacing: "-0.03em" }}>
                We couldn&apos;t find that page.
              </h1>
              <p style={{ fontSize: "16px", lineHeight: 1.65, color: "#555", marginBottom: "28px" }}>
                The link may have moved or the URL may be mistyped. Explore our services, case
                studies, or return to the homepage.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
                <ButtonLink href="/" size="xl">
                  Back to home
                </ButtonLink>
                <ButtonLink href="/services" size="xl" variant="secondary">
                  Explore services
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>
        <SectionDivider />
      </main>
      <MarketingFooter />
    </div>
  );
}
