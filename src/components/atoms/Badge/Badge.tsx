import type { HTMLAttributes } from "react";
import styles from "./Badge.module.css";

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: "neutral" | "success" | "warning";
};

export function Badge({ tone = "neutral", className = "", ...props }: BadgeProps) {
  const toneClass = tone === "neutral" ? "" : styles[tone];
  return <span className={`${styles.badge} ${toneClass} ${className}`.trim()} {...props} />;
}

