"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/atoms/Button";
import { SearchBar } from "@/components/molecules/SearchBar";
import styles from "./FaqSection.module.css";

type FaqItem = {
  id: string;
  question: string;
  keywords: readonly string[];
  answer: string;
};

const faqs: readonly FaqItem[] = [
  {
    id: "project-types",
    question: "What types of projects does QuickOps work on?",
    keywords: [
      "projects",
      "scope",
      "web",
      "mobile",
      "modernisation",
      "modernization",
      "integrations",
      "digital products",
    ],
    answer:
      "We work on a range of digital products, including new product development, platform modernisation, web and mobile applications, and integrations that connect your systems and data.",
  },
  {
    id: "design-and-development",
    question: "Can QuickOps help with both design and development?",
    keywords: [
      "design",
      "ui",
      "ux",
      "development",
      "engineering",
      "cloud",
      "product strategy",
      "end-to-end",
    ],
    answer:
      "Yes. Our teams combine product strategy, UI/UX design, software engineering and cloud infrastructure so design and implementation stay aligned from initial discovery through release.",
  },
  {
    id: "project-approach",
    question: "How do you approach new projects?",
    keywords: [
      "process",
      "discovery",
      "approach",
      "milestones",
      "agile",
      "delivery",
      "kickoff",
    ],
    answer:
      "Every engagement begins with structured discovery to clarify business objectives, technical constraints and priorities before moving into experience design, iterative engineering and ongoing support.",
  },
  {
    id: "pricing-ranges",
    question: "What are your typical pricing ranges and engagement models?",
    keywords: [
      "pricing",
      "cost",
      "budget",
      "rates",
      "fixed price",
      "dedicated team",
      "retainer",
      "quote",
    ],
    answer:
      "Discovery sprints and MVPs typically start from $10k–$25k, while full-scale custom platforms range from $25k to $100k+ depending on complexity and integrations. We offer fixed-scope project delivery, dedicated monthly engineering squads, and long-term technology partnerships with transparent milestone billing.",
  },
  {
    id: "project-timelines",
    question: "How long does a typical project take from discovery to launch?",
    keywords: [
      "timeline",
      "duration",
      "schedule",
      "mvp",
      "launch",
      "weeks",
      "months",
      "roadmap",
    ],
    answer:
      "Discovery and interactive prototyping usually take 1–3 weeks. Most MVPs and focused web or mobile releases launch in 6–12 weeks, while multi-phase enterprise modernisations are delivered in 2-week sprints with production-ready milestones along the way.",
  },
  {
    id: "nda-and-ip",
    question: "Do you sign NDAs and who owns the source code and IP?",
    keywords: [
      "nda",
      "confidentiality",
      "ip",
      "intellectual property",
      "ownership",
      "source code",
      "contract",
      "security",
    ],
    answer:
      "Yes. We sign mutual NDAs before reviewing sensitive business or technical details. Upon payment, you retain 100% ownership of all custom source code, design assets, documentation, and intellectual property created for your project.",
  },
  {
    id: "tech-stack",
    question: "What technologies and cloud platforms do you specialize in?",
    keywords: [
      "tech stack",
      "technology",
      "react",
      "next.js",
      "typescript",
      "node",
      "python",
      "aws",
      "cloud",
      "devops",
      "ai",
    ],
    answer:
      "Our engineers build with TypeScript, React, Next.js, React Native, Node.js, Python, and PostgreSQL, alongside AI workflow automation and headless e-commerce stacks. On the infrastructure side, we deploy and manage workloads across AWS, Google Cloud, and Azure with CI/CD pipelines and observability built in.",
  },
  {
    id: "support-slas",
    question: "What post-launch support and maintenance SLAs do you offer?",
    keywords: [
      "sla",
      "support",
      "maintenance",
      "post-launch",
      "uptime",
      "monitoring",
      "bug fixes",
      "retainer",
    ],
    answer:
      "Every launch includes a 30-day warranty window for defect resolution, followed by optional maintenance retainers. Our SLA tiers cover proactive uptime monitoring, security patching, dependency updates, and guaranteed response times starting within 4 business hours for critical production issues.",
  },
  {
    id: "timezone-overlap",
    question: "How do you handle time-zone overlap and daily communication?",
    keywords: [
      "time zone",
      "timezone",
      "overlap",
      "communication",
      "slack",
      "standup",
      "us",
      "uk",
      "europe",
      "remote",
    ],
    answer:
      "We structure 3–5 hours of daily overlap with UK, European, Middle Eastern, and North American teams for live standups, sprint demos, and architecture reviews. Day-to-day updates stay visible through shared Slack channels, Linear or Jira boards, and weekly written progress reports.",
  },
  {
    id: "international-clients",
    question: "Can I work with QuickOps as an international client?",
    keywords: [
      "international",
      "global",
      "offshore",
      "cross-border",
      "remote",
      "regions",
    ],
    answer:
      "Yes. We collaborate with organisations across regions using clear documentation, scheduled overlapping working sessions and transparent milestone tracking.",
  },
  {
    id: "project-estimate",
    question: "How can I request a project estimate?",
    keywords: [
      "estimate",
      "proposal",
      "quote",
      "contact",
      "inquiry",
      "consultation",
      "get started",
    ],
    answer:
      "Start a conversation with a brief overview of your goals and timeline. We will schedule an initial discussion to review requirements and prepare a tailored proposal.",
  },
];

