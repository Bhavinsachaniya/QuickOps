import { Code, Layout, MagnifyingGlass, TrendUp } from "@phosphor-icons/react/dist/ssr";
import styles from "./ProcessSection.module.css";

const stages = [
  { title: "Discover", description: "Understand business requirements and define priorities.", tone: "peach" },
  { title: "Design", description: "Establish the product experience and technical direction.", tone: "cyan" },
  { title: "Build", description: "Develop, test and prepare the solution for release.", tone: "lavender" },
  { title: "Evolve", description: "Support ongoing improvements based on actual needs.", tone: "mint" },
] as const;

function StageIcon({ index }: { index: number }) {
  const shared = { size: 24, "aria-hidden": true as const };
  if (index === 0) return <MagnifyingGlass {...shared} />;
  if (index === 1) return <Layout {...shared} />;
  if (index === 2) return <Code {...shared} />;
  return <TrendUp {...shared} />;
}

export function ProcessSection() {
  return <section id="process" className={styles.section} aria-labelledby="process-heading"><div className={styles.container}><header className={styles.header}><h2 id="process-heading">Clarity from the first conversation.</h2><p>A straightforward approach that connects your business objectives with the right design and engineering decisions.</p></header><div className={styles.stages}>{stages.map((stage, index) => <div className={styles.stage} key={stage.title}><div className={`${styles.icon} ${styles[stage.tone]}`}><StageIcon index={index} /></div><div><h3>{stage.title}</h3><p>{stage.description}</p></div></div>)}</div></div></section>;
}
