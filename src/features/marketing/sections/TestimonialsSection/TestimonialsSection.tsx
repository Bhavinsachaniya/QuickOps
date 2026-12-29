"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/layout/Container";
import styles from "./TestimonialsSection.module.css";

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
  const [active, setActive] = useState(3);
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let disposed = false;
    let timer: number | undefined;
    let unbind = () => {};

    import("jquery").then(({ default: $ }) => {
      if (disposed) return;
      const $section = $(section);
      const hasIntersectionObserver = typeof IntersectionObserver !== "undefined";
      const motionQuery =
        typeof window.matchMedia === "function"
          ? window.matchMedia("(prefers-reduced-motion: reduce)")
          : null;
      let hovering = false;
      let focused = false;
      let inView = !hasIntersectionObserver;
      let pageVisible = !document.hidden;
      let reducedMotion = motionQuery?.matches ?? false;
      const pause = () => {
        window.clearInterval(timer);
        timer = undefined;
      };
      const sync = () => {
        pause();
        if (inView && pageVisible && !reducedMotion && !hovering && !focused) {
          timer = window.setInterval(() => setActive((index) => (index + 1) % testimonials.length), 5000);
        }
      };
      const observer = hasIntersectionObserver
        ? new IntersectionObserver((entries) => {
            const nextInView = Boolean(entries[entries.length - 1]?.isIntersecting);
            if (nextInView === inView) return;
            inView = nextInView;
            sync();
          })
        : null;
      observer?.observe(section);
      const handleVisibilityChange = () => {
        pageVisible = !document.hidden;
        sync();
      };
      const handleMotionChange = (event: MediaQueryListEvent) => {
        reducedMotion = event.matches;
        sync();
      };
      document.addEventListener("visibilitychange", handleVisibilityChange);
      motionQuery?.addEventListener?.("change", handleMotionChange);
      $section.on("mouseenter.quickopsTestimonials", () => { hovering = true; sync(); });
      $section.on("mouseleave.quickopsTestimonials", () => { hovering = false; sync(); });
      $section.on("focusin.quickopsTestimonials", () => { focused = true; sync(); });
      $section.on("focusout.quickopsTestimonials", (event) => {
        focused = event.relatedTarget instanceof Node && section.contains(event.relatedTarget);
        sync();
      });
      sync();
      unbind = () => {
        pause();
        observer?.disconnect();
        document.removeEventListener("visibilitychange", handleVisibilityChange);
        motionQuery?.removeEventListener?.("change", handleMotionChange);
        $section.off(".quickopsTestimonials");
      };
    });
    return () => {
      disposed = true;
      unbind();
    };
  }, []);
  const current = testimonials[active];
  const choices = (start: number, end: number) => <div className={styles.choices}>{testimonials.slice(start, end).map((item, offset) => <button type="button" key={item.name} aria-label={`View testimonial from ${item.name}`} aria-pressed={active === start + offset} onClick={() => setActive(start + offset)}><PartnerMark name={item.name} /></button>)}</div>;
  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className={styles.section}
      aria-label="Client testimonials"
    >
      <Container gutter="none">
        <div className={styles.grid}>
          {choices(0, 3)}
          <div className={styles.quoteArea} aria-live="polite">
            <div key={active} className={styles.quoteInner}>
              <blockquote>“{current.quote}”</blockquote>
              <div className={styles.author}>
                <span className={styles.initials} aria-hidden="true">
                  {current.author
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </span>
                <strong>{current.author}</strong>
                <span>{current.role}</span>
              </div>
            </div>
          </div>
          {choices(3, 6)}
        </div>
      </Container>
    </section>
  );
}
