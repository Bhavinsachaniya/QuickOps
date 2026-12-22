import type { Metadata } from "next";
import Link from "next/link";
import { Typography } from "@/components/atoms/Typography";
import { LoginForm } from "@/features/auth/components/LoginForm";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Sign in — QuickOps",
  description: "Sign in to your QuickOps workspace.",
};

export default function LoginPage() {
  return (
    <>
      <span className={styles.eyebrow}>WELCOME BACK</span>
      <Typography as="h1" className={styles.heading}>
        Sign in to QuickOps
      </Typography>
      <Typography tone="muted" className={styles.subtitle}>
        This demo form shows how molecules compose a page.
      </Typography>
      <LoginForm />
      <Link className={styles.backLink} href="/">
        ← Back to home
      </Link>
    </>
  );
}

