import type { InputHTMLAttributes } from "react";
import { Input } from "@/components/atoms/Input";
import styles from "./FormField.module.css";

export type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  id: string;
  hint?: string;
};

export function FormField({ label, id, hint, ...props }: FormFieldProps) {
  return (
    <div className={styles.formField}>
      <label htmlFor={id}>{label}</label>
      <Input id={id} {...props} />
      {hint && <small>{hint}</small>}
    </div>
  );
}

