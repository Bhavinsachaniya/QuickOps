import type { InputHTMLAttributes } from "react";
import { Input } from "@/components/atoms/Input";

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; id: string; hint?: string };

export function FormField({ label, id, hint, ...props }: Props) {
  return <div className="form-field"><label htmlFor={id}>{label}</label><Input id={id} {...props} />{hint && <small>{hint}</small>}</div>;
}
