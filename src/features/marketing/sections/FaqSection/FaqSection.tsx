"use client";

import { useEffect, useRef } from "react";
import { Typography } from "@/components/atoms/Typography";
import { Container } from "@/components/layout/Container";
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
    let disposed = false;
    let unbind = () => {};

    import("jquery").then(({ default: $ }) => {
      if (disposed) return;
      const $faq = $(faq);
      const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 280;

      $faq.on("click.quickopsFaq", "summary", function (event) {
        event.preventDefault();
        const $item = $(this).parent("details");
        const $answer = $item.children("p");

        if ($item.prop("open")) {
          $answer.stop(true, true).slideUp(duration, () => $item.prop("open", false));
          return;
        }

        $faq.find("details[open]").each((_, openItem) => {
          const $openItem = $(openItem);
          $openItem.children("p").stop(true, true).slideUp(duration, () => $openItem.prop("open", false));
        });
        $item.prop("open", true);
        $answer.stop(true, true).hide().slideDown(duration);
      });

      unbind = () => {
        $faq.off(".quickopsFaq");
        $faq.find("details p").stop(true, true);
      };
    });

    return () => {
      disposed = true;
      unbind();
    };
  }, []);

  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-heading">
      <Container className={styles.inner}>
        <div ref={faqRef} className={styles.faq}>
          <Typography as="h2" id="faq-heading" variant="sectionMd" className={styles.heading}>
            Frequently asked questions
          </Typography>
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
      </Container>
    </section>
  );
}

