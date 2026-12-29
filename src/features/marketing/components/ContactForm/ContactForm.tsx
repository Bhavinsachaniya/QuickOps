"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/atoms/Button";
import { servicesCatalog } from "@/features/services/data/services";
import styles from "@/features/marketing/styles/subpage.module.css";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState("custom-software");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className={styles.formNotice} role="status" aria-live="polite">
        <h3>Inquiry prepared for QuickOps</h3>
        <p>
          Thank you, {name || "there"}. Our static site does not process server submissions directly
          — please email your brief to{" "}
          <a href={`mailto:hello@quickops.in?subject=${encodeURIComponent(`Project inquiry from ${company || name}`)}&body=${encodeURIComponent(message)}`}>
            hello@quickops.in
          </a>{" "}
          or book a call using our Calendly link, and our engineering team will respond within one
          business day.
        </p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formRow}>
        <div className={styles.field}>
          <label htmlFor="contact-name">Full name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            placeholder="Alex Morgan"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-email">Work email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="alex@company.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
      </div>

      <div className={styles.formRow}>
        <div className={styles.field}>
          <label htmlFor="contact-company">Company</label>
          <input
            id="contact-company"
            name="company"
            type="text"
            placeholder="Acme Corp"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-service">Area of interest</label>
          <select
            id="contact-service"
            name="service"
            value={service}
            onChange={(event) => setService(event.target.value)}
          >
            {servicesCatalog.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-message">Project overview</label>
        <textarea
          id="contact-message"
          name="message"
          required
          placeholder="Tell us about your goals, timeline, and technical requirements..."
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
      </div>

      <div>
        <Button type="submit" size="xl">
          Send project brief
        </Button>
      </div>
    </form>
  );
}
