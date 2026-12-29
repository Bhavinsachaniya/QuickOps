"use client";

import { useEffect, useRef } from "react";
import styles from "./FaqSection.module.css";

const faqs = [
  ["What types of projects does QuickOps work on?", "We work on a range of digital products, including new product development, platform modernisation, web and mobile applications, and integrations that connect your systems and data."],
  ["Can QuickOps help with both design and development?", "Yes. Our teams combine product strategy, UI/UX design, software engineering and cloud infrastructure so design and implementation stay aligned from initial discovery through release."],
  ["How do you approach new projects?", "Every engagement begins with structured discovery to clarify business objectives, technical constraints and priorities before moving into experience design, iterative engineering and ongoing support."],
  ["Can I work with QuickOps as an international client?", "Yes. We collaborate with organisations across regions using clear documentation, scheduled overlapping working sessions and transparent milestone tracking."],
  ["How can I request a project estimate?", "Start a conversation with a brief overview of your goals and timeline. We will schedule an initial discussion to review requirements and prepare a tailored proposal."],
] as const;

export function FaqSection() {
  const faqRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const faq = faqRef.current;
    if (!faq) return;

    const animations = new Map<HTMLDetailsElement, Animation>();
    const closingItems = new WeakSet<HTMLDetailsElement>();
    const getDuration = () =>
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? 0 : 280;

    const cancelItemAnimation = (item: HTMLDetailsElement) => {
      const existing = animations.get(item);
      if (existing) {
        existing.cancel();
        animations.delete(item);
      }
      closingItems.delete(item);
      const answer = item.querySelector<HTMLParagraphElement>(":scope > p");
      if (answer) answer.style.overflow = "";
    };

    const closeItem = (item: HTMLDetailsElement) => {
      cancelItemAnimation(item);
      const answer = item.querySelector<HTMLParagraphElement>(":scope > p");
      const duration = getDuration();

      if (!answer || duration === 0 || typeof answer.animate !== "function") {
        item.open = false;
        return;
      }

      const computed = window.getComputedStyle(answer);
      const startHeight = computed.height;
      const startPaddingTop = computed.paddingTop;
      const startPaddingBottom = computed.paddingBottom;

      answer.style.overflow = "hidden";
      closingItems.add(item);

      const animation = answer.animate(
        [
          { height: startHeight, paddingTop: startPaddingTop, paddingBottom: startPaddingBottom },
          { height: "0px", paddingTop: "0px", paddingBottom: "0px" },
        ],
        { duration, easing: "ease-out" },
      );

      animations.set(item, animation);
      animation.onfinish = () => {
        animations.delete(item);
        closingItems.delete(item);
        answer.style.overflow = "";
        item.open = false;
      };
      animation.oncancel = () => {
        animations.delete(item);
        closingItems.delete(item);
        answer.style.overflow = "";
      };
    };

    const openItem = (item: HTMLDetailsElement) => {
      cancelItemAnimation(item);
      const answer = item.querySelector<HTMLParagraphElement>(":scope > p");
      item.open = true;

      const duration = getDuration();
      if (!answer || duration === 0 || typeof answer.animate !== "function") {
        return;
      }

      const computed = window.getComputedStyle(answer);
      const endHeight = computed.height;
      const endPaddingTop = computed.paddingTop;
      const endPaddingBottom = computed.paddingBottom;

      answer.style.overflow = "hidden";

      const animation = answer.animate(
        [
          { height: "0px", paddingTop: "0px", paddingBottom: "0px" },
          { height: endHeight, paddingTop: endPaddingTop, paddingBottom: endPaddingBottom },
        ],
        { duration, easing: "ease-out" },
      );

      animations.set(item, animation);
      animation.onfinish = () => {
        animations.delete(item);
        answer.style.overflow = "";
      };
      animation.oncancel = () => {
        animations.delete(item);
        answer.style.overflow = "";
      };
    };

    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const summary = target.closest("summary");
      if (!summary || !faq.contains(summary)) return;
      const item = summary.parentElement;
      if (!(item instanceof HTMLDetailsElement)) return;

      event.preventDefault();

      if (item.open && !closingItems.has(item)) {
        closeItem(item);
        return;
      }

      faq.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((openDetails) => {
        if (openDetails !== item && !closingItems.has(openDetails)) {
          closeItem(openDetails);
        }
      });

      openItem(item);
    };

    faq.addEventListener("click", handleClick);

    return () => {
      faq.removeEventListener("click", handleClick);
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    };
  }, []);

  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-heading">
      <div className={styles.container}>
        <div ref={faqRef} className={styles.faq}>
          <h2 id="faq-heading">Frequently asked questions</h2>
          {faqs.map(([question, answer], index) => (
            <details key={question} open={index === 0}>
              <summary>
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

