"use client";

import type { ReactNode } from "react";
import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";

export type EngagementModelSlug =
  | "project-based"
  | "dedicated-team"
  | "technology-partnership";

export type EngagementModelTone = "cyan" | "lavender" | "blue";

export interface EngagementModel {
  slug: EngagementModelSlug;
  title: string;
  badge: string;
  description: string;
  billingModel: string;
  typicalTimeline: string;
  teamComposition: string;
  bestFit: string;
  managementStyle: string;
  features: readonly string[];
  cta: string;
  variant: "primary" | "secondary";
  tone: EngagementModelTone;
  emailSubject: string;
  emailBody: string;
}

export const ENGAGEMENT_MODELS: readonly EngagementModel[] = [
  {
    slug: "project-based",
    title: "Project-based",
    badge: "Fixed scope",
    description:
      "For businesses with a defined product or development requirement.",
    billingModel: "Fixed-price or milestone billing",
    typicalTimeline: "4–12 weeks",
    teamComposition: "PM, UI/UX Designer, 1–3 Engineers",
    bestFit: "MVPs, product launches & well-defined builds",
    managementStyle: "QuickOps-led milestone delivery",
    features: [
      "Defined project scope",
      "Agreed deliverables",
      "Project milestones",
      "Tailored proposal",
    ],
    cta: "Request a quote",
    variant: "secondary",
    tone: "cyan",
    emailSubject: "Project-based inquiry — Fixed scope engagement",
    emailBody: [
      "Hi QuickOps team,",
      "",
      "I'm interested in a Project-based (Fixed scope) engagement.",
      "",
      "Project overview:",
      "Target timeline (typical: 4–12 weeks):",
      "Key deliverables or goals:",
      "",
      "Looking forward to discussing next steps.",
    ].join("\n"),
  },
  {
    slug: "dedicated-team",
    title: "Dedicated team",
    badge: "Monthly retainer",
    description:
      "For businesses requiring ongoing design or engineering capabilities.",
    billingModel: "Monthly retainer per team",
    typicalTimeline: "3–12+ months",
    teamComposition: "Tech Lead, 2–5 Engineers, QA & Design",
    bestFit: "Scaling roadmaps & continuous product delivery",
    managementStyle: "Co-managed sprints with your team",
    features: [
      "Dedicated specialists",
      "Collaborative planning",
      "Flexible development scope",
      "Ongoing communication",
    ],
    cta: "Discuss your team",
    variant: "primary",
    tone: "lavender",
    emailSubject: "Dedicated team inquiry — Monthly retainer",
    emailBody: [
      "Hi QuickOps team,",
      "",
      "I'm interested in a Dedicated team (Monthly retainer) engagement.",
      "",
      "Roles or capabilities needed:",
      "Target start date & duration (typical: 3–12+ months):",
      "Current product or roadmap context:",
      "",
      "Looking forward to discussing next steps.",
    ].join("\n"),
  },
  {
    slug: "technology-partnership",
    title: "Technology partnership",
    badge: "Long-term advisory",
    description:
      "For businesses looking for continued product development and technical support.",
    billingModel: "Retainer + advisory partnership",
    typicalTimeline: "6+ months ongoing",
    teamComposition: "Principal Architect, Senior Engineers & DevOps",
    bestFit: "Legacy modernisation & long-term technical ownership",
    managementStyle: "Shared roadmap & executive technical advisory",
    features: [
      "Long-term collaboration",
      "Technology planning",
      "Product modernisation",
      "Ongoing development support",
    ],
    cta: "Get in touch",
    variant: "secondary",
    tone: "blue",
    emailSubject: "Technology partnership inquiry — Long-term advisory",
    emailBody: [
      "Hi QuickOps team,",
      "",
      "I'm interested in a Technology partnership (Long-term advisory) engagement.",
      "",
      "Strategic goals or modernisation priorities:",
      "Current technology stack & challenges:",
      "Preferred cadence for an initial conversation:",
      "",
      "Looking forward to discussing next steps.",
    ].join("\n"),
  },
] as const;

export const DEFAULT_INQUIRY_EMAIL = "hello@quickops.in";

const MODEL_BY_SLUG: Record<EngagementModelSlug, EngagementModel> = {
  "project-based": ENGAGEMENT_MODELS[0],
  "dedicated-team": ENGAGEMENT_MODELS[1],
  "technology-partnership": ENGAGEMENT_MODELS[2],
};

