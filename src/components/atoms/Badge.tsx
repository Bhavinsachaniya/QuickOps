import type { HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLSpanElement> & { tone?: "neutral" | "success" | "warning" };

export function Badge({ tone = "neutral", className = "", ...props }: Props) {
  return <span className={`badge badge--${tone} ${className}`.trim()} {...props} />;
}
