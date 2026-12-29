import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import {
  ArrowSquareOut,
  Clock,
  EnvelopeSimple,
  MapPin,
  Phone,
} from "@phosphor-icons/react/dist/ssr";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import { CalendlyBookingTrigger } from "@/features/marketing/components/CalendlyModal";
import { CopyEmailButton } from "@/features/marketing/components/CopyEmailButton";
import { ProjectInquiryForm } from "@/features/marketing/components/ProjectInquiryForm";
import {
  CALENDLY_URL,
  CONTACT_EMAIL,
  CONTACT_LOCATION,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  CONTACT_RESPONSE_SLA,
} from "@/features/marketing/config/contact";
import styles from "./ContactPage.module.css";

export const metadata: Metadata = {
  title: "Contact — QuickOps",
  description:
    "Start a project with QuickOps, schedule a discovery consultation, or reach our engineering team directly.",
};

function CardCorners() {
  return (
    <>
      <Image
        className={`${styles.corner} ${styles.cornerTopLeft}`}
        src="/buttons/primary-xl-top-left.svg"
        width={11}
        height={11}
        alt=""
        aria-hidden="true"
      />
      <Image
        className={`${styles.corner} ${styles.cornerTopRight}`}
        src="/buttons/primary-xl-top-right.svg"
        width={11}
        height={11}
        alt=""
        aria-hidden="true"
      />
      <Image
        className={`${styles.corner} ${styles.cornerBottomLeft}`}
        src="/buttons/primary-xl-bottom-left.svg"
        width={11}
        height={11}
        alt=""
        aria-hidden="true"
      />
      <Image
        className={`${styles.corner} ${styles.cornerBottomRight}`}
        src="/buttons/primary-xl-bottom-right.svg"
        width={11}
        height={11}
        alt=""
        aria-hidden="true"
      />
    </>
  );
}

function InquiryFormFallback() {
  return (
    <div className={styles.formLoading} aria-busy="true">
      <p>Loading inquiry form...</p>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <section className={styles.section} aria-labelledby="contact-heading">
        <div className={styles.container}>
          <header className={styles.header}>
            <p className={styles.eyebrow}>Start a conversation</p>
            <h1 id="contact-heading">Tell us about your project.</h1>
            <p className={styles.lead}>
              Share your goals, timeline, or technical challenges. Whether you need a
              defined product build, a dedicated engineering squad, or a long-term
              technology partner, we&apos;ll help you chart the right path.
            </p>
            <div className={styles.slaPill}>
              <Clock size={16} aria-hidden="true" />
              <span>Typical response: {CONTACT_RESPONSE_SLA}</span>
            </div>
          </header>

          <div className={styles.grid}>
            <div className={styles.formCard}>
              <CardCorners />
              <Suspense fallback={<InquiryFormFallback />}>
                <ProjectInquiryForm />
              </Suspense>
            </div>

            <aside className={styles.sidebar} aria-label="Direct contact options">
              <div className={styles.sideCard}>
                <span className={styles.cardEyebrow}>Prefer a live conversation?</span>
                <h2>Book a 30-minute discovery call</h2>
                <p>
                  Walk through your roadmap, architecture, or staffing needs directly
                  with a QuickOps technical lead.
                </p>
                <div className={styles.bookingActions}>
                  <CalendlyBookingTrigger
                    label="Schedule a consultation"
                    variant="secondary"
                    size="md"
                  />
                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.externalLink}
                  >
                    <span>Open Calendly in a new tab</span>
                    <ArrowSquareOut size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className={styles.sideCard}>
                <span className={styles.cardEyebrow}>Direct contact</span>
                <h2>Reach our team directly</h2>
                <p>
                  Sending an RFP or prefer your own inbox? Copy our email address or
                  call us during business hours.
                </p>

                <ul className={styles.contactList}>
                  <li className={styles.contactItem}>
                    <span className={styles.contactIcon} aria-hidden="true">
                      <EnvelopeSimple size={18} />
                    </span>
                    <div className={styles.contactDetails}>
                      <span className={styles.contactLabel}>Email</span>
                      <a
                        className={styles.contactValue}
                        href={`mailto:${CONTACT_EMAIL}`}
                      >
                        {CONTACT_EMAIL}
                      </a>
                      <div className={styles.emailTools}>
                        <CopyEmailButton
                          email={CONTACT_EMAIL}
                          label="Copy email"
                        />
                        <a
                          className={styles.inlineLink}
                          href={`mailto:${CONTACT_EMAIL}`}
                        >
                          Open in email app
                        </a>
                      </div>
                    </div>
                  </li>

                  <li className={styles.contactItem}>
                    <span className={styles.contactIcon} aria-hidden="true">
                      <Phone size={18} />
                    </span>
                    <div className={styles.contactDetails}>
                      <span className={styles.contactLabel}>Phone</span>
                      <a
                        className={styles.contactValue}
                        href={CONTACT_PHONE_HREF}
                      >
                        {CONTACT_PHONE_DISPLAY}
                      </a>
                      <span className={styles.contactSubtext}>
                        Mon–Fri, 10:00–19:00 IST
                      </span>
                    </div>
                  </li>

                  <li className={styles.contactItem}>
                    <span className={styles.contactIcon} aria-hidden="true">
                      <MapPin size={18} />
                    </span>
                    <div className={styles.contactDetails}>
                      <span className={styles.contactLabel}>Studio</span>
                      <span className={styles.contactValue}>{CONTACT_LOCATION}</span>
                      <span className={styles.contactSubtext}>
                        Working with clients globally
                      </span>
                    </div>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
      <SectionDivider />
    </>
  );
}
