"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "@phosphor-icons/react";
import { CONTACT_EMAIL } from "@/features/marketing/config/contact";
import styles from "./CopyEmailButton.module.css";

export type CopyEmailButtonProps = {
  email?: string;
  label?: string;
  className?: string;
};

export function CopyEmailButton({
  email = CONTACT_EMAIL,
  label,
  className = "",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    let success = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        success = document.execCommand("copy");
      } catch {
        success = false;
      }
      document.body.removeChild(textarea);
    }

    if (success) {
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2400);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`${styles.button} ${copied ? styles.copied : ""} ${className}`.trim()}
      aria-label={copied ? `${email} copied to clipboard` : `Copy ${email}`}
    >
      {copied ? (
        <Check size={16} weight="bold" aria-hidden="true" />
      ) : (
        <Copy size={16} aria-hidden="true" />
      )}
      <span>{copied ? "Copied!" : label ?? `Copy ${email}`}</span>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? `${email} copied to clipboard.` : ""}
      </span>
    </button>
  );
}
