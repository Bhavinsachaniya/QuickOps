export type EngagementTone = "cyan" | "lavender" | "blue";

export interface EngagementModel {
  title: string;
  description: string;
  features: readonly string[];
  cta: string;
  variant: "primary" | "secondary";
  tone: EngagementTone;
}

export const engagementModels: readonly EngagementModel[] = [
  {
    title: "Project-based",
    description: "For businesses with a defined product or development requirement.",
    features: [
      "Defined project scope",
      "Agreed deliverables",
      "Project milestones",
      "Tailored proposal",
    ],
    cta: "Request a quote",
    variant: "secondary",
    tone: "cyan",
  },
  {
    title: "Dedicated team",
    description: "For businesses requiring ongoing design or engineering capabilities.",
    features: [
      "Dedicated specialists",
      "Collaborative planning",
      "Flexible development scope",
      "Ongoing communication",
    ],
    cta: "Discuss your team",
    variant: "primary",
    tone: "lavender",
  },
  {
    title: "Technology partnership",
    description:
      "For businesses looking for continued product development and technical support.",
    features: [
      "Long-term collaboration",
      "Technology planning",
      "Product modernisation",
      "Ongoing development support",
    ],
    cta: "Get in touch",
    variant: "secondary",
    tone: "blue",
  },
];
