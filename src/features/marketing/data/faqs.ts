export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: readonly FaqItem[] = [
  {
    question: "What types of projects does QuickOps work on?",
    answer:
      "We work on a range of digital products, including new product development, platform modernisation, web and mobile applications, and integrations that connect your systems and data.",
  },
  {
    question: "Can QuickOps help with both design and development?",
    answer:
      "Yes. Our teams combine product strategy, UI/UX design, software engineering and cloud infrastructure so design and implementation stay aligned from initial discovery through release.",
  },
  {
    question: "How do you approach new projects?",
    answer:
      "Every engagement begins with structured discovery to clarify business objectives, technical constraints and priorities before moving into experience design, iterative engineering and ongoing support.",
  },
  {
    question: "Can I work with QuickOps as an international client?",
    answer:
      "Yes. We collaborate with organisations across regions using clear documentation, scheduled overlapping working sessions and transparent milestone tracking.",
  },
  {
    question: "How can I request a project estimate?",
    answer:
      "Start a conversation with a brief overview of your goals and timeline. We will schedule an initial discussion to review requirements and prepare a tailored proposal.",
  },
];
