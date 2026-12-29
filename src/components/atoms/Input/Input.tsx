import type {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import styles from "./Input.module.css";

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  hasError?: boolean;
};

export function Input({ className = "", hasError = false, ...props }: InputProps) {
  return (
    <input
      className={`${styles.input} ${hasError ? styles.invalid : ""} ${className}`.trim()}
      aria-invalid={hasError || props["aria-invalid"] || undefined}
      {...props}
    />
  );
}

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  hasError?: boolean;
};

export function Textarea({ className = "", hasError = false, ...props }: TextareaProps) {
  return (
    <textarea
      className={`${styles.input} ${styles.textarea} ${hasError ? styles.invalid : ""} ${className}`.trim()}
      aria-invalid={hasError || props["aria-invalid"] || undefined}
      {...props}
    />
  );
}

export type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  hasError?: boolean;
};

export function Select({ className = "", hasError = false, ...props }: SelectProps) {
  return (
    <select
      className={`${styles.input} ${styles.select} ${hasError ? styles.invalid : ""} ${className}`.trim()}
      aria-invalid={hasError || props["aria-invalid"] || undefined}
      {...props}
    />
  );
}


