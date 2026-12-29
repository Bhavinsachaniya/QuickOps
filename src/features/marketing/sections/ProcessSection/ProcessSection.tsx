import { Code, Layout, MagnifyingGlass, TrendUp } from "@phosphor-icons/react/dist/ssr";
import { processStages } from "@/features/marketing/data/process";
import styles from "./ProcessSection.module.css";

function StageIcon({ index }: { index: number }) {
  const shared = { size: 24, "aria-hidden": true as const };
  if (index === 0) return <MagnifyingGlass {...shared} />;
  if (index === 1) return <Layout {...shared} />;
  if (index === 2) return <Code {...shared} />;
  return <TrendUp {...shared} />;
}

export function ProcessSection() {
  return (
    <section id="process" className={styles.section} aria-labelledby="process-heading">
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 id="process-heading">Clarity from the first conversation.</h2>
          <p>
            A straightforward approach that connects your business objectives with the right design
            and engineering decisions.
          </p>
        </header>
        <div className={styles.stages}>
          {processStages.map((stage, index) => (
            <div className={styles.stage} key={stage.title}>
              <div className={`${styles.icon} ${styles[stage.tone]}`}>
                <StageIcon index={index} />
              </div>
              <div>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
