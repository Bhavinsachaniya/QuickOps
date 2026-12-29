export type AboutTone = "blue" | "peach" | "lavender" | "cyan" | "mint" | "amber";

export interface AboutBenefit {
  title: string;
  copy: string;
  tone: AboutTone;
}

export interface CompanyPrinciple {
  title: string;
  description: string;
}

export const aboutBenefits: readonly AboutBenefit[] = [
  {
    title: "End-to-end expertise",
    copy: "A single partner for strategy, design, development and ongoing support.",
    tone: "blue",
  },
  {
    title: "Business-first thinking",
    copy: "Solutions that align with your goals, users and long-term plans.",
    tone: "peach",
  },
  {
    title: "Scalable engineering",
    copy: "A solid, modern foundation that grows with your business.",
    tone: "lavender",
  },
  {
    title: "Performance and accessibility",
    copy: "High-quality, inclusive digital products that work well for everyone.",
    tone: "cyan",
  },
  {
    title: "Transparent collaboration",
    copy: "Open communication, clear processes and shared progress throughout.",
    tone: "mint",
  },
  {
    title: "Long-term product support",
    copy: "Ongoing care, improvements and technical guidance as your needs evolve.",
    tone: "amber",
  },
];

export const companyPrinciples: readonly CompanyPrinciple[] = [
  {
    title: "Engineering clarity first",
    description:
      "We invest upfront in domain understanding, clean contracts, and simple architectures that remain understandable as teams scale.",
  },
  {
    title: "Design and code in one loop",
    description:
      "Product designers and engineers collaborate from day one so visual craft, accessibility, and real technical constraints stay aligned.",
  },
  {
    title: "Built for international teams",
    description:
      "Headquartered in Gandhinagar, Gujarat, we partner smoothly with startups and enterprises across 25+ countries through structured async updates and overlapping sessions.",
  },
];
