import {
  Code,
  Handshake,
  Infinity as InfinityIcon,
  Lightning,
  ShieldCheck,
  Stack,
  Target,
} from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/atoms/Button";
import styles from "./AboutSection.module.css";

const benefits = [
  { title: "End-to-end expertise", copy: "A single partner for strategy, design, development and ongoing support.", tone: "blue" },
  { title: "Business-first thinking", copy: "Solutions that align with your goals, users and long-term plans.", tone: "peach" },
  { title: "Scalable engineering", copy: "A solid, modern foundation that grows with your business.", tone: "lavender" },
  { title: "Performance and accessibility", copy: "High-quality, inclusive digital products that work well for everyone.", tone: "cyan" },
  { title: "Transparent collaboration", copy: "Open communication, clear processes and shared progress throughout.", tone: "mint" },
  { title: "Long-term product support", copy: "Ongoing care, improvements and technical guidance as your needs evolve.", tone: "amber" },
] as const;

const enterpriseStandards = [
  "ISO 27001 aligned",
  "CI/CD audited",
  "OWASP secure SDLC",
  "Dedicated SLA teams",
] as const;

function BenefitIcon({ index }: { index: number }) {
  const props = { size: 24, "aria-hidden": true as const };
  if (index === 0) return <Stack {...props} />;
  if (index === 1) return <Target {...props} />;
  if (index === 2) return <Code {...props} />;
  if (index === 3) return <Lightning {...props} />;
  if (index === 4) return <Handshake {...props} />;
  return <InfinityIcon {...props} />;
}

export function AboutSection() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 id="about-heading">Why work with QuickOps?</h2>
          <ButtonLink href="#contact" variant="secondary">
            Get in touch
          </ButtonLink>
        </div>
        <div className={styles.grid}>
          {benefits.map((benefit, index) => (
            <article className={styles.card} key={benefit.title}>
              <span className={`${styles.icon} ${styles[benefit.tone]}`}>
                <BenefitIcon index={index} />
              </span>
              <div>
                <h3>{benefit.title}</h3>
                <p>{benefit.copy}</p>
              </div>
            </article>
          ))}
        </div>
        <div className={styles.credentialsStrip} aria-label="Enterprise engineering and security standards">
          <div className={styles.credentialsLabel}>
            <ShieldCheck size={16} weight="bold" aria-hidden="true" />
            <span>Enterprise standards:</span>
          </div>
          <ul className={styles.credentialsList}>
            {enterpriseStandards.map((standard) => (
              <li key={standard} className={styles.credentialsItem}>
                {standard}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
