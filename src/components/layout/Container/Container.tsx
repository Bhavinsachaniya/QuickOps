import type { HTMLAttributes, ReactNode } from "react";
import styles from "./Container.module.css";

export type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  gutter?: "default" | "compact" | "none";
  surface?: "page" | "transparent";
  fullBleedChildren?: boolean;
};

export function Container({
  gutter = "default",
  surface = "page",
  fullBleedChildren = false,
  className = "",
  children,
  ...props
}: ContainerProps) {
  const classes = [
    styles.container,
    gutter === "compact" ? styles.gutterCompact : "",
    gutter === "none" ? styles.gutterNone : "",
    surface === "transparent" ? styles.surfaceTransparent : "",
    fullBleedChildren ? styles.fullBleedChildren : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}

