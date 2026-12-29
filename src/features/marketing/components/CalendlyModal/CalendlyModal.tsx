"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowSquareOut, CalendarBlank, X } from "@phosphor-icons/react";
import { Button } from "@/components/atoms/Button";
import { CALENDLY_URL } from "@/features/marketing/config/contact";
import styles from "./CalendlyModal.module.css";

function buildEmbedUrl(baseUrl: string): string {
  try {
    const parsed = new URL(baseUrl);
    if (!parsed.searchParams.has("hide_gdpr_banner")) {
      parsed.searchParams.set("hide_gdpr_banner", "1");
    }
    return parsed.toString();
  } catch {
    return baseUrl;
  }
}

export type CalendlyModalProps = {
  isOpen: boolean;
  onClose: () => void;
  url?: string;
};

export function CalendlyModal({
  isOpen,
  onClose,
  url = CALENDLY_URL,
}: CalendlyModalProps) {
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === "undefined") {
    return null;
  }

  const embedUrl = buildEmbedUrl(url);

  return createPortal(
    <div
      className={styles.backdrop}
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>QuickOps Consultation</p>
            <h2 id={titleId} className={styles.title}>
              Schedule a discovery call
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close scheduling dialog"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className={styles.frameWrap}>
          <iframe
            title="Schedule a consultation with QuickOps"
            src={embedUrl}
            className={styles.iframe}
            loading="lazy"
          />
        </div>

        <div className={styles.footer}>
          <span>Having trouble loading the scheduler?</span>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.externalLink}
          >
            <span>Open Calendly in a new tab</span>
            <ArrowSquareOut size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export type CalendlyBookingTriggerProps = {
  label?: string;
  variant?: "primary" | "secondary";
  size?: "md" | "xl";
  className?: string;
  url?: string;
};

export function CalendlyBookingTrigger({
  label = "Schedule a consultation",
  variant = "secondary",
  size = "md",
  className = "",
  url = CALENDLY_URL,
}: CalendlyBookingTriggerProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        variant={variant}
        size={size}
        className={className}
        onClick={() => setIsOpen(true)}
      >
        <span className={styles.triggerContent}>
          <CalendarBlank size={16} aria-hidden="true" />
          <span>{label}</span>
        </span>
      </Button>
      <CalendlyModal isOpen={isOpen} onClose={() => setIsOpen(false)} url={url} />
    </>
  );
}
