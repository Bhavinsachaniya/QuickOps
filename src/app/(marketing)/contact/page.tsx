import type { Metadata } from "next";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import { PageHero } from "@/features/marketing/components/PageHero";
import { ContactForm } from "@/features/marketing/components/ContactForm";
import { FaqSection } from "@/features/marketing/sections/FaqSection";
import { contactDetails } from "@/features/marketing/data/navigation";
import styles from "@/features/marketing/styles/subpage.module.css";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Start a project conversation with QuickOps. Share your business goals, schedule a consultation, or reach our team directly.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Contact QuickOps"
        title="Let's discuss your next digital product or initiative."
        description="Share your goals, timeline, and technical challenges. We will respond within one business day to schedule a focused discovery call."
      />
      <SectionDivider />

      <section className={styles.section} aria-labelledby="contact-form-heading">
        <div className={styles.container}>
          <div className={styles.detailLayout}>
            <div>
              <span className={styles.eyebrow}>Project Brief</span>
              <h2
                id="contact-form-heading"
                style={{ fontSize: "clamp(24px, 3vw, 34px)", marginBottom: "22px", letterSpacing: "-0.03em" }}
              >
                Tell us what you&apos;re building
              </h2>
              <ContactForm />
            </div>

            <aside style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div className={styles.panel}>
                <h3>Direct channels</h3>
                <p style={{ marginBottom: "8px" }}>
                  <a href={`mailto:${contactDetails.primaryEmail}`}>{contactDetails.primaryEmail}</a>
                </p>
                <p style={{ marginBottom: "8px" }}>
                  <a href={`mailto:${contactDetails.secondaryEmail}`}>{contactDetails.secondaryEmail}</a>
                </p>
                <p style={{ marginBottom: "8px" }}>
                  <a href={contactDetails.phoneHref}>{contactDetails.phoneDisplay}</a>
                </p>
                <p style={{ marginBottom: 0 }}>{contactDetails.location}</p>
              </div>

              <div className={styles.panel}>
                <h3>Prefer to pick a time?</h3>
                <p style={{ marginBottom: "16px" }}>
                  Book a 30-minute introductory consulting call directly on our calendar.
                </p>
                <a
                  href={contactDetails.calendlyHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.backLink}
                >
                  Schedule a meeting on Calendly →
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
      <SectionDivider />

      <FaqSection />
      <SectionDivider />
    </>
  );
}
