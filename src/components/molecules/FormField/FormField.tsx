import type { ReactNode } from "react";
import {
  Input,
  Select,
  Textarea,
  type InputProps,
  type SelectProps,
  type TextareaProps,
} from "@/components/atoms/Input";
import styles from "./FormField.module.css";

type BaseFormFieldProps = {
  label: string;
  id: string;
  hint?: string;
  error?: string;
  optionalLabel?: string;
  className?: string;
};

export type InputFormFieldProps = BaseFormFieldProps &
  Omit<InputProps, "id" | "hasError"> & {
    as?: "input";
  };

export type TextareaFormFieldProps = BaseFormFieldProps &
  Omit<TextareaProps, "id" | "hasError"> & {
    as: "textarea";
  };

export type SelectFormFieldProps = BaseFormFieldProps &
  Omit<SelectProps, "id" | "hasError"> & {
    as: "select";
    children: ReactNode;
  };

export type FormFieldProps =
  | InputFormFieldProps
  | TextareaFormFieldProps
  | SelectFormFieldProps;

export function FormField(props: FormFieldProps) {
  const {
    label,
    id,
    hint,
    error,
    optionalLabel,
    className = "",
    required,
    "aria-describedby": externalDescribedBy,
  } = props;

  const errorId = error ? `${id}-error` : undefined;
  const hintId = hint ? `${id}-hint` : undefined;
  const describedBy = [errorId, hintId, externalDescribedBy].filter(Boolean).join(" ") || undefined;
  const hasError = Boolean(error);

  const renderControl = () => {
    if (props.as === "textarea") {
      const {
        as: _as,
        id: _id,
        label: _label,
        hint: _hint,
        error: _error,
        optionalLabel: _optionalLabel,
        className: _className,
        ...textareaProps
      } = props;
      void _as;
      void _id;
      void _label;
      void _hint;
      void _error;
      void _optionalLabel;
      void _className;
      return (
        <Textarea
          id={id}
          hasError={hasError}
          aria-describedby={describedBy}
          {...textareaProps}
        />
      );
    }

    if (props.as === "select") {
      const {
        as: _as,
        id: _id,
        label: _label,
        hint: _hint,
        error: _error,
        optionalLabel: _optionalLabel,
        className: _className,
        children,
        ...selectProps
      } = props;
      void _as;
      void _id;
      void _label;
      void _hint;
      void _error;
      void _optionalLabel;
      void _className;
      return (
        <Select
          id={id}
          hasError={hasError}
          aria-describedby={describedBy}
          {...selectProps}
        >
          {children}
        </Select>
      );
    }

    const {
      as: _as,
      id: _id,
      label: _label,
      hint: _hint,
      error: _error,
      optionalLabel: _optionalLabel,
      className: _className,
      ...inputProps
    } = props;
    void _as;
    void _id;
    void _label;
    void _hint;
    void _error;
    void _optionalLabel;
    void _className;
    return (
      <Input
        id={id}
        hasError={hasError}
        aria-describedby={describedBy}
        {...inputProps}
      />
    );
  };

  return (
    <div className={`${styles.formField} ${className}`.trim()}>
      <label className={styles.label} htmlFor={id}>
        <span>{label}</span>
        {required ? (
          <span className={styles.required} aria-hidden="true">
            *
          </span>
        ) : optionalLabel ? (
          <span className={styles.optional}>{optionalLabel}</span>
        ) : null}
      </label>
      {renderControl()}
      {error && (
        <p id={errorId} role="alert" className={styles.error}>
          {error}
        </p>
      )}
      {hint && (
        <small id={hintId} className={styles.hint}>
          {hint}
        </small>
      )}
    </div>
  );
}


