import { Badge } from "@/components/atoms/Badge";
import { Icon } from "@/components/atoms/Icon";
import { Typography } from "@/components/atoms/Typography";
import { Container } from "@/components/layout/Container";
import styles from "./ProcessSection.module.css";

const stages = [
  {
    title: "Discover",
    description: "Understand business requirements and define priorities.",
    tone: "peach",
    icon: "search",
  },
  {
    title: "Design",
    description: "Establish the product experience and technical direction.",
    tone: "cyan",
    icon: "layout",
  },
  {
    title: "Build",
    description: "Develop, test and prepare the solution for release.",
    tone: "lavender",
    icon: "code",
  },
  {
    title: "Evolve",
    description: "Support ongoing improvements based on actual needs.",
    tone: "mint",
    icon: "trendUp",
  },
] as const;

export function ProcessSection() {
  return (
    <section id="process" className={styles.section} aria-labelledby="process-heading">
      <Container className={styles.inner}>
        <header className={styles.header}>
          <Typography as="h2" id="process-heading" variant="display">
            Clarity from the first conversation.
          </Typography>
          <Typography as="p" variant="body" tone="secondary" className={styles.lead}>
            A straightforward approach that connects your business objectives with the right design
            and engineering decisions.
          </Typography>
        </header>
        <div className={styles.stages}>
          {stages.map((stage) => (
            <div className={styles.stage} key={stage.title}>
              <Badge variant="icon" tone={stage.tone} className={styles.icon}>
                <Icon name={stage.icon} size={24} />
              </Badge>
              <div>
                <Typography as="h3" variant="cardSm" className={styles.stageTitle}>
                  {stage.title}
                </Typography>
                <Typography as="p" variant="bodySm" tone="secondary">
                  {stage.description}
                </Typography>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
