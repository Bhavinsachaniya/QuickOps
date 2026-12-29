export type ProcessTone = "peach" | "cyan" | "lavender" | "mint";

export interface ProcessStage {
  title: string;
  description: string;
  tone: ProcessTone;
}

export const processStages: readonly ProcessStage[] = [
  { title: "Discover", description: "Understand business requirements and define priorities.", tone: "peach" },
  { title: "Design", description: "Establish the product experience and technical direction.", tone: "cyan" },
  { title: "Build", description: "Develop, test and prepare the solution for release.", tone: "lavender" },
  { title: "Evolve", description: "Support ongoing improvements based on actual needs.", tone: "mint" },
];
