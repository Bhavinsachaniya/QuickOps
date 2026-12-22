"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/atoms/Button";
import { FormField } from "@/components/molecules/FormField";
import styles from "./LoginForm.module.css";

export function LoginForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <form onSubmit={handleSubmit} className={styles.loginForm}>
        <FormField
          id="email"
          label="Email address"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
        <FormField
          id="password"
          label="Password"
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          required
          minLength={6}
        />
        <Button type="submit">Sign in</Button>
      </form>
      {submitted && (
        <p className={styles.formMessage} role="status">
          Demo form submitted. Connect your authentication provider here.
        </p>
      )}
    </>
  );
}

