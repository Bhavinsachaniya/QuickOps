export interface ImpactMetric {
  count: number;
  suffix: string;
  description: string;
}

export const impactMetrics: readonly ImpactMetric[] = [
  { count: 90, suffix: "%", description: "Client satisfaction with strong repeat partnerships." },
  { count: 700, suffix: "+", description: "Projects successfully delivered." },
  { count: 20, suffix: "+", description: "Industries served across 25+ countries." },
];
