import type { Metadata } from "next";
import { Check } from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/atoms/Button";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import { PageHero } from "@/features/marketing/components/PageHero";
import { cultureValues, hiringSteps, openRoles } from "@/features/careers/data/careers";
import styles from "@/features/marketing/styles/subpage.module.css";

export const metadata: Metadata = {
  title: "Careers at QuickOps",
  description:
    "Explore open engineering, product design, AI, and DevOps roles at QuickOps in Gandhinagar and hybrid/remote teams.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
        eyebrow="Careers"
        title="Build dependable software with a craft-focused team."
        description="Join engineers, designers, and architects solving meaningful product challenges for startups and enterprise clients across 25+ countries."
        primaryCta={{ label: "Apply or introduce yourself", href: "/contact" }}
        secondaryCta={{ label: "About QuickOps", href: "/about" }}
      />
      <SectionDivider />

      <section className={styles.section} aria-labelledby="roles-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.eyebrow}>Open Positions</span>
              <h2 id="roles-heading">Current openings</h2>
              <p>
                We hire thoughtful builders who value clear communication, clean architecture, and
                real ownership.
              </p>
            </div>
          </div>

          <div className={styles.gridTwo}>
            {openRoles.map((role) => (
              <article key={role.id} className={styles.card}>
                <div>
                  <span className={styles.eyebrow}>
                    {role.department} · {role.type}
                  </span>
                  <h3>{role.title}</h3>
                  <p style={{ marginBottom: "14px" }}>{role.summary}</p>
                  <p style={{ fontSize: "13px", fontWeight: 600, color: "#141414", marginBottom: "14px" }}>
                    Location: {role.location}
                  </p>
                  <ul className={styles.checkList}>
                    {role.highlights.map((item) => (
                      <li key={item}>
                        <Check size={16} className={styles.checkIcon} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div style={{ paddingTop: "12px" }}>
                  <ButtonLink href="/contact" variant="secondary">
                    Apply for this role
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <SectionDivider />

      <section className={styles.section} aria-labelledby="culture-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.eyebrow}>How We Work</span>
              <h2 id="culture-heading">Principles that shape our culture</h2>
            </div>
          </div>
          <div className={styles.gridFour}>
            {cultureValues.map((value) => (
              <div key={value.title} className={styles.panel}>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <SectionDivider />

      <section className={styles.section} aria-labelledby="hiring-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.eyebrow}>Hiring Process</span>
              <h2 id="hiring-heading">Transparent from application to offer</h2>
            </div>
          </div>
          <div className={styles.gridFour}>
            {hiringSteps.map((item) => (
              <div key={item.step} className={styles.card}>
                <div>
                  <span className={styles.eyebrow}>Step {item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <SectionDivider />
    </>
  );
}
