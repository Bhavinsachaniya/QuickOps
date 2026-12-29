import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactPageContent } from "@/features/marketing/contact";
import styles from "@/features/marketing/contact/ContactPageContent.module.css";

export const metadata: Metadata = {
  title: "Contact — QuickOps | Technology Consulting & Digital Engineering",
  description:
    "Share your project goals and timeline or book a QuickOps Discovery Call with our engineering leads.",
};

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.loadingSkeleton}>
              Loading project scoping form…
            </div>
          </div>
        </section>
      }
    >
      <ContactPageContent />
    </Suspense>
  );
}
