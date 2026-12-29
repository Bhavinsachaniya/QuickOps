import type { AnchorHTMLAttributes, ReactNode } from "react";
import styles from "./SkipLink.module.css";

export type SkipLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href?: string;
  children?: ReactNode;
};

export function SkipLink({
  href = "#main-content",
  children = "Skip to main content",
  className = "",
  ...props
}: SkipLinkProps) {
  return (
    <a
      href={href}
      className={`${styles.skipLink} ${className}`.trim()}
      {...props}
    >
      {children}
    </a>
  );
}
