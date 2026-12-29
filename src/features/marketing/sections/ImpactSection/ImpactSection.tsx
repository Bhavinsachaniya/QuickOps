"use client";

import { useEffect, useRef } from "react";
import styles from "./ImpactSection.module.css";

const metrics = [
  { count: 90, suffix: "%", description: "Client satisfaction with strong repeat partnerships." },
  { count: 700, suffix: "+", description: "Projects successfully delivered." },
  { count: 20, suffix: "+", description: "Industries served across 25+ countries." },
];

export function ImpactSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const counters = [...grid.querySelectorAll<HTMLElement>("[data-count]")].map((element) => ({
      element,
      target: Number(element.dataset.count),
      suffix: element.dataset.suffix ?? "",
    }));

    const showFinalValues = () => {
      counters.forEach(({ element, target, suffix }) => {
        element.textContent = `${target}${suffix}`;
      });
    };

    if (
      typeof IntersectionObserver === "undefined" ||
      typeof window.requestAnimationFrame !== "function" ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      showFinalValues();
      return;
    }

    counters.forEach(({ element, suffix }) => {
      element.textContent = `0${suffix}`;
    });

    const duration = 3800;
    let frameId: number | undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();

        let startTime: number | undefined;
        const tick = (now: number) => {
          if (startTime === undefined) startTime = now;
          const progress = Math.min((now - startTime) / duration, 1);

          counters.forEach(({ element, target, suffix }) => {
            element.textContent = `${Math.round(target * progress)}${suffix}`;
          });

          if (progress < 1) {
            frameId = window.requestAnimationFrame(tick);
          } else {
            showFinalValues();
            frameId = undefined;
          }
        };

        frameId = window.requestAnimationFrame(tick);
      },
      { threshold: 0.15 },
    );

    observer.observe(grid);

    return () => {
      observer.disconnect();
      if (frameId !== undefined) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return <section className={styles.section} aria-labelledby="impact-heading"><div className={styles.container}><header className={styles.header}><h2 id="impact-heading">Global reach. Measurable impact.</h2><p>We build lasting partnerships by delivering dependable technology solutions that support businesses across industries and borders.</p></header><div ref={gridRef} className={styles.grid}>{metrics.map((metric) => <div className={styles.cell} key={metric.count}><strong className={styles.value} data-count={metric.count} data-suffix={metric.suffix} aria-label={`${metric.count}${metric.suffix}`}>0{metric.suffix}</strong><span className={styles.bar} aria-hidden="true" /><p className={styles.description}>{metric.description}</p></div>)}</div></div></section>;
}
