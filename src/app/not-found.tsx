import Link from "next/link";
import { BrandLogo } from "@/components/atoms/BrandLogo";
import { ButtonLink } from "@/components/atoms/Button";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <Link href="/" className={styles.logo} aria-label="QuickOps Home">
          <BrandLogo width={160} />
        </Link>
        <p className={styles.code}>404 — Page not found</p>
        <h1 className={styles.title}>We couldn&apos;t find that page.</h1>
        <p className={styles.description}>
          The page you are looking for may have been moved, renamed, or no longer exists.
        </p>
        <ButtonLink href="/" variant="primary">
          Return home
        </ButtonLink>
      </div>
    </main>
  );
}
