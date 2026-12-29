import Image from "next/image";
import { Badge } from "@/components/atoms/Badge";
import { ButtonLink } from "@/components/atoms/Button";
import { Icon } from "@/components/atoms/Icon";
import { Typography } from "@/components/atoms/Typography";
import { Container } from "@/components/layout/Container";
import styles from "./EngagementSection.module.css";

const models = [
  {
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
      <Container fullBleedChildren className={styles.inner}>
        <header className={styles.header}>
          <Typography as="h2" id="engagement-heading" variant="display">
            Flexible ways to work together.
          </Typography>
          <Typography as="p" variant="body" tone="secondary" className={styles.lead}>
            Choose an engagement model based on your project&apos;s complexity,
            objectives and ongoing requirements.
          </Typography>
        </header>
        <div className={styles.cards} data-full-bleed="true">
          {models.map((model) => (
            <article className={styles.card} key={model.title}>
              <CardCorners />
              <div className={styles.cardBody}>
                <div className={styles.cardHeader}>
                  <Badge tone={model.tone} className={styles.badge}>
                    Custom proposal
                  </Badge>
                  <Typography as="h3" variant="cardSm">
                    {model.title}
                  </Typography>
                  <Typography as="p" variant="bodySm" tone="secondary" className={styles.cardCopy}>
                    {model.description}
                  </Typography>
                </div>
                <ul className={styles.features}>
                  {model.features.map((feature) => (
                    <li key={feature}>
                      <Icon name="check" size={16} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <ButtonLink
                href="#contact"
                size="xl"
                variant={model.variant}
                className={styles.cta}
              >
                {model.cta}
              </ButtonLink>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
