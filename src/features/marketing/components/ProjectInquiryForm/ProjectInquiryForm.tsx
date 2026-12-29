"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle,
  EnvelopeSimple,
  WarningCircle,
} from "@phosphor-icons/react";
import { Button } from "@/components/atoms/Button";
import { FormField } from "@/components/molecules/FormField";
import { CalendlyBookingTrigger } from "@/features/marketing/components/CalendlyModal";
import { CopyEmailButton } from "@/features/marketing/components/CopyEmailButton";
import {
  BUDGET_RANGES,
  CONTACT_EMAIL,
  CONTACT_RESPONSE_SLA,
  ENGAGEMENT_MODELS,
  INQUIRY_ENDPOINT,
  buildMailtoFallbackHref,
  getEngagementModelLabel,
  normalizeEngagementModel,
  type EngagementModelValue,
} from "@/features/marketing/config/contact";
import styles from "./ProjectInquiryForm.module.css";

type FormErrors = {
  email?: string;
  name?: string;
  brief?: string;
};

type SubmissionStatus = "idle" | "submitting" | "success" | "error";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateEmail(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return "Please enter your work email address.";
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return "Please enter a valid email address (for example, alex@company.com).";
  }
  return undefined;
}

export function ProjectInquiryForm() {
  const searchParams = useSearchParams();
  const queryModel = normalizeEngagementModel(searchParams.get("model"));
  const querySource = searchParams.get("source")?.trim() || "direct";

  const [isExpanded, setIsExpanded] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [selectedModel, setSelectedModel] = useState<EngagementModelValue | null>(null);
  const [budget, setBudget] = useState("");
  const [brief, setBrief] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [submitErrorMessage, setSubmitErrorMessage] = useState("");

  const engagementModel: EngagementModelValue =
    selectedModel ?? (queryModel || "not-sure");

  function clearFieldError(field: keyof FormErrors) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function handleContinueStep() {
    const emailError = validateEmail(email);
    if (emailError) {
      setErrors({ email: emailError });
      document.getElementById("inquiry-email")?.focus();
      return;
    }

    setErrors({});
    setIsExpanded(true);
    window.requestAnimationFrame(() => {
      document.getElementById("inquiry-name")?.focus();
    });
  }

  function validateAllFields(): FormErrors {
    const nextErrors: FormErrors = {};

    const emailError = validateEmail(email);
    if (emailError) {
      nextErrors.email = emailError;
    }

    if (!name.trim()) {
      nextErrors.name = "Please enter your name so we know who to address.";
    }

    const trimmedBrief = brief.trim();
    if (!trimmedBrief) {
      nextErrors.brief = "Please share a brief overview of your project or goals.";
    } else if (trimmedBrief.length < 10) {
      nextErrors.brief =
        "Please include a few more details (at least 10 characters) so we can prepare a helpful reply.";
    }

    return nextErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isExpanded) {
      handleContinueStep();
      return;
    }

    const validationErrors = validateAllFields();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstInvalidId = validationErrors.email
        ? "inquiry-email"
        : validationErrors.name
          ? "inquiry-name"
          : "inquiry-brief";
      document.getElementById(firstInvalidId)?.focus();
      return;
    }

    setErrors({});
    setSubmitErrorMessage("");

    // Honeypot spam filter: silently accept bot submissions without sending a network request.
    if (honeypot.trim().length > 0) {
      setStatus("success");
      return;
    }

    if (!INQUIRY_ENDPOINT) {
      setStatus("error");
      setSubmitErrorMessage(
        "Direct form delivery is temporarily unavailable. Your details are preserved above — copy our email or open a pre-filled draft to send them right away.",
      );
      return;
    }

    setStatus("submitting");

    const modelLabel = getEngagementModelLabel(engagementModel);
    const payload = {
      email: email.trim(),
      name: name.trim(),
      company: company.trim() || undefined,
      engagementModel,
      engagementModelLabel: modelLabel,
      budget: budget || undefined,
      projectBrief: brief.trim(),
      source: querySource,
      submittedAt: new Date().toISOString(),
      _subject: `QuickOps Project Inquiry — ${modelLabel}`,
    };

    try {
      const response = await fetch(INQUIRY_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setStatus("success");
    } catch {
      setStatus("error");
      setSubmitErrorMessage(
        "We could not reach our inquiry service right now. Your entered details have been preserved — you can retry, copy our email, or send a pre-filled email draft.",
      );
    }
  }

  function handleReset() {
    setEmail("");
    setName("");
    setCompany("");
    setSelectedModel(null);
    setBudget("");
    setBrief("");
    setHoneypot("");
    setErrors({});
    setSubmitErrorMessage("");
    setStatus("idle");
    setIsExpanded(false);
  }

  if (status === "success") {
    const modelLabel = getEngagementModelLabel(engagementModel);
    return (
      <div className={styles.confirmation} role="status" aria-live="polite">
        <span className={styles.confirmationIcon} aria-hidden="true">
          <CheckCircle size={28} weight="fill" />
        </span>
        <h2>Thank you — we&apos;ve received your inquiry.</h2>
        <p className={styles.confirmationCopy}>
          A senior partner at QuickOps will review your project brief and reply to{" "}
          <strong>{email.trim()}</strong> {CONTACT_RESPONSE_SLA}.
        </p>
        <dl className={styles.summaryList}>
          <div>
            <dt>Engagement model</dt>
            <dd>{modelLabel}</dd>
          </div>
          {company.trim() && (
            <div>
              <dt>Company</dt>
              <dd>{company.trim()}</dd>
            </div>
          )}
          <div>
            <dt>Expected reply</dt>
            <dd>Within one business day</dd>
          </div>
        </dl>
        <div className={styles.confirmationActions}>
          <CalendlyBookingTrigger
            label="Book a discovery call now"
            variant="primary"
            size="xl"
          />
          <button
            type="button"
            className={styles.textAction}
            onClick={handleReset}
          >
            Send another inquiry
          </button>
        </div>
      </div>
    );
  }

  const mailtoFallbackHref = buildMailtoFallbackHref({
    email: email.trim(),
    name: name.trim(),
    company: company.trim(),
    model: engagementModel,
    budget,
    brief: brief.trim(),
  });

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.formHeader}>
        <div className={styles.stepRow}>
          <span className={styles.stepBadge}>
            {isExpanded ? "Step 2 of 2 · Project details" : "Step 1 of 2 · Start with your email"}
          </span>
          <span className={styles.timeEstimate}>Takes ~2 minutes</span>
        </div>

        {queryModel && (
          <div className={styles.contextPill}>
            <span>Selected engagement:</span>
            <strong>{getEngagementModelLabel(queryModel)}</strong>
          </div>
        )}
      </div>

      {/* Honeypot field for automated spam filtering */}
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="inquiry-website">Leave this field blank</label>
        <input
          id="inquiry-website"
          name="_gotcha"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      <FormField
        id="inquiry-email"
        name="email"
        type="email"
        label="Work email"
        required
        autoComplete="email"
        placeholder="you@company.com"
        hint={
          isExpanded
            ? undefined
            : "We'll only use your email to respond to your inquiry."
        }
        value={email}
        error={errors.email}
        onChange={(event) => {
          setEmail(event.target.value);
          clearFieldError("email");
        }}
      />

      {!isExpanded ? (
        <div className={styles.stepActions}>
          <Button type="submit" size="xl">
            <span className={styles.buttonInner}>
              <span>Continue</span>
              <ArrowRight size={18} aria-hidden="true" />
            </span>
          </Button>
          <button
            type="button"
            className={styles.textAction}
            onClick={() => setIsExpanded(true)}
          >
            Show all project fields
          </button>
        </div>
      ) : (
        <div className={styles.expandedFields}>
          <div className={styles.twoCol}>
            <FormField
              id="inquiry-name"
              name="name"
              type="text"
              label="Full name"
              required
              autoComplete="name"
              placeholder="Alex Rivera"
              value={name}
              error={errors.name}
              onChange={(event) => {
                setName(event.target.value);
                clearFieldError("name");
              }}
            />

            <FormField
              id="inquiry-company"
              name="company"
              type="text"
              label="Company"
              optionalLabel="Optional"
              autoComplete="organization"
              placeholder="Acme Corp"
              value={company}
              onChange={(event) => setCompany(event.target.value)}
            />
          </div>

          <div className={styles.twoCol}>
            <FormField
              as="select"
              id="inquiry-model"
              name="engagementModel"
              label="Engagement model"
              value={engagementModel}
              onChange={(event) =>
                setSelectedModel(event.target.value as EngagementModelValue)
              }
            >
              {ENGAGEMENT_MODELS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </FormField>

            <FormField
              as="select"
              id="inquiry-budget"
              name="budget"
              label="Budget range"
              optionalLabel="Optional"
              value={budget}
              onChange={(event) => setBudget(event.target.value)}
            >
              {BUDGET_RANGES.map((option) => (
                <option key={option.value || "none"} value={option.value}>
                  {option.label}
                </option>
              ))}
            </FormField>
          </div>

          <FormField
            as="textarea"
            id="inquiry-brief"
            name="projectBrief"
            label="Project brief"
            required
            rows={5}
            placeholder="Tell us about what you're building, target timeline, and any technical or product challenges..."
            hint="A few sentences is plenty — we'll follow up with tailored next steps."
            value={brief}
            error={errors.brief}
            onChange={(event) => {
              setBrief(event.target.value);
              clearFieldError("brief");
            }}
          />

          {status === "error" && (
            <div className={styles.errorBanner} role="alert">
              <div className={styles.errorHeader}>
                <WarningCircle size={20} weight="fill" aria-hidden="true" />
                <strong>Unable to send automatically</strong>
              </div>
              <p>{submitErrorMessage}</p>
              <div className={styles.fallbackActions}>
                <CopyEmailButton email={CONTACT_EMAIL} />
                <a className={styles.mailtoLink} href={mailtoFallbackHref}>
                  <EnvelopeSimple size={16} aria-hidden="true" />
                  <span>Open pre-filled email draft</span>
                </a>
              </div>
            </div>
          )}

          <div className={styles.submitRow}>
            <Button
              type="submit"
              size="xl"
              disabled={status === "submitting"}
            >
              {status === "submitting" ? "Sending inquiry..." : "Send project inquiry"}
            </Button>
            <p className={styles.slaNote}>
              We review every inquiry personally and reply {CONTACT_RESPONSE_SLA}.
            </p>
          </div>
        </div>
      )}
    </form>
  );
}
