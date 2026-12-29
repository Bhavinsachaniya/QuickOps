import type { HTMLAttributes, ReactNode } from "react";
import styles from "./Typography.module.css";

export type TypographyVariant =
  | "hero"
  | "display"
  | "sectionLg"
  | "sectionMd"
  | "cardLg"
  | "cardMd"
  | "cardSm"
  | "cardXs"
  | "eyebrow"
  | "bodyLg"
  | "body"
  | "bodySm";

export type TypographyTone = "default" | "secondary" | "muted";

export type TypographyProps = HTMLAttributes<HTMLElement> & {
  as?: "h1" | "h2" | "h3" | "p" | "span";
  variant?: TypographyVariant;
  tone?: TypographyTone;
  children: ReactNode;
};

export function Typography({
  as: Tag = "p",
  variant,
  tone = "default",
  className = "",
  children,
  ...props
}: TypographyProps) {
  const classes = [
    styles.type,
    variant ? styles[variant] : "",
    tone !== "default" ? styles[tone] : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag className={classes} {...props}>
      {children}
    </Tag>
  );
}

