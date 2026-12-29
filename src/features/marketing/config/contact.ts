export const CONTACT_EMAIL = "hello@quickops.in";
export const CONTACT_PHONE_DISPLAY = "+91 76220 55040";
export const CONTACT_PHONE_HREF = "tel:+917622055040";
export const CONTACT_LOCATION = "Gandhinagar, Gujarat, India";
export const CONTACT_RESPONSE_SLA = "within one business day";

const DEFAULT_CALENDLY_URL =
  "https://calendly.com/malaydelwadiya3031/consulting-service";

export const CALENDLY_URL =
  process.env.NEXT_PUBLIC_CALENDLY_URL?.trim() || DEFAULT_CALENDLY_URL;

export const INQUIRY_ENDPOINT =
  process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT?.trim() || "";

export const ENGAGEMENT_MODELS = [
  { value: "project-based", label: "Project-based" },
  { value: "dedicated-team", label: "Dedicated team" },
  { value: "technology-partnership", label: "Technology partnership" },
  { value: "not-sure", label: "Not sure yet / General inquiry" },
] as const;

export type EngagementModelValue = (typeof ENGAGEMENT_MODELS)[number]["value"];

export const BUDGET_RANGES = [
  { value: "", label: "Select a budget range (optional)" },
  { value: "under-25k", label: "Under $25k" },
  { value: "25k-50k", label: "$25k – $50k" },
  { value: "50k-100k", label: "$50k – $100k" },
  { value: "100k-plus", label: "$100k+" },
  { value: "undecided", label: "Not sure yet" },
] as const;

export function normalizeEngagementModel(
  raw: string | null | undefined,
): EngagementModelValue | "" {
  if (!raw) return "";
  const normalized = raw.trim().toLowerCase();
  const match = ENGAGEMENT_MODELS.find((item) => item.value === normalized);
  return match ? match.value : "";
}

export function getEngagementModelLabel(value: string): string {
  const match = ENGAGEMENT_MODELS.find((item) => item.value === value);
  return match ? match.label : "General inquiry";
}

export function buildMailtoFallbackHref(params: {
  email?: string;
  name?: string;
  company?: string;
  model?: string;
  budget?: string;
  brief?: string;
}): string {
  const modelLabel = params.model ? getEngagementModelLabel(params.model) : "Project inquiry";
  const subject = `QuickOps Project Inquiry — ${modelLabel}`;
  const lines = [
    params.name ? `Name: ${params.name}` : null,
    params.email ? `Work email: ${params.email}` : null,
    params.company ? `Company: ${params.company}` : null,
    params.model ? `Engagement model: ${modelLabel}` : null,
    params.budget ? `Estimated budget: ${params.budget}` : null,
    "",
    "Project brief:",
    params.brief || "(Please share your goals, timeline, and key requirements.)",
  ].filter((line) => line !== null);

  const query = new URLSearchParams({
    subject,
    body: lines.join("\n"),
  });

  return `mailto:${CONTACT_EMAIL}?${query.toString()}`;
}