export function isEngagementModelSlug(
  value: string | null | undefined,
): value is EngagementModelSlug {
  if (!value) return false;
  return Object.prototype.hasOwnProperty.call(MODEL_BY_SLUG, value);
}

export function getEngagementModel(
  slug: EngagementModelSlug | null,
): EngagementModel | null {
  if (!slug) return null;
  return MODEL_BY_SLUG[slug] ?? null;
}

export function parseModelFromHash(hash: string): EngagementModelSlug | null {
  if (!hash) return null;
  const queryIndex = hash.indexOf("?");
  if (queryIndex === -1) return null;
  const params = new URLSearchParams(hash.slice(queryIndex + 1));
  const raw = params.get("model");
  return isEngagementModelSlug(raw) ? raw : null;
}

export function buildInquiryMailto(model: EngagementModel | null): string {
  if (!model) {
    return `mailto:${DEFAULT_INQUIRY_EMAIL}`;
  }
  const subject = encodeURIComponent(model.emailSubject);
  const body = encodeURIComponent(model.emailBody);
  return `mailto:${DEFAULT_INQUIRY_EMAIL}?subject=${subject}&body=${body}`;
}

export function scrollToContactSection() {
  if (typeof window === "undefined") return;
  const contactElement = document.getElementById("contact");
  if (!contactElement) return;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  contactElement.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
}

let initialized = false;
let currentSlug: EngagementModelSlug | null = null;
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function syncFromWindowHash() {
  if (typeof window === "undefined") return;
  const next = parseModelFromHash(window.location.hash);
  if (!initialized || next !== currentSlug) {
    initialized = true;
    currentSlug = next;
    notifyListeners();
  }
}

function subscribe(listener: () => void) {
  const wasEmpty = listeners.size === 0;
  listeners.add(listener);
  if (wasEmpty && typeof window !== "undefined") {
    window.addEventListener("hashchange", syncFromWindowHash);
    window.addEventListener("popstate", syncFromWindowHash);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && typeof window !== "undefined") {
      window.removeEventListener("hashchange", syncFromWindowHash);
      window.removeEventListener("popstate", syncFromWindowHash);
    }
  };
}

function getSnapshot(): EngagementModelSlug | null {
  if (typeof window === "undefined") return null;
  if (!initialized) {
    initialized = true;
    currentSlug = parseModelFromHash(window.location.hash);
  }
  return currentSlug;
}

function getServerSnapshot(): EngagementModelSlug | null {
  return null;
}

function setStoreModel(
  slug: EngagementModelSlug | null,
  options?: { replaceHistory?: boolean },
) {
  initialized = true;
  currentSlug = slug;

  if (typeof window !== "undefined") {
    const nextHash = slug ? `#contact?model=${slug}` : "#contact";
    if (slug || window.location.hash.startsWith("#contact?")) {
      if (options?.replaceHistory) {
        window.history.replaceState(null, "", nextHash);
      } else {
        window.history.pushState(null, "", nextHash);
      }
    }
  }

  notifyListeners();
}

interface InquiryContextValue {
  selectedModelSlug: EngagementModelSlug | null;
  selectedModel: EngagementModel | null;
  selectModel: (
    slug: EngagementModelSlug,
    options?: { scroll?: boolean; replaceHistory?: boolean },
  ) => void;
  clearModel: () => void;
}

const InquiryContext = createContext<InquiryContextValue | null>(null);

export function InquiryProvider({ children }: { children: ReactNode }) {
  const selectedModelSlug = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.location.hash.startsWith("#contact?")
    ) {
      scrollToContactSection();
    }
  }, []);

  const selectModel = useCallback(
    (
      slug: EngagementModelSlug,
      options?: { scroll?: boolean; replaceHistory?: boolean },
    ) => {
      setStoreModel(slug, { replaceHistory: options?.replaceHistory });
      if (options?.scroll) {
        scrollToContactSection();
      }
    },
    [],
  );

  const clearModel = useCallback(() => {
    setStoreModel(null, { replaceHistory: true });
  }, []);

  const value = useMemo<InquiryContextValue>(
    () => ({
      selectedModelSlug,
      selectedModel: getEngagementModel(selectedModelSlug),
      selectModel,
      clearModel,
    }),
    [selectedModelSlug, selectModel, clearModel],
  );

  return (
    <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>
  );
}

export function useInquiry(): InquiryContextValue {
  const context = useContext(InquiryContext);
  if (!context) {
    throw new Error("useInquiry must be used within an InquiryProvider");
  }
  return context;
}
