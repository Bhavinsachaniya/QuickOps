"use client";

import type { FormEvent } from "react";
import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle } from "@phosphor-icons/react";
import { Button } from "@/components/atoms/Button";
import { FormField } from "@/components/molecules/FormField";
import {
  BUDGET_OPTIONS,
  DISCOVERY_TIME_SLOTS,
  ENGAGEMENT_MODELS,
  TIMELINE_OPTIONS,
  getBookingUrl,
  getEngagementModelLabel,
  getInquiryEndpoint,
  resolveEngagementModel,
  type EngagementModelSlug,
} from "./constants";
import styles from "./ContactPageContent.module.css";

interface FormValues {
  fullName: string;
  workEmail: string;
  company: string;
  targetTimeline: string;
  budgetRange: string;
  projectBrief: string;
  website: string; // honeypot
}

type FormFieldKey = "fullName" | "workEmail" | "company" | "projectBrief";
type FormErrors = Partial<Record<FormFieldKey, string>>;

interface CalendarCell {
  key: string;
  dayNumber: number;
  isCurrentMonth: boolean;
  isSelectable: boolean;
  isoDate: string;
  displayDate: string;
}

const WEEKDAY_HEADERS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] as const;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_VALUES: FormValues = {
  fullName: "",
  workEmail: "",
  company: "",
  targetTimeline: TIMELINE_OPTIONS[1],
  budgetRange: BUDGET_OPTIONS[4],
  projectBrief: "",
  website: "",
};

function buildCalendarMonth(year: number, monthIndex: number): {
  monthLabel: string;
  cells: CalendarCell[];
  defaultSelectedIso: string;
} {
  const monthStart = new Date(year, monthIndex, 1);
  const monthLabel = monthStart.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  // Convert JS Sunday=0..Saturday=6 into Monday=0..Sunday=6
  const startOffset = (monthStart.getDay() + 6) % 7;
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const prevMonthDays = new Date(year, monthIndex, 0).getDate();

  const cells: CalendarCell[] = [];

  for (let i = startOffset - 1; i >= 0; i -= 1) {
    const dayNum = prevMonthDays - i;
    cells.push({
      key: `prev-${dayNum}`,
      dayNumber: dayNum,
      isCurrentMonth: false,
      isSelectable: false,
      isoDate: "",
      displayDate: "",
    });
  }

  let defaultSelectedIso = "";
  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(year, monthIndex, day);
    const dayOfWeek = date.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const isoDate = `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const displayDate = date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    if (!isWeekend && day >= 15 && !defaultSelectedIso) {
      defaultSelectedIso = isoDate;
    }

    cells.push({
      key: isoDate,
      dayNumber: day,
      isCurrentMonth: true,
      isSelectable: !isWeekend,
      isoDate,
      displayDate,
    });
  }

  if (!defaultSelectedIso) {
    defaultSelectedIso =
      cells.find((cell) => cell.isSelectable)?.isoDate ?? "";
  }

  const trailingCount = (7 - (cells.length % 7)) % 7;
  for (let day = 1; day <= trailingCount; day += 1) {
    cells.push({
      key: `next-${day}`,
      dayNumber: day,
      isCurrentMonth: false,
      isSelectable: false,
      isoDate: "",
      displayDate: "",
    });
  }

  return { monthLabel, cells, defaultSelectedIso };
}

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }

  const email = values.workEmail.trim();
  if (!email) {
    errors.workEmail = "Please enter your work email.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.workEmail = "Please enter a valid work email address.";
  }

  if (!values.company.trim()) {
    errors.company = "Please enter your company name.";
  }

  const brief = values.projectBrief.trim();
  if (!brief) {
    errors.projectBrief = "Please share a short summary of your project.";
  } else if (brief.length < 10) {
    errors.projectBrief =
      "Please provide at least a few words about your goals or deliverables.";
  }

  return errors;
}

const EMPTY_SUBSCRIBE = () => () => {};
const SERVER_YEAR_MONTH_KEY = "2026-0";

function getClientYearMonthKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth()}`;
}

function getServerYearMonthKey(): string {
  return SERVER_YEAR_MONTH_KEY;
}

