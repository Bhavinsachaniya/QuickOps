"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { useEffect, useRef } from "react";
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
  const ref = useButtonHover<HTMLButtonElement>();
  return (
    <button
      ref={ref}
      className={`${styles.button} ${styles[variant]} ${styles[resolvedSize]} ${className}`.trim()}
      {...props}
    >
      <ButtonContent>{children}</ButtonContent>
      <ButtonOutline />
    </button>
  );
}

function useButtonHover<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let disposed = false;
    let unbind = () => {};
    import("jquery").then(({ default: $ }) => {
      if (disposed) return;
      const button = $(element);
      button.on("mouseenter.quickopsButton focusin.quickopsButton", () =>
        button.addClass(styles.hovered),
      );
      button.on("mouseleave.quickopsButton focusout.quickopsButton", () =>
        button.removeClass(styles.hovered),
      );
      unbind = () => button.off(".quickopsButton");
    });
    return () => {
      disposed = true;
      unbind();
    };
  }, []);
  return ref;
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

function isNativeAnchorHref(href: string) {
  return /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(href);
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
  const ref = useButtonHover<HTMLAnchorElement>();
  const classes = `${styles.button} ${styles[variant]} ${styles[resolvedSize]} ${className}`.trim();

  if (isNativeAnchorHref(href)) {
    return (
      <a ref={ref} href={href} className={classes}>
        <ButtonContent>{children}</ButtonContent>
        <ButtonOutline />
      </a>
    );
  }

  return (
    <Link ref={ref} href={href} className={classes}>
      <ButtonContent>{children}</ButtonContent>
      <ButtonOutline />
    </Link>
  );
}
