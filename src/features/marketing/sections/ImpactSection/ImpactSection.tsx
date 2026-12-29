"use client";

import { useEffect, useRef } from "react";
import { impactMetrics } from "@/features/marketing/data/impact";
import styles from "./ImpactSection.module.css";

export function ImpactSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    let disposed = false;
    let observer: IntersectionObserver | undefined;
    const counters = [...grid.querySelectorAll<HTMLElement>("[data-count]")].map((element) => ({
      element,
      target: Number(element.dataset.count),
      suffix: element.dataset.suffix ?? "",
      state: { count: 0 },
    }));
    let stopAnimations = () => {};

    counters.forEach(({ element, suffix }) => {
      element.textContent = `0${suffix}`;
    });

    import("jquery")
      .then(({ default: $ }) => {
        if (disposed) return;
        observer = new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return;
            observer?.disconnect();
            counters.forEach(({ element, target, suffix, state }) => {
              $(state).animate(
                { count: target },
                {
                  duration: 3800,
                  easing: "linear",
                  queue: false,
                  step: (value) => {
                    element.textContent = `${Math.round(value)}${suffix}`;
                  },
                  complete: () => {
                    element.textContent = `${target}${suffix}`;
                  },
                },
              );
            });
          },
          { threshold: 0.15 },
        );
        observer.observe(grid);
        stopAnimations = () => counters.forEach(({ state }) => $(state).stop(true, false));
      })
      .catch(() => {
        counters.forEach(({ element, target, suffix }) => {
          element.textContent = `${target}${suffix}`;
        });
      });

    return () => {
      disposed = true;
      observer?.disconnect();
      stopAnimations();
    };
  }, []);

  return (
    <section className={styles.section} aria-labelledby="impact-heading">
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 id="impact-heading">Global reach. Measurable impact.</h2>
          <p>
            We build lasting partnerships by delivering dependable technology solutions that support
            businesses across industries and borders.
          </p>
        </header>
        <div ref={gridRef} className={styles.grid}>
          {impactMetrics.map((metric) => (
            <div className={styles.cell} key={metric.count}>
              <strong
                className={styles.value}
                data-count={metric.count}
                data-suffix={metric.suffix}
                aria-label={`${metric.count}${metric.suffix}`}
              >
                0{metric.suffix}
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
