export type EngagementModelSlug =
  | "project-based"
  | "dedicated-team"
  | "technology-partnership";

export interface EngagementModelOption {
  slug: EngagementModelSlug;
  label: string;
}

export const ENGAGEMENT_MODELS: readonly EngagementModelOption[] = [
  { slug: "project-based", label: "Project-based" },
  { slug: "dedicated-team", label: "Dedicated team" },
  { slug: "technology-partnership", label: "Technology partnership" },
] as const;

export const DEFAULT_ENGAGEMENT_MODEL: EngagementModelSlug = "project-based";

export const TIMELINE_OPTIONS = [
  "Immediate (within 2 weeks)",
  "1–2 months",
  "3–6 months",
  "Flexible / Exploring",
] as const;

export const BUDGET_OPTIONS = [
  "Under $25k",
  "$25k – $50k",
  "$50k – $100k",
  "$100k+",
  "To be discussed",
] as const;

export const DISCOVERY_TIME_SLOTS = [
  "10:00 AM",
  "11:30 AM",
  "2:00 PM",
  "4:00 PM",
] as const;

export function resolveEngagementModel(
  param: string | null | undefined,
): EngagementModelSlug {
  if (!param) return DEFAULT_ENGAGEMENT_MODEL;
  const normalized = param.trim().toLowerCase();
  const match = ENGAGEMENT_MODELS.find(
    (item) =>
      item.slug === normalized || item.label.toLowerCase() === normalized,
  );
  return match ? match.slug : DEFAULT_ENGAGEMENT_MODEL;
}

export function getEngagementModelLabel(slug: EngagementModelSlug): string {
  return (
    ENGAGEMENT_MODELS.find((item) => item.slug === slug)?.label ??
    "Project-based"
  );
}

function sanitizePublicUrl(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function getInquiryEndpoint(): string | null {
  return sanitizePublicUrl(process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT);
}

export function getBookingUrl(): string | null {
  return sanitizePublicUrl(process.env.NEXT_PUBLIC_BOOKING_URL);
}
