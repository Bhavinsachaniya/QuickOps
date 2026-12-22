"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "@/components/atoms/Button";
import { Typography } from "@/components/atoms/Typography";
import { FormField } from "@/components/molecules/FormField";
import { AuthenticationLayout } from "@/components/templates/AuthenticationLayout";

export function LoginPage() {
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return <AuthenticationLayout><span className="eyebrow">WELCOME BACK</span><Typography as="h1">Sign in to QuickOps</Typography><Typography tone="muted">This demo form shows how molecules compose a page.</Typography><form onSubmit={handleSubmit} className="login-form"><FormField id="email" label="Email address" type="email" placeholder="you@example.com" autoComplete="email" required /><FormField id="password" label="Password" type="password" placeholder="Enter your password" autoComplete="current-password" required minLength={6} /><Button type="submit">Sign in</Button></form>{submitted && <p className="form-message" role="status">Demo form submitted. Connect your authentication provider here.</p>}<Link className="back-link" href="/">← Back to dashboard</Link></AuthenticationLayout>;
}