export function ContactPageContent() {
  const searchParams = useSearchParams();
  const modelParam = searchParams.get("model");

  const [modelOverride, setModelOverride] = useState<{
    param: string | null;
    slug: EngagementModelSlug;
  } | null>(null);
  const engagementModel: EngagementModelSlug =
    modelOverride && modelOverride.param === modelParam
      ? modelOverride.slug
      : resolveEngagementModel(modelParam);

  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [submitError, setSubmitError] = useState<string>("");

  const yearMonthKey = useSyncExternalStore(
    EMPTY_SUBSCRIBE,
    getClientYearMonthKey,
    getServerYearMonthKey,
  );
  const [calendarYear, calendarMonth] = yearMonthKey.split("-").map(Number);

  const [selectedDateIso, setSelectedDateIso] = useState<string>("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>(
    DISCOVERY_TIME_SLOTS[1],
  );
  const [preferredCallSlot, setPreferredCallSlot] = useState<string>("");

  const formRef = useRef<HTMLFormElement>(null);

  const bookingUrl = useMemo(() => getBookingUrl(), []);
  const inquiryEndpoint = useMemo(() => getInquiryEndpoint(), []);

  const calendar = useMemo(
    () => buildCalendarMonth(calendarYear, calendarMonth),
    [calendarYear, calendarMonth],
  );

  const activeDateIso =
    selectedDateIso &&
    calendar.cells.some(
      (cell) => cell.isoDate === selectedDateIso && cell.isSelectable,
    )
      ? selectedDateIso
      : calendar.defaultSelectedIso;

  const activeDateDisplay =
    calendar.cells.find((cell) => cell.isoDate === activeDateIso)
      ?.displayDate ?? "";

  function handleFieldChange<K extends keyof FormValues>(
    field: K,
    nextValue: string,
  ) {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (field in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field as FormFieldKey];
        return next;
      });
    }
    if (submitStatus === "error") {
      setSubmitStatus("idle");
      setSubmitError("");
    }
  }

  function focusFirstInvalidField(validationErrors: FormErrors) {
    const order: { key: FormFieldKey; id: string }[] = [
      { key: "fullName", id: "full-name" },
      { key: "workEmail", id: "work-email" },
      { key: "company", id: "company" },
      { key: "projectBrief", id: "project-brief" },
    ];
    const first = order.find((item) => validationErrors[item.key]);
    if (first) {
      const el = formRef.current?.querySelector<HTMLElement>(`#${first.id}`);
      el?.focus();
    }
  }

  async function submitInquiry() {
    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      focusFirstInvalidField(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError("");

    // Honeypot spam protection: silently succeed without dispatching a request
    if (values.website.trim().length > 0) {
      setSubmitStatus("success");
      return;
    }

    if (!inquiryEndpoint) {
      setSubmitStatus("error");
      setSubmitError(
        "Project inquiry submission is not configured for this environment yet. Please book a discovery call on the right or email hello@quickops.in directly.",
      );
      return;
    }

    setSubmitStatus("submitting");

    const payload = {
      fullName: values.fullName.trim(),
      workEmail: values.workEmail.trim(),
      company: values.company.trim(),
      engagementModel,
      engagementModelLabel: getEngagementModelLabel(engagementModel),
      targetTimeline: values.targetTimeline,
      budgetRange: values.budgetRange,
      projectBrief: values.projectBrief.trim(),
      preferredCallSlot: preferredCallSlot || undefined,
      source: "quickops-contact-page",
      submittedAt: new Date().toISOString(),
    };

    try {
      const response = await fetch(inquiryEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setSubmitStatus("success");
    } catch {
      setSubmitStatus("error");
      setSubmitError(
        "We could not deliver your inquiry right now. Please check your connection and try again, or reach us at hello@quickops.in.",
      );
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submitInquiry();
  }

  function handleResetForm() {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitStatus("idle");
    setSubmitError("");
  }

  function handleBookDiscoverySlot() {
    if (bookingUrl) {
      window.open(bookingUrl, "_blank", "noopener,noreferrer");
      return;
    }
    if (activeDateDisplay) {
      setPreferredCallSlot(`${activeDateDisplay} at ${selectedTimeSlot} IST`);
    }
  }

  const engagementLabel = getEngagementModelLabel(engagementModel);

  return (
    <section className={styles.section} aria-labelledby="contact-heading">
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Left Column: Project Scoping Form */}
          <div className={styles.inquiryColumn}>
            <div className={styles.header}>
              <p className={styles.eyebrow}>Start a conversation</p>
              <h1 id="contact-heading" className={styles.heading}>
                Tell us about your project.
              </h1>
              <p className={styles.subtitle}>
                Share your goals and timeline, and our engineering leads will
                respond within one business day.
              </p>
            </div>

            {submitStatus === "success" ? (
              <div
                className={styles.successCard}
                role="status"
                aria-live="polite"
              >
                <span className={styles.successBadge}>
                  <CheckCircle size={16} weight="fill" aria-hidden="true" />
                  Inquiry received
                </span>
                <h2>Thank you, {values.fullName.trim() || "there"}.</h2>
                <p>
                  We have received your project scoping details for{" "}
                  <strong>{engagementLabel}</strong>. A QuickOps engineering
                  lead will review your brief and reply to{" "}
                  <strong>{values.workEmail.trim()}</strong> within one business
                  day.
                </p>
                <dl className={styles.successSummary}>
                  <div>
                    <dt>Engagement model</dt>
                    <dd>{engagementLabel}</dd>
                  </div>
                  <div>
                    <dt>Company</dt>
                    <dd>{values.company.trim()}</dd>
                  </div>
                  <div>
                    <dt>Target timeline</dt>
                    <dd>{values.targetTimeline}</dd>
                  </div>
                  <div>
                    <dt>Budget range</dt>
                    <dd>{values.budgetRange}</dd>
                  </div>
                  {preferredCallSlot && (
                    <div>
                      <dt>Preferred call slot</dt>
                      <dd>{preferredCallSlot}</dd>
                    </div>
                  )}
                </dl>
                <div>
                  <Button
                    type="button"
                    variant="secondary"
                    size="md"
                    onClick={handleResetForm}
                  >
                    Send another inquiry
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div
                  className={styles.modelGroup}
                  role="group"
                  aria-labelledby="engagement-model-label"
                >
                  <span
                    id="engagement-model-label"
                    className={styles.groupLabel}
                  >
                    Engagement model
                  </span>
                  <div className={styles.modelButtons}>
                    {ENGAGEMENT_MODELS.map((option) => {
                      const isActive = engagementModel === option.slug;
                      return (
                        <button
                          key={option.slug}
                          type="button"
                          aria-pressed={isActive}
                          data-model={option.slug}
                          className={`${styles.modelButton} ${
                            isActive ? styles.modelButtonActive : ""
                          }`.trim()}
                          onClick={() =>
                            setModelOverride({
                              param: modelParam,
                              slug: option.slug,
                            })
                          }
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <form
                  ref={formRef}
                  className={styles.form}
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <input
                    type="hidden"
                    name="engagementModel"
                    value={engagementModel}
                  />

                  {/* Honeypot field for spam protection */}
                  <div className={styles.honeypot} aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.website}
                      onChange={(e) =>
                        handleFieldChange("website", e.target.value)
                      }
                    />
                  </div>

                  <div className={styles.formRow}>
                    <FormField
                      id="full-name"
                      name="fullName"
                      label="Full name"
                      type="text"
                      autoComplete="name"
                      placeholder="Aarav Mehta"
                      required
                      value={values.fullName}
                      error={errors.fullName}
                      onChange={(e) =>
                        handleFieldChange("fullName", e.target.value)
                      }
                    />
                    <FormField
                      id="work-email"
                      name="workEmail"
                      label="Work email"
                      type="email"
                      autoComplete="email"
                      placeholder="aarav@company.com"
                      required
                      value={values.workEmail}
                      error={errors.workEmail}
                      onChange={(e) =>
                        handleFieldChange("workEmail", e.target.value)
                      }
                    />
                  </div>

                  <FormField
                    id="company"
                    name="company"
                    label="Company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Acme Technologies"
                    required
                    value={values.company}
                    error={errors.company}
                    onChange={(e) =>
                      handleFieldChange("company", e.target.value)
                    }
                  />

                  <div className={styles.formRow}>
                    <FormField id="target-timeline" label="Target timeline">
                      <select
                        id="target-timeline"
                        name="targetTimeline"
                        className={styles.select}
                        value={values.targetTimeline}
                        onChange={(e) =>
                          handleFieldChange("targetTimeline", e.target.value)
                        }
                      >
                        {TIMELINE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </FormField>

                    <FormField id="budget-range" label="Budget range">
                      <select
                        id="budget-range"
                        name="budgetRange"
                        className={styles.select}
                        value={values.budgetRange}
                        onChange={(e) =>
                          handleFieldChange("budgetRange", e.target.value)
                        }
                      >
                        {BUDGET_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </FormField>
                  </div>

                  <FormField
                    id="project-brief"
                    label="Project brief"
                    required
                    error={errors.projectBrief}
                  >
                    <textarea
                      id="project-brief"
                      name="projectBrief"
                      className={styles.textarea}
                      rows={4}
                      required
                      placeholder="Tell us about your product goals, key deliverables, or technical challenges..."
                      value={values.projectBrief}
                      aria-invalid={errors.projectBrief ? true : undefined}
                      aria-describedby={
                        errors.projectBrief ? "project-brief-error" : undefined
                      }
                      onChange={(e) =>
                        handleFieldChange("projectBrief", e.target.value)
                      }
                    />
                  </FormField>

                  {preferredCallSlot && (
                    <div className={styles.slotBadge} role="status">
                      <span>
                        Preferred discovery call:{" "}
                        <strong>{preferredCallSlot}</strong>
                      </span>
                      <button
                        type="button"
                        className={styles.slotClear}
                        onClick={() => setPreferredCallSlot("")}
                      >
                        Remove
                      </button>
                    </div>
                  )}

                  {submitStatus === "error" && submitError && (
                    <div className={styles.errorBanner} role="alert">
                      <p>{submitError}</p>
                      <button
                        type="button"
                        className={styles.retryButton}
                        onClick={() => void submitInquiry()}
                      >
                        Try again
                      </button>
                    </div>
                  )}

                  <div className={styles.submitRow}>
                    <Button
                      type="submit"
                      variant="primary"
                      size="xl"
                      disabled={submitStatus === "submitting"}
                    >
                      {submitStatus === "submitting"
                        ? "Sending inquiry..."
                        : "Send project inquiry"}
                    </Button>
                  </div>
                </form>
              </>
            )}
          </div>

          {/* Right Column: QuickOps Discovery Call & Direct Contact */}
          <aside
            id="booking"
            className={styles.sidebar}
            aria-labelledby="booking-heading"
          >
            <div className={styles.bookingCard}>
              <div className={styles.bookingHeader}>
                <h2 id="booking-heading">QuickOps Discovery Call</h2>
                <p>30 min consultation · Strategy &amp; Engineering</p>
              </div>

              {bookingUrl ? (
                <>
                  <div className={styles.embedWrap}>
                    <iframe
                      src={bookingUrl}
                      title="QuickOps Discovery Call scheduling"
                      className={styles.embedFrame}
                      loading="lazy"
                    />
                  </div>
                  <div className={styles.bookingAction}>
                    <Button
                      type="button"
                      variant="secondary"
                      size="xl"
                      className={styles.fullWidthButton}
                      onClick={handleBookDiscoverySlot}
                    >
                      Book discovery call
                    </Button>
                  </div>
                  <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.bookingFallbackLink}
                  >
                    Open QuickOps scheduling page in a new tab
                  </a>
                </>
              ) : (
                <>
                  <div className={styles.calendarSection}>
                    <div className={styles.calendarHeader}>
                      <span className={styles.calendarMonth}>
                        {calendar.monthLabel}
                      </span>
                      <span className={styles.calendarTz}>IST (UTC+5:30)</span>
                    </div>

                    <div className={styles.weekdayGrid} aria-hidden="true">
                      {WEEKDAY_HEADERS.map((day) => (
                        <span key={day}>{day}</span>
                      ))}
                    </div>

                    <div
                      className={styles.daysGrid}
                      role="group"
                      aria-label={`Select a date in ${calendar.monthLabel}`}
                    >
                      {calendar.cells.map((cell) => {
                        if (!cell.isSelectable) {
                          return (
                            <span key={cell.key} className={styles.dayMuted}>
                              {cell.dayNumber}
                            </span>
                          );
                        }
                        const isSelected = cell.isoDate === activeDateIso;
                        return (
                          <button
                            key={cell.key}
                            type="button"
                            aria-label={cell.displayDate}
                            aria-pressed={isSelected}
                            className={`${styles.dayButton} ${
                              isSelected ? styles.dayButtonSelected : ""
                            }`.trim()}
                            onClick={() => setSelectedDateIso(cell.isoDate)}
                          >
                            {cell.dayNumber}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className={styles.slotsSection}>
                    <p className={styles.slotsLabel}>Available times</p>
                    <div
                      className={styles.slotsGrid}
                      role="group"
                      aria-label="Available consultation times in IST"
                    >
                      {DISCOVERY_TIME_SLOTS.map((slot) => {
                        const isSelected = selectedTimeSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            aria-pressed={isSelected}
                            className={`${styles.slotButton} ${
                              isSelected ? styles.slotButtonSelected : ""
                            }`.trim()}
                            onClick={() => setSelectedTimeSlot(slot)}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className={styles.bookingAction}>
                    <Button
                      type="button"
                      variant="secondary"
                      size="xl"
                      className={styles.fullWidthButton}
                      onClick={handleBookDiscoverySlot}
                    >
                      Book discovery call
                    </Button>
                  </div>

                  {preferredCallSlot && (
                    <p
                      className={styles.bookingFeedback}
                      role="status"
                      aria-live="polite"
                    >
                      Preferred slot attached to your inquiry:{" "}
                      {preferredCallSlot}.
                    </p>
                  )}
                </>
              )}
            </div>

            <div className={styles.directContact}>
              <p className={styles.directContactTitle}>Direct contact</p>
              <p>
                <a href="mailto:hello@quickops.in">hello@quickops.in</a>
              </p>
              <p>
                <a href="tel:+917622055040">+91 76220 55040</a>
              </p>
              <p>Gandhinagar, Gujarat, India</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
