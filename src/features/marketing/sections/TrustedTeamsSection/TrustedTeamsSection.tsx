import { Typography } from "@/components/atoms/Typography";
import { Container } from "@/components/layout/Container";
import styles from "./TrustedTeamsSection.module.css";

const trustedTeams = [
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
] as const;

export function TrustedTeamsSection() {
  return (
    <section className={styles.trusted} aria-label="Trusted teams">
      <Container gutter="none">
        <Typography as="p" variant="eyebrow" className={styles.trustedHeading}>
          Trusted by startups and enterprise teams alike
        </Typography>
        <div className={styles.logoGrid}>
          {trustedTeams.map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>
      </Container>
    </section>
  );
}

