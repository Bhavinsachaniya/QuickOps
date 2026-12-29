"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/atoms/Button";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import MarketingLayout from "./(marketing)/layout";
import styles from "./status-page.module.css";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <MarketingLayout>
      <section className={styles.section} aria-labelledby="error-heading">
        <div className={styles.container}>
          <p className={styles.eyebrow}>Unexpected Error</p>
          <h1 id="error-heading" className={styles.heading}>
            Something went wrong.
          </h1>
          <p className={styles.copy}>
            We ran into an unexpected issue while rendering this page. You can try again or return
            to the QuickOps home page.
          </p>
          <div className={styles.actions}>
            <Button type="button" size="xl" onClick={() => reset()}>
              Try again
            </Button>
            <ButtonLink href="/" size="xl" variant="secondary">
              Back to home
            </ButtonLink>
          </div>
        </div>
      </section>
      <SectionDivider />
    </MarketingLayout>
  );
}
