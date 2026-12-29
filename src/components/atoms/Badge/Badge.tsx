import type { HTMLAttributes } from "react";
import styles from "./Badge.module.css";

export type BadgeTone =
  | "neutral"
  | "cyan"
  | "lavender"
  | "blue"
  | "peach"
  | "mint"
  | "amber"
  | "success"
  | "warning";

export type BadgeVariant = "label" | "tag" | "icon";

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: BadgeTone;
  variant?: BadgeVariant;
};

export function Badge({
  tone = "neutral",
  variant = "label",
  className = "",
  ...props
}: BadgeProps) {
  const classes = [
    styles.badge,
    variant !== "label" ? styles[variant] : "",
    styles[tone],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <span className={classes} {...props} />;
}

