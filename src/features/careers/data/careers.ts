export interface CareerRole {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
  highlights: readonly string[];
}

export interface CultureValue {
  title: string;
  description: string;
}

export const openRoles: readonly CareerRole[] = [
  {
    id: "senior-fullstack-engineer",
    title: "Senior Full-Stack Engineer (TypeScript / Next.js)",
    department: "Software Engineering",
    location: "Gandhinagar, India / Hybrid",
    type: "Full-time",
    summary:
      "Lead end-to-end architecture and delivery of web platforms, APIs, and design-system-driven interfaces for international clients.",
    highlights: [
      "4+ years shipping production TypeScript, React, and Node.js applications",
      "Strong grasp of relational data modelling and API design",
      "Comfort mentoring engineers and collaborating directly with client stakeholders",
    ],
  },
  {
    id: "product-designer-ui-ux",
    title: "Product Designer (UI/UX & Design Systems)",
    department: "Product Design",
    location: "Gandhinagar, India / Hybrid",
    type: "Full-time",
    summary:
      "Shape clear, accessible product experiences, complex dashboards, and tokenised design systems in close partnership with engineering.",
    highlights: [
      "Portfolio demonstrating B2B workflows, web apps, and responsive design systems",
      "Deep understanding of typography, spacing, and WCAG accessibility",
      "Collaborative approach from discovery workshops through engineering QA",
    ],
  },
  {
    id: "ai-automation-engineer",
    title: "AI & Automation Engineer",
    department: "AI & Automation",
    location: "Gandhinagar, India / Remote",
    type: "Full-time",
    summary:
      "Build production LLM workflows, document pipelines, and robust API integrations that solve real operational challenges.",
    highlights: [
      "Hands-on experience with Python or TypeScript backend services",
      "Experience designing retrieval pipelines, tool calling, and evaluation harnesses",
      "Pragmatic focus on reliability, latency, and data security",
    ],
  },
  {
    id: "cloud-devops-engineer",
    title: "Cloud & DevOps Engineer",
    department: "Cloud & Infrastructure",
    location: "Gandhinagar, India / Hybrid",
    type: "Full-time",
    summary:
      "Design Infrastructure as Code, CI/CD pipelines, and observability stacks supporting mission-critical client applications.",
    highlights: [
      "Experience with AWS or GCP, Docker, Terraform, and GitHub Actions",
      "Strong security, monitoring, and incident-response fundamentals",
      "Passion for developer experience and reliable release automation",
    ],
  },
];

export const cultureValues: readonly CultureValue[] = [
  {
    title: "Craft over shortcuts",
    description:
      "We care about clean architecture, readable code, and thoughtful interfaces that hold up years after launch.",
  },
  {
    title: "Direct ownership",
    description:
      "Engineers and designers work directly with founders and product leaders—no layers of telephone between problem and solution.",
  },
  {
    title: "Calm, predictable delivery",
    description:
      "Clear scopes, written decisions, and steady milestones beat heroics and last-minute crunch every time.",
  },
  {
    title: "Continuous learning",
    description:
      "Across 20+ industries and modern stacks, every project is an opportunity to sharpen your craft and expand your impact.",
  },
];

export const hiringSteps: readonly { step: string; title: string; description: string }[] = [
  {
    step: "01",
    title: "Introductory conversation",
    description: "A 30-minute discussion about your background, interests, and how QuickOps works.",
  },
  {
    step: "02",
    title: "Practical craft session",
    description: "A realistic architecture, coding, or design walkthrough—no trick whiteboard puzzles.",
  },
  {
    step: "03",
    title: "Team & leadership chat",
    description: "Meet the people you will collaborate with and align on expectations, growth, and role scope.",
  },
  {
    step: "04",
    title: "Offer & onboarding",
    description: "Clear offer details and a structured first-30-days onboarding plan.",
  },
];
