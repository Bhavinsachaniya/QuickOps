import styles from "./FaqSection.module.css";

const faqs = [
  ["What types of projects does QuickOps work on?", "We work on a range of digital products, including new product development, platform modernisation, web and mobile applications, and integrations that connect your systems and data."],
  ["Can QuickOps help with both design and development?", "Yes. Our teams combine product strategy, UI/UX design, software engineering and cloud infrastructure so design and implementation stay aligned from initial discovery through release."],
  ["How do you approach new projects?", "Every engagement begins with structured discovery to clarify business objectives, technical constraints and priorities before moving into experience design, iterative engineering and ongoing support."],
  ["Can I work with QuickOps as an international client?", "Yes. We collaborate with organisations across regions using clear documentation, scheduled overlapping working sessions and transparent milestone tracking."],
  ["How can I request a project estimate?", "Start a conversation with a brief overview of your goals and timeline. We will schedule an initial discussion to review requirements and prepare a tailored proposal."],
] as const;

export function FaqSection() {
  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-heading">
      <div className={styles.container}>
        <div className={styles.faq}>
          <h2 id="faq-heading">Frequently asked questions</h2>
          {faqs.map(([question, answer], index) => (
            <details key={question} name="faq" open={index === 0}>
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

