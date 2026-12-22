import type { HTMLAttributes, ReactNode } from "react";
import styles from "./Typography.module.css";

export type TypographyProps = HTMLAttributes<HTMLElement> & {
  as?: "h1" | "h2" | "h3" | "p" | "span";
  tone?: "default" | "muted";
  children: ReactNode;
};

export function Typography({
  as: Tag = "p",
  tone = "default",
  className = "",
  children,
  ...props
}: TypographyProps) {
  const toneClass = tone === "muted" ? styles.muted : "";
  return (
    <Tag className={`${styles.type} ${toneClass} ${className}`.trim()} {...props}>
      {children}
    </Tag>
  );
}

