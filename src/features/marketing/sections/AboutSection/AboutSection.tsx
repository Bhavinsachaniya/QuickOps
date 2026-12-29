import {
  Code,
  Handshake,
  Infinity as InfinityIcon,
  Lightning,
  Stack,
  Target,
} from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/atoms/Button";
import { aboutBenefits } from "@/features/marketing/data/about";
import styles from "./AboutSection.module.css";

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
          <ButtonLink href="/contact" variant="secondary">
            Get in touch
          </ButtonLink>
        </div>
        <div className={styles.grid}>
          {aboutBenefits.map((benefit, index) => (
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
      </div>
    </section>
  );
}
