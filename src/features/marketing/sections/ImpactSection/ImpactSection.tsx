import styles from "./ImpactSection.module.css";

const metrics = [
  {
    value: "90%",
    description: "Client satisfaction with repeat enterprise partnerships.",
  },
  {
    value: "700+",
    description: "Production projects delivered.",
  },
  {
    value: "20+",
    description: "Industries served across 25+ countries.",
  },
] as const;

export function ImpactSection() {
  return (
    <section className={styles.section} aria-labelledby="impact-heading">
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 id="impact-heading">Global reach. Measurable impact.</h2>
          <p>
            We build lasting partnerships by delivering dependable technology solutions that
            support businesses across industries and borders.
          </p>
        </header>
        <div className={styles.grid}>
          {metrics.map((metric) => (
            <div className={styles.cell} key={metric.value}>
              <strong className={styles.value}>{metric.value}</strong>
              <span className={styles.bar} aria-hidden="true" />
              <p className={styles.description}>{metric.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
