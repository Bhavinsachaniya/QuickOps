"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import styles from "./TestimonialsSection.module.css";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onStoreChange: () => void) {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener?.("change", onStoreChange);
  return () => mediaQuery.removeEventListener?.("change", onStoreChange);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

function subscribePageVisible(onStoreChange: () => void) {
  if (typeof document === "undefined") {
    return () => {};
  }
  document.addEventListener("visibilitychange", onStoreChange);
  return () => document.removeEventListener("visibilitychange", onStoreChange);
}

function getPageVisibleSnapshot() {
  if (typeof document === "undefined") {
    return true;
  }
  return !document.hidden;
}

function getPageVisibleServerSnapshot() {
  return true;
}

function subscribeNoop() {
  return () => {};
}

function getHasIntersectionObserverSnapshot() {
  return typeof IntersectionObserver !== "undefined";
}

function getHasIntersectionObserverServerSnapshot() {
  return true;
}

type Testimonial = { name: string; quote: string; author: string; role: string };

const testimonials: Testimonial[] = [
  { name: "Netcraft", quote: "QuickOps helped us modernise our core security portal ahead of schedule. Their engineering discipline and attention to detail made every sprint predictable.", author: "Hannah Reid", role: "VP of Product @ Netcraft" },
  { name: "Hospitable", quote: "From discovery through launch, QuickOps operated like an extension of our internal team. Our host dashboard latency dropped by more than half.", author: "Pierre Laurent", role: "Head of Engineering @ Hospitable" },
  { name: "Orchestra", quote: "Rarely do you find a partner equally strong in systems architecture and refined interface design. QuickOps delivered both without compromise.", author: "Elena Vance", role: "Co-Founder @ Orchestra" },
  { name: "Framer", quote: "QuickOps is an absolute pleasure to work with. They're great at what they do and their product knowledge is unmatched. They're also experts when it comes to SEO, which is a bonus. I'd highly recommend.", author: "Kye Bedford", role: "Customer Success @ Framer" },
  { name: "Flow", quote: "Their structured approach turned a complex multi-region workflow into an intuitive experience our enterprise customers adopted on day one.", author: "Marcus Chen", role: "Director of Operations @ Flow" },
  { name: "VocalVideo", quote: "QuickOps rebuilt our media pipeline and web studio with remarkable clarity and speed. Every milestone was shipped cleanly and on time.", author: "Claire Bennett", role: "Product Lead @ VocalVideo" },
];

function PartnerMark({ name }: { name: string }) {
  if (name === "Netcraft") return <svg width="26" height="20" viewBox="0 0 26 20" fill="none" aria-hidden="true"><path d="M3 16V6.5L8.5 3.5V13L14 16.5V7L19.5 3.5V13" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  if (name === "Hospitable") return <svg width="22" height="26" viewBox="0 0 22 26" fill="none" aria-hidden="true"><circle cx="11" cy="9.5" r="6.5" stroke="currentColor" strokeWidth="3" /><rect x="6" y="20" width="10" height="3.2" rx="1.6" fill="currentColor" /></svg>;
  if (name === "Orchestra") return <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true"><rect x="13" y="2" width="15" height="15" rx="3" transform="rotate(45 13 2)" stroke="currentColor" strokeWidth="1.3" /><rect x="13" y="5.2" width="10.5" height="10.5" rx="2" transform="rotate(45 13 5.2)" stroke="currentColor" strokeWidth="1.2" /><rect x="13" y="8.4" width="6" height="6" rx="1.2" transform="rotate(45 13 8.4)" stroke="currentColor" strokeWidth="1.1" /></svg>;
  if (name === "Framer") return <svg width="18" height="26" viewBox="0 0 14 20" fill="currentColor" aria-hidden="true"><path d="M0 0H14V6.667H7L0 0ZM0 6.667H7L14 13.333H0V6.667ZM0 13.333H7V20L0 13.333Z" /></svg>;
  if (name === "Flow") return <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><ellipse cx="12" cy="12" rx="9" ry="4.5" transform="rotate(45 12 12)" stroke="currentColor" strokeWidth="1.25" /><ellipse cx="12" cy="12" rx="9" ry="4.5" transform="rotate(-45 12 12)" stroke="currentColor" strokeWidth="1.25" /></svg>;
  return <svg width="22" height="22" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M2 2.5 13.5 8 2 13.5V2.5Z" /><path d="m4.5 5.2 5.7 2.8-5.7 2.8V5.2Z" fill="#fff" /><path d="M5.5 6.5 8.6 8 5.5 9.5v-3Z" /></svg>;
}

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(3);
  const [pauseOverride, setPauseOverride] = useState<boolean | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [observedInView, setObservedInView] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const isPageVisible = useSyncExternalStore(
    subscribePageVisible,
    getPageVisibleSnapshot,
    getPageVisibleServerSnapshot,
  );
  const hasIntersectionObserver = useSyncExternalStore(
    subscribeNoop,
    getHasIntersectionObserverSnapshot,
    getHasIntersectionObserverServerSnapshot,
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !hasIntersectionObserver) return;
    const observer = new IntersectionObserver((entries) => {
      const nextInView = Boolean(entries[entries.length - 1]?.isIntersecting);
      setObservedInView(nextInView);
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, [hasIntersectionObserver]);

  const isInView = !hasIntersectionObserver || observedInView;
  const isPaused = pauseOverride ?? prefersReducedMotion;
  const isAutoRotating = !isPaused && !isHovered && !isFocused;
  const shouldRunTimer = isAutoRotating && isInView && isPageVisible;

  useEffect(() => {
    if (!shouldRunTimer) return;
    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % testimonials.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [shouldRunTimer]);
  const current = testimonials[active];
  const choices = (start: number, end: number) => (
    <div className={styles.choices}>
      {testimonials.slice(start, end).map((item, offset) => (
        <button
          type="button"
          key={item.name}
          aria-label={`View testimonial from ${item.name}`}
          aria-pressed={active === start + offset}
          onClick={() => setActive(start + offset)}
        >
          <PartnerMark name={item.name} />
        </button>
      ))}
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className={styles.section}
      aria-label="Client testimonials"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={(event) => {
        setIsFocused(
          event.relatedTarget instanceof Node &&
            event.currentTarget.contains(event.relatedTarget),
        );
      }}
    >
      <div className={styles.container}>
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.pauseButton}
            onClick={() => setPauseOverride(!isPaused)}
          >
            {isPaused ? (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                <path d="M2.5 1.75 10.25 6 2.5 10.25V1.75Z" />
              </svg>
            ) : (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                <rect x="2.25" y="1.75" width="2.5" height="8.5" rx="0.5" />
                <rect x="7.25" y="1.75" width="2.5" height="8.5" rx="0.5" />
              </svg>
            )}
            <span>{isPaused ? "Play testimonials" : "Pause testimonials"}</span>
          </button>
        </div>
        <div className={styles.grid}>
          {choices(0, 3)}
          <div
            className={styles.quoteArea}
            tabIndex={0}
            role="region"
            aria-label="Selected testimonial"
            aria-live={isAutoRotating ? "off" : "polite"}
          >
            <div key={active} className={styles.quoteInner}>
              <blockquote>“{current.quote}”</blockquote>
              <div className={styles.author}>
                <span className={styles.initials} aria-hidden="true">
                  {current.author.split(" ").map((part) => part[0]).join("")}
                </span>
                <strong>{current.author}</strong>
                <span>{current.role}</span>
              </div>
            </div>
          </div>
          {choices(3, 6)}
        </div>
      </div>
    </section>
  );
}
