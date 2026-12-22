import type { HTMLAttributes, ReactNode } from "react";

type Props = HTMLAttributes<HTMLElement> & { as?: "h1" | "h2" | "h3" | "p" | "span"; tone?: "default" | "muted"; children: ReactNode };

export function Typography({ as: Tag = "p", tone = "default", className = "", children, ...props }: Props) {
  return <Tag className={`type type--${tone} ${className}`.trim()} {...props}>{children}</Tag>;
}
