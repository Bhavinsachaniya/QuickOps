import type { HTMLAttributes, ReactNode } from "react";
import styles from "./Container.module.css";

export type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function Container({ className = "", children, ...props }: ContainerProps) {
  return (
    <div className={`${styles.container} ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}

