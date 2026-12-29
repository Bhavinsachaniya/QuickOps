import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Button.module.css";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
  size?: "md" | "xl";
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: Props) {
  const resolvedSize = variant === "primary" ? "xl" : size;
  return (
    <button
      className={`${styles.button} ${styles[variant]} ${styles[resolvedSize]} ${className}`.trim()}
      {...props}
    >
      <ButtonContent>{children}</ButtonContent>
      <ButtonOutline />
    </button>
  );
}

function ButtonOutline() {
  return (
    <span className={styles.outline} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

function ButtonContent({ children }: { children: ReactNode }) {
  return (
    <>
      <span className={styles.leftCorners} aria-hidden="true">
        <Image
          src="/buttons/primary-xl-top-left.svg"
          width={11}
          height={11}
          alt=""
        />
        <Image
          src="/buttons/primary-xl-bottom-left.svg"
          width={11}
          height={11}
          alt=""
        />
      </span>
      <span className={styles.face}>
        <span className={styles.label}>{children}</span>
      </span>
      <span className={styles.rightCorners} aria-hidden="true">
        <Image
          src="/buttons/primary-xl-top-right.svg"
          width={11}
          height={11}
          alt=""
        />
        <Image
          src="/buttons/primary-xl-bottom-right.svg"
          width={11}
          height={11}
          alt=""
        />
      </span>
    </>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  size?: "md" | "xl";
  className?: string;
}) {
  const resolvedSize = variant === "primary" ? "xl" : size;
  return (
    <Link
      href={href}
      className={`${styles.button} ${styles[variant]} ${styles[resolvedSize]} ${className}`.trim()}
    >
      <ButtonContent>{children}</ButtonContent>
      <ButtonOutline />
    </Link>
  );
}
