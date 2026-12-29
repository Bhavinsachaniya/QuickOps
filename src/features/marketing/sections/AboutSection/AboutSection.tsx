import { Badge } from "@/components/atoms/Badge";
import { ButtonLink } from "@/components/atoms/Button";
import { Icon } from "@/components/atoms/Icon";
import { Typography } from "@/components/atoms/Typography";
import { Container } from "@/components/layout/Container";
import styles from "./AboutSection.module.css";

const benefits = [
  {
    title: "End-to-end expertise",
    copy: "A single partner for strategy, design, development and ongoing support.",
    tone: "blue",
    icon: "stack",
  },
  {
    title: "Business-first thinking",
    copy: "Solutions that align with your goals, users and long-term plans.",
    tone: "peach",
    icon: "target",
  },
  {
    title: "Scalable engineering",
    copy: "A solid, modern foundation that grows with your business.",
    tone: "lavender",
    icon: "code",
  },
  {
    title: "Performance and accessibility",
    copy: "High-quality, inclusive digital products that work well for everyone.",
    tone: "cyan",
    icon: "lightning",
  },
  {
    title: "Transparent collaboration",
    copy: "Open communication, clear processes and shared progress throughout.",
    tone: "mint",
    icon: "handshake",
  },
  {
    title: "Long-term product support",
    copy: "Ongoing care, improvements and technical guidance as your needs evolve.",
    tone: "amber",
    icon: "infinity",
  },
] as const;

export function AboutSection() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-heading">
      <Container fullBleedChildren className={styles.inner}>
        <div className={styles.header}>
          <Typography as="h2" id="about-heading" variant="sectionMd">
            Why work with QuickOps?
          </Typography>
          <ButtonLink href="#contact" variant="secondary">
            Get in touch
          </ButtonLink>
        </div>
        <div className={styles.grid} data-full-bleed="true">
          {benefits.map((benefit) => (
            <article className={styles.card} key={benefit.title}>
              <Badge variant="icon" tone={benefit.tone} className={styles.icon}>
                <Icon name={benefit.icon} size={24} />
              </Badge>
              <div>
                <Typography as="h3" variant="cardXs" className={styles.cardTitle}>
                  {benefit.title}
                </Typography>
                <Typography as="p" variant="bodySm" tone="secondary">
                  {benefit.copy}
                </Typography>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
