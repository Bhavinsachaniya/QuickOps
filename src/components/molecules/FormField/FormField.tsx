import type { InputHTMLAttributes } from "react";
import { Input } from "@/components/atoms/Input";
import styles from "./FormField.module.css";

export type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  id: string;
  hint?: string;
  error?: string;
};

export function FormField({
  label,
  id,
  hint,
  error,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: FormFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy =
    [ariaDescribedBy, hintId, errorId]
      .map((token) => token?.trim())
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className={styles.formField}>
      <label htmlFor={id}>{label}</label>
      <Input
        id={id}
        aria-describedby={describedBy}
        aria-invalid={error ? true : ariaInvalid}
        {...props}
      />
      {hint && <small id={hintId}>{hint}</small>}
      {error && (
        <small id={errorId} role="alert" className={styles.error}>
          {error}
        </small>
      )}
    </div>
  );
}

