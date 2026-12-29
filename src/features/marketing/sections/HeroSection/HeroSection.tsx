import { ButtonLink } from "@/components/atoms/Button";
import styles from "./HeroSection.module.css";

export function HeroSection() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.container}>
        <p className={styles.eyebrow}>Technology consulting &amp; digital engineering</p>
        <h1>
          Your digital ambitions.
          <br />
          Engineered for impact.
        </h1>
        <p className={styles.heroCopy}>
          QuickOps brings strategy, design and engineering together to build dependable digital
          products for ambitious businesses.
        </p>
        <div className={styles.heroActions}>
          <ButtonLink href="/contact?source=hero" size="xl">
            Start a project
          </ButtonLink>
          <ButtonLink href="#work" size="xl" variant="secondary">
            Explore our work
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

