import Link from "next/link";
import {
  Code,
  Handshake,
  Infinity as InfinityIcon,
  Lightning,
  LockKey,
  Pulse,
  ShieldCheck,
  Stack,
  Target,
} from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/atoms/Button";
import {
  leadershipProfiles,
  securityStandards,
  technicalCapabilities,
  type SecurityStandardIcon,
} from "@/features/marketing/data/enterprise-trust";
import styles from "./AboutSection.module.css";

const benefits = [
  {
    title: "End-to-end expertise",
    copy: "A single partner for strategy, design, development and ongoing support.",
    tone: "blue",
  },
  {
    title: "Business-first thinking",
    copy: "Solutions that align with your goals, users and long-term plans.",
    tone: "peach",
  },
  {
    title: "Scalable engineering",
    copy: "A solid, modern foundation that grows with your business.",
    tone: "lavender",
  },
  {
    title: "Performance and accessibility",
    copy: "High-quality, inclusive digital products that work well for everyone.",
    tone: "cyan",
  },
  {
    title: "Transparent collaboration",
    copy: "Open communication, clear processes and shared progress throughout.",
    tone: "mint",
  },
  {
    title: "Long-term product support",
    copy: "Ongoing care, improvements and technical guidance as your needs evolve.",
    tone: "amber",
  },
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

function SecurityIcon({ icon }: { icon: SecurityStandardIcon }) {
  const props = { size: 20, weight: "regular" as const, "aria-hidden": true as const };
  if (icon === "shield") return <ShieldCheck {...props} />;
  if (icon === "lock") return <LockKey {...props} />;
  return <Pulse {...props} />;
}

export function AboutSection() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 id="about-heading">Why work with QuickOps?</h2>
          <ButtonLink href="/#contact" variant="secondary">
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

        {/* Enterprise Trust & Leadership Band */}
        <div
          className={styles.trustBand}
          aria-label="Enterprise security standards, technical capabilities, and engineering leadership"
        >
          <div className={styles.trustTopGrid}>
            {/* Left Column: Security & Delivery Standards */}
            <div className={styles.trustColumn}>
              <h3 className={styles.trustHeading}>Security &amp; delivery standards</h3>
              <div className={styles.standardsGrid}>
                {securityStandards.map((standard) => (
                  <div key={standard.id} className={styles.standardCard}>
                    <span className={styles.standardIcon}>
                      <SecurityIcon icon={standard.icon} />
                    </span>
                    <div className={styles.standardTitle}>{standard.title}</div>
                    <p className={styles.standardDetail}>{standard.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Engineering Leadership */}
            <div className={styles.trustColumn}>
              <h3 className={styles.trustHeading}>Engineering leadership</h3>
              <div className={styles.leadersGrid}>
                {leadershipProfiles.map((leader) => (
                  <article key={leader.id} className={styles.leaderCard}>
                    <div className={styles.leaderAvatar} aria-hidden="true">
                      <span>{leader.initials}</span>
                    </div>
                    <div className={styles.leaderInfo}>
                      <div className={styles.leaderName}>{leader.name}</div>
                      <div className={styles.leaderRole}>{leader.role}</div>
                      <p className={styles.leaderCredentials}>{leader.credentials}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Technical Capabilities Strip */}
          <div className={styles.capabilitiesWrap}>
            <div className={styles.capabilitiesHeader}>
              <h3 className={styles.trustHeading}>Technical architecture capabilities</h3>
              <Link href="/#contact" className={styles.consultationLink}>
                Request security &amp; architecture briefing →
              </Link>
            </div>
            <div className={styles.capabilitiesGrid}>
              {technicalCapabilities.map((capability) => (
                <div key={capability.id} className={styles.capabilityCell}>
                  <h4 className={styles.capabilityTitle}>{capability.title}</h4>
                  <p className={styles.capabilitySummary}>{capability.summary}</p>
                  <div className={styles.capabilityTags}>
                    {capability.technologies.map((tech) => (
                      <span key={tech} className={styles.capabilityTag}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
