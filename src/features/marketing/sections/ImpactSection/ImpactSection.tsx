"use client";

import { useEffect, useRef } from "react";
import { Typography } from "@/components/atoms/Typography";
import { Container } from "@/components/layout/Container";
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
    let disposed = false;
    let observer: IntersectionObserver | undefined;
    const counters = [...grid.querySelectorAll<HTMLElement>("[data-count]")].map((element) => ({
      element,
      target: Number(element.dataset.count),
      suffix: element.dataset.suffix ?? "",
      state: { count: 0 },
    }));
    let stopAnimations = () => {};

    counters.forEach(({ element, suffix }) => { element.textContent = `0${suffix}`; });

    import("jquery").then(({ default: $ }) => {
      if (disposed) return;
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer?.disconnect();
        counters.forEach(({ element, target, suffix, state }) => {
          $(state).animate({ count: target }, {
            duration: 3800,
            easing: "linear",
            queue: false,
            step: (value) => { element.textContent = `${Math.round(value)}${suffix}`; },
            complete: () => { element.textContent = `${target}${suffix}`; },
          });
        });
      }, { threshold: 0.15 });
      observer.observe(grid);
      stopAnimations = () => counters.forEach(({ state }) => $(state).stop(true, false));
    }).catch(() => {
      counters.forEach(({ element, target, suffix }) => { element.textContent = `${target}${suffix}`; });
    });

    return () => { disposed = true; observer?.disconnect(); stopAnimations(); };
  }, []);

  return (
    <section className={styles.section} aria-labelledby="impact-heading">
      <Container fullBleedChildren className={styles.inner}>
        <header className={styles.header}>
          <Typography as="h2" id="impact-heading" variant="sectionMd" className={styles.heading}>
            Global reach. Measurable impact.
          </Typography>
          <Typography as="p" variant="body" tone="secondary" className={styles.lead}>
            We build lasting partnerships by delivering dependable technology solutions that support
            businesses across industries and borders.
          </Typography>
        </header>
        <div ref={gridRef} className={styles.grid} data-full-bleed="true">
          {metrics.map((metric) => (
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
              <Typography as="p" className={styles.description}>
                {metric.description}
              </Typography>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