function filterFaqs(query: string): readonly FaqItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return faqs;

  return faqs.filter((item) => {
    const searchable = [item.question, item.answer, ...item.keywords]
      .join(" ")
      .toLowerCase();
    return searchable.includes(normalized);
  });
}

export function FaqSection() {
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(faqs[0].id);

  const filteredFaqs = filterFaqs(query);
  const trimmedQuery = query.trim();

  const handleQueryChange = (nextQuery: string) => {
    setQuery(nextQuery);
    const nextMatches = filterFaqs(nextQuery);
    setOpenId((currentOpenId) => {
      if (
        currentOpenId &&
        nextMatches.some((item) => item.id === currentOpenId)
      ) {
        return currentOpenId;
      }
      return nextMatches[0]?.id ?? null;
    });
  };

  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-heading">
      <div className={styles.container}>
        <div className={styles.faq}>
          <header className={styles.header}>
            <h2 id="faq-heading">Frequently asked questions</h2>
            <p className={styles.subtitle}>
              Answers on pricing, timelines, IP ownership, engineering stack, and
              how we partner with product teams.
            </p>
          </header>

          <div className={styles.searchWrap}>
            <SearchBar
              value={query}
              onChange={handleQueryChange}
              label="Filter frequently asked questions"
              placeholder="Search FAQs (e.g. pricing, timeline, NDA, SLA, stack)..."
              className={styles.searchBar}
            />
            {trimmedQuery ? (
              <p className={styles.resultMeta} aria-live="polite">
                Showing {filteredFaqs.length} of {faqs.length} questions
              </p>
            ) : null}
          </div>

          {filteredFaqs.length > 0 ? (
            <div className={styles.faqList}>
              {filteredFaqs.map((item) => {
                const isOpen = openId === item.id;
                const triggerId = `faq-trigger-${item.id}`;
                const panelId = `faq-panel-${item.id}`;

                return (
                  <div key={item.id} className={styles.faqItem}>
                    <h3 className={styles.faqHeading}>
                      <button
                        type="button"
                        id={triggerId}
                        className={styles.faqTrigger}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                      >
                        <span>{item.question}</span>
                        <span className={styles.faqIcon} aria-hidden="true" />
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      aria-hidden={!isOpen}
                      className={`${styles.faqPanel} ${isOpen ? styles.faqPanelOpen : ""}`.trim()}
                    >
                      <div className={styles.faqPanelInner}>
                        <p className={styles.faqAnswer}>
                          {item.id === "project-estimate" ? (
                            <>
                              <a href="#contact" className={styles.inlineLink}>
                                Start a conversation
                              </a>{" "}
                              with a brief overview of your goals and timeline.
                              We will schedule an initial discussion to review
                              requirements and prepare a tailored proposal.
                            </>
                          ) : (
                            item.answer
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className={styles.emptyState} role="status" aria-live="polite">
              <p className={styles.emptyTitle}>
                No FAQ entries match &ldquo;{trimmedQuery}&rdquo;.
              </p>
              <p className={styles.emptyCopy}>
                Try another keyword or reach out directly with your project
                question.
              </p>
              <div className={styles.emptyActions}>
                <button
                  type="button"
                  className={styles.resetButton}
                  onClick={() => handleQueryChange("")}
                >
                  Clear search
                </button>
                <a href="#contact" className={styles.inlineLink}>
                  Contact our team
                </a>
              </div>
            </div>
          )}

          <div className={styles.ctaBar}>
            <div className={styles.ctaCopy}>
              <h3>Still have questions?</h3>
              <p>
                Share your product goals, technical scope, or timeline and our
                engineering team will get back to you within one business day.
              </p>
            </div>
            <ButtonLink href="#contact" size="xl" className={styles.ctaButton}>
              Get in touch
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

