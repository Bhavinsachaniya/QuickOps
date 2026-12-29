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

    const setFinalCounts = () => {
      counters.forEach(({ element, target, suffix }) => {
        element.textContent = `${target}${suffix}`;
      });
    };

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      setFinalCounts();
      return;
    }

    counters.forEach(({ element, suffix }) => {
      element.textContent = `0${suffix}`;
    });

    const duration = 3800;
    let rafId: number | undefined;
    let startTime: number | undefined;

    const step = (now: number) => {
      if (startTime === undefined) {
        startTime = now;
      }
      const progress = Math.min((now - startTime) / duration, 1);
      counters.forEach(({ element, target, suffix }) => {
        element.textContent = `${Math.round(target * progress)}${suffix}`;
      });
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setFinalCounts();
        rafId = undefined;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        rafId = window.requestAnimationFrame(step);
      },
      { threshold: 0.15 },
    );

    observer.observe(grid);

    return () => {
      observer.disconnect();
      if (rafId !== undefined) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return <section className={styles.section} aria-labelledby="impact-heading"><div className={styles.container}><header className={styles.header}><h2 id="impact-heading">Global reach. Measurable impact.</h2><p>We build lasting partnerships by delivering dependable technology solutions that support businesses across industries and borders.</p></header><div ref={gridRef} className={styles.grid}>{metrics.map((metric) => <div className={styles.cell} key={metric.count}><strong className={styles.value} data-count={metric.count} data-suffix={metric.suffix} aria-label={`${metric.count}${metric.suffix}`}>0{metric.suffix}</strong><span className={styles.bar} aria-hidden="true" /><p className={styles.description}>{metric.description}</p></div>)}</div></div></section>;
}
