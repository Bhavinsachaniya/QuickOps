import { ButtonLink } from "@/components/atoms/Button";
import { Typography } from "@/components/atoms/Typography";
import { Container } from "@/components/layout/Container";
import styles from "./HeroSection.module.css";

export function HeroSection() {
  return (
    <section id="top" className={styles.hero}>
      <Container gutter="compact" surface="transparent" className={styles.inner}>
        <Typography as="p" variant="eyebrow" tone="secondary" className={styles.eyebrow}>
          Technology consulting &amp; digital engineering
        </Typography>
        <Typography as="h1" variant="hero" className={styles.heading}>
          Your digital ambitions.
          <br />
          Engineered for impact.
        </Typography>
        <Typography as="p" variant="bodyLg" tone="secondary" className={styles.heroCopy}>
          QuickOps brings strategy, design and engineering together to build dependable digital
          products for ambitious businesses.
        </Typography>
        <div className={styles.heroActions}>
          <ButtonLink href="#contact" size="xl">
            Start a project
          </ButtonLink>
          <ButtonLink href="#work" size="xl" variant="secondary">
            Explore our work
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

