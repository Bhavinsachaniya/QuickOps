import { ButtonLink } from "@/components/atoms/Button";
import styles from "./Marketing.module.css";

export function HeroSection() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.container}>
        <p className={styles.eyebrow}>
          Technology consulting & digital engineering
        </p>
        <h1>
          Your digital ambitions.
          <br />
          Engineered for impact.
        </h1>
        <p className={styles.heroCopy}>
          QuickOps brings strategy, design and engineering together to build
          dependable digital products for ambitious businesses.
        </p>
        <div className={styles.heroActions}>
          <ButtonLink href="#contact" size="xl">
            Start a project
          </ButtonLink>
          <ButtonLink
            href="#work"
            size="xl"
            variant="secondary"
            className={styles.cta}
          >
            Explore our work
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function TrustedTeamsSection() {
  return (
    <section className={styles.trusted} aria-label="Trusted teams">
      <div className={styles.container}>
        <p className={styles.trustedHeading}>
          Trusted by startups and enterprise teams alike
        </p>
        <div className={styles.logoGrid}>
          {[
            "orchestra",
            "hospitable",
            "Juicebox",
            "netcraft",
            "Mine",
            "AstrisNexus",
            "kira",
            "Flow",
            "VOCALVIDEO",
            "Framer",
            "contra",
            "TeachFX",
          ].map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
