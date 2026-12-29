import { trustedTeams } from "@/features/marketing/data/trusted-teams";
import styles from "./TrustedTeamsSection.module.css";

export function TrustedTeamsSection() {
  return (
    <section className={styles.trusted} aria-label="Trusted teams">
      <div className={styles.container}>
        <p className={styles.trustedHeading}>Trusted by startups and enterprise teams alike</p>
        <div className={styles.logoGrid}>
          {trustedTeams.map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
