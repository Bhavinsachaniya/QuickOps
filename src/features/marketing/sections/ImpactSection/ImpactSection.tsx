"use client";

import { useEffect, useRef } from "react";
import styles from "./ImpactSection.module.css";

const metrics = [
  {
    count: 90,
    suffix: "%",
    description: "Client satisfaction with repeat enterprise partnerships.",
  },
  {
    count: 700,
    suffix: "+",
    description: "Production projects successfully delivered.",
  },
  {
    count: 20,
    suffix: "+",
    description: "Industries served across 25+ countries.",
  },
] as const;

export function ImpactSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      return;
    }

    const elements = [...grid.querySelectorAll<HTMLElement>("[data-count]")];
    const rafIds: number[] = [];
    let hasAnimated = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || hasAnimated) return;
        hasAnimated = true;
        observer.disconnect();

        const duration = 900;
        const startTime = performance.now();

        const animate = (now: number) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);

          elements.forEach((element) => {
            const target = Number(element.dataset.count);
            const suffix = element.dataset.suffix ?? "";
            const baseline = Math.max(1, Math.round(target * 0.72));
            const current =
              progress >= 1
                ? target
                : Math.round(baseline + (target - baseline) * eased);
            element.textContent = `${current}${suffix}`;
          });

          if (progress < 1) {
            rafIds.push(requestAnimationFrame(animate));
          }
        };

        rafIds.push(requestAnimationFrame(animate));
      },
      { threshold: 0.2 },
    );

    observer.observe(grid);

    return () => {
      observer.disconnect();
      rafIds.forEach((id) => cancelAnimationFrame(id));
    };
  }, []);

  return (
    <section className={styles.section} aria-labelledby="impact-heading">
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 id="impact-heading">Global reach. Measurable impact.</h2>
          <p>
            We build lasting partnerships by delivering dependable technology
            solutions that support businesses across industries and borders.
          </p>
        </header>
        <div ref={gridRef} className={styles.grid}>
          {metrics.map((metric) => (
            <div className={styles.cell} key={metric.count}>
              <strong
                className={styles.value}
                data-count={metric.count}
                data-suffix={metric.suffix}
              >
                {`${metric.count}${metric.suffix}`}
              </strong>
              <span className={styles.bar} aria-hidden="true" />
              <p className={styles.description}>{metric.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
