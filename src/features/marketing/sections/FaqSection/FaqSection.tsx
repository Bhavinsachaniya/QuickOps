"use client";

import { type MouseEvent, useEffect, useRef } from "react";
import styles from "./FaqSection.module.css";

const faqs = [
  ["What types of projects does QuickOps work on?", "We work on a range of digital products, including new product development, platform modernisation, web and mobile applications, and integrations that connect your systems and data."],
  ["Can QuickOps help with both design and development?", "Yes. Our teams combine product strategy, UI/UX design, software engineering and cloud infrastructure so design and implementation stay aligned from initial discovery through release."],
  ["How do you approach new projects?", "Every engagement begins with structured discovery to clarify business objectives, technical constraints and priorities before moving into experience design, iterative engineering and ongoing support."],
  ["Can I work with QuickOps as an international client?", "Yes. We collaborate with organisations across regions using clear documentation, scheduled overlapping working sessions and transparent milestone tracking."],
  ["How can I request a project estimate?", "Start a conversation with a brief overview of your goals and timeline. We will schedule an initial discussion to review requirements and prepare a tailored proposal."],
] as const;

const ANIMATION_DURATION = 280;

export function FaqSection() {
  const faqRef = useRef<HTMLDivElement>(null);
  const animationsRef = useRef<Map<HTMLElement, Animation>>(new Map());

  useEffect(() => {
    const animations = animationsRef.current;
    return () => {
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    };
  }, []);

  const stopAnimation = (answer: HTMLElement) => {
    const existing = animationsRef.current.get(answer);
    if (existing) {
      existing.cancel();
      animationsRef.current.delete(answer);
    }
    answer.style.overflow = "";
  };

  const closeItem = (item: HTMLDetailsElement, reducedMotion: boolean) => {
    const answer = item.querySelector<HTMLElement>(":scope > p");
    if (!answer || reducedMotion || typeof answer.animate !== "function") {
      item.open = false;
      return;
    }

    stopAnimation(answer);
    const { height } = answer.getBoundingClientRect();
    const { paddingBottom } = getComputedStyle(answer);
    if (height === 0) {
      item.open = false;
      return;
    }

    answer.style.overflow = "hidden";
    const animation = answer.animate(
      [
        { height: `${height}px`, paddingBottom, opacity: 1 },
        { height: "0px", paddingBottom: "0px", opacity: 0 },
      ],
      { duration: ANIMATION_DURATION, easing: "ease" },
    );

    animationsRef.current.set(answer, animation);
    animation.onfinish = () => {
      animationsRef.current.delete(answer);
      answer.style.overflow = "";
      item.open = false;
    };
    animation.oncancel = () => {
      animationsRef.current.delete(answer);
      answer.style.overflow = "";
    };
  };

  const openItem = (item: HTMLDetailsElement, reducedMotion: boolean) => {
    item.open = true;
    const answer = item.querySelector<HTMLElement>(":scope > p");
    if (!answer || reducedMotion || typeof answer.animate !== "function") {
      return;
    }

    stopAnimation(answer);
    const { height } = answer.getBoundingClientRect();
    const { paddingBottom } = getComputedStyle(answer);

    answer.style.overflow = "hidden";
    const animation = answer.animate(
      [
        { height: "0px", paddingBottom: "0px", opacity: 0 },
        { height: `${height}px`, paddingBottom, opacity: 1 },
      ],
      { duration: ANIMATION_DURATION, easing: "ease" },
    );

    animationsRef.current.set(answer, animation);
    animation.onfinish = () => {
      animationsRef.current.delete(answer);
      answer.style.overflow = "";
    };
    animation.oncancel = () => {
      animationsRef.current.delete(answer);
      answer.style.overflow = "";
    };
  };

  const handleSummaryClick = (event: MouseEvent<HTMLElement>) => {
    event.preventDefault();
    const item = event.currentTarget.parentElement;
    if (!(item instanceof HTMLDetailsElement)) return;

    const reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (item.open) {
      closeItem(item, reducedMotion);
      return;
    }

    faqRef.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((openDetails) => {
      if (openDetails !== item) {
        closeItem(openDetails, reducedMotion);
      }
    });
    openItem(item, reducedMotion);
  };

  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-heading">
      <div className={styles.container}>
        <div ref={faqRef} className={styles.faq}>
          <h2 id="faq-heading">Frequently asked questions</h2>
          {faqs.map(([question, answer], index) => (
            <details key={question} open={index === 0}>
              <summary onClick={handleSummaryClick}>
                {question}
                <span className={styles.faqIcon} aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

