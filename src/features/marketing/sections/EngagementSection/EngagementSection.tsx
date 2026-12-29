import Image from "next/image";
import { Check } from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/atoms/Button";
import styles from "./EngagementSection.module.css";

const models = [
  {
    slug: "project-based",
    title: "Project-based",
    description:
      "For businesses with a defined product or development requirement.",
    features: [
      "Defined project scope",
      "Agreed deliverables",
      "Project milestones",
      "Tailored proposal",
    ],
    cta: "Request a quote",
    variant: "secondary",
    tone: "cyan",
  },
  {
    slug: "dedicated-team",
    title: "Dedicated team",
    description:
      "For businesses requiring ongoing design or engineering capabilities.",
    features: [
      "Dedicated specialists",
      "Collaborative planning",
      "Flexible development scope",
      "Ongoing communication",
    ],
    cta: "Discuss your team",
    variant: "primary",
    tone: "lavender",
  },
  {
    slug: "technology-partnership",
    title: "Technology partnership",
    description:
      "For businesses looking for continued product development and technical support.",
    features: [
      "Long-term collaboration",
      "Technology planning",
      "Product modernisation",
      "Ongoing development support",
    ],
    cta: "Get in touch",
    variant: "secondary",
    tone: "blue",
  },
] as const;

function CheckIcon() {
  return <Check size={16} aria-hidden="true" />;
}

function CardCorners() {
  return (
    <>
      <Image className={`${styles.corner} ${styles.cornerTopLeft}`} src="/buttons/primary-xl-top-left.svg" width={11} height={11} alt="" aria-hidden="true" />
      <Image className={`${styles.corner} ${styles.cornerTopRight}`} src="/buttons/primary-xl-top-right.svg" width={11} height={11} alt="" aria-hidden="true" />
      <Image className={`${styles.corner} ${styles.cornerBottomLeft}`} src="/buttons/primary-xl-bottom-left.svg" width={11} height={11} alt="" aria-hidden="true" />
      <Image className={`${styles.corner} ${styles.cornerBottomRight}`} src="/buttons/primary-xl-bottom-right.svg" width={11} height={11} alt="" aria-hidden="true" />
    </>
  );
}

export function EngagementSection() {
  return (
    <section
      id="engagement"
      className={styles.section}
      aria-labelledby="engagement-heading"
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 id="engagement-heading">Flexible ways to work together.</h2>
          <p>
            Choose an engagement model based on your project&apos;s complexity,
            objectives and ongoing requirements.
          </p>
        </header>
        <div className={styles.cards}>
          {models.map((model) => (
            <article className={styles.card} key={model.title}>
              <CardCorners />
              <div className={styles.cardBody}>
                <div className={styles.cardHeader}>
                  <span className={`${styles.badge} ${styles[model.tone]}`}>
                    Custom proposal
                  </span>
                  <h3>{model.title}</h3>
                  <p>{model.description}</p>
                </div>
                <ul className={styles.features}>
                  {model.features.map((feature) => (
                    <li key={feature}>
                      <CheckIcon />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <ButtonLink
                href={`/contact?source=engagement&model=${model.slug}`}
                size="xl"
                variant={model.variant}
                className={styles.cta}
              >
                {model.cta}
              </ButtonLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
