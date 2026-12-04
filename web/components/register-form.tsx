"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type RefObject } from "react";

/* ============================================================
   Registration form — UI prototype.

   What is genuinely functional:
   - required-field, email-format, password-length and match validation
   - inline errors + error summary + focus management
   - show/hide passwords, disabled submit while a request is in flight
   - a real POST to /api/register, which currently answers 501

   What is NOT built: account creation, password storage, sessions.
   Passwords never leave this component and are never persisted.
   ============================================================ */

type Values = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
};

type FieldName = keyof Values;
type Errors = Partial<Record<FieldName, string>>;
type Phase = "idle" | "submitting" | "done";

type Outcome = {
  kind: "created" | "unavailable" | "error";
  title: string;
  body: string;
};

const FIELD_ORDER: FieldName[] = [
  "name",
  "email",
  "password",
  "confirmPassword",
  "terms",
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: Values): Errors {
  const errors: Errors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Enter your full name (at least 2 characters).";
  }

  if (values.email.trim() === "") {
    errors.email = "Enter your email address.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Enter a valid email address, like name@example.com.";
  }

  if (values.password.length < 8) {
    errors.password = "Use at least 8 characters.";
  }

  if (values.confirmPassword === "") {
    errors.confirmPassword = "Re-enter your password.";
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match.";
  }

  if (!values.terms) {
    errors.terms = "Please accept the privacy notice and terms to continue.";
  }

  return errors;
}

const labelClass = "block text-sm font-medium text-ink";
const inputBase =
  "mt-1.5 block w-full rounded-xl border bg-surface px-3.5 py-2.5 text-[15px] text-ink transition-colors placeholder:text-ink-soft/70 disabled:opacity-60";
const inputOk =
  "border-line hover:border-ink/20 focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15";
const inputBad =
  "border-red-400 bg-red-50/40 focus:border-red-500 focus:outline-none focus:ring-4 focus:ring-red-100";
const errorClass = "mt-1.5 text-[13px] text-red-700";
const hintClass = "mt-1.5 text-[13px] text-ink-soft";

function Spinner() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-4 w-4 animate-spin"
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="3"
      />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RegisterForm() {
  const [values, setValues] = useState<Values>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [outcome, setOutcome] = useState<Outcome | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLInputElement>(null);
  const termsRef = useRef<HTMLInputElement>(null);
  const outcomeRef = useRef<HTMLDivElement>(null);

  const refs: Record<FieldName, RefObject<HTMLInputElement | null>> = {
    name: nameRef,
    email: emailRef,
    password: passwordRef,
    confirmPassword: confirmRef,
    terms: termsRef,
  };

  // Move focus to the result panel once it replaces the form.
  useEffect(() => {
    if (phase === "done") {
      outcomeRef.current?.focus();
    }
  }, [phase]);

  function update<K extends FieldName>(key: K, value: Values[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (phase === "submitting") return;

    setSubmitAttempted(true);
    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      refs[firstInvalid].current?.focus();
      return;
    }

    setPhase("submitting");
    setOutcome(null);

    try {
      // Only the email is sent. Passwords stay in this component and are
      // never transmitted until a real authentication endpoint exists
      // (SRS SEC-01). Nothing is written to localStorage or cookies.
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: values.email.trim() }),
      });

      if (response.ok) {
        // Only reachable once a real backend accepts the request.
        setOutcome({
          kind: "created",
          title: "Account created.",
          body: "The server accepted the registration.",
        });
      } else {
        const data = (await response.json().catch(() => null)) as {
          error?: { message?: string };
        } | null;
        setOutcome({
          kind: "unavailable",
          title: "Your details passed — but no account was created.",
          body:
            data?.error?.message ??
            "Registration is not available yet. This screen is a UI prototype.",
        });
      }
    } catch {
      setOutcome({
        kind: "error",
        title: "Could not reach the server.",
        body: "Check your connection and try again. Nothing was saved.",
      });
    }

    // Clear the sensitive fields as soon as the attempt finishes.
    setValues((current) => ({
      ...current,
      password: "",
      confirmPassword: "",
    }));
    setShowPassword(false);
    setPhase("done");
  }

  function resetToForm() {
    setPhase("idle");
    setOutcome(null);
    setErrors({});
    setSubmitAttempted(false);
    requestAnimationFrame(() => nameRef.current?.focus());
  }

  const errorCount = FIELD_ORDER.filter((field) => errors[field]).length;

  if (phase === "done" && outcome) {
    return (
      <div
        ref={outcomeRef}
        tabIndex={-1}
        role={outcome.kind === "error" ? "alert" : "status"}
        className="mt-6 rounded-2xl border border-line bg-canvas p-5 focus:outline-none"
      >
        <p
          className={
            outcome.kind === "created"
              ? "text-sm font-semibold text-emerald-700"
              : "text-sm font-semibold text-ink"
          }
        >
          {outcome.title}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          {outcome.body}
        </p>

        {outcome.kind === "unavailable" ? (
          <>
            <p className="mt-4 text-[13px] font-medium text-ink">
              What still needs to be built:
            </p>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-[13px] text-ink-soft">
              <li>A backend endpoint that creates the account server-side.</li>
              <li>
                An established authentication library with password hashing —
                never plaintext (SRS SEC-01).
              </li>
              <li>
                A PostgreSQL users table, HTTP-only session cookies and email
                verification.
              </li>
            </ul>
          </>
        ) : null}

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={resetToForm}
            className="inline-flex items-center justify-center rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#26262c]"
          >
            {outcome.kind === "unavailable" ? "Edit details" : "Try again"}
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/25"
          >
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={phase === "submitting"}
      className="mt-6"
    >
      {submitAttempted && errorCount > 0 ? (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-[13px] text-red-800"
        >
          <p className="font-semibold">
            Please fix {errorCount} {errorCount === 1 ? "field" : "fields"}{" "}
            before continuing:
          </p>
          <ul className="mt-1.5 list-disc space-y-1 pl-5">
            {FIELD_ORDER.filter((field) => errors[field]).map((field) => (
              <li key={field}>
                <button
                  type="button"
                  onClick={() => refs[field].current?.focus()}
                  className="text-left underline underline-offset-2"
                >
                  {errors[field]}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div>
        <label htmlFor="name" className={labelClass}>
          Full name{" "}
          <span className="text-red-600" aria-hidden="true">
            *
          </span>
        </label>
        <input
          ref={nameRef}
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          aria-required="true"
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "error-name" : undefined}
          value={values.name}
          onChange={(event) => update("name", event.target.value)}
          disabled={phase === "submitting"}
          placeholder="e.g. Priya Sharma"
          className={`${inputBase} ${errors.name ? inputBad : inputOk}`}
        />
        {errors.name ? (
          <p id="error-name" className={errorClass}>
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="mt-4">
        <label htmlFor="email" className={labelClass}>
          Email address{" "}
          <span className="text-red-600" aria-hidden="true">
            *
          </span>
        </label>
        <input
          ref={emailRef}
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          aria-required="true"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "error-email" : undefined}
          value={values.email}
          onChange={(event) => update("email", event.target.value)}
          disabled={phase === "submitting"}
          placeholder="name@example.com"
          className={`${inputBase} ${errors.email ? inputBad : inputOk}`}
        />
        {errors.email ? (
          <p id="error-email" className={errorClass}>
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between gap-3">
          <label htmlFor="password" className={labelClass}>
            Password{" "}
            <span className="text-red-600" aria-hidden="true">
              *
            </span>
          </label>
          <button
            type="button"
            onClick={() => setShowPassword((shown) => !shown)}
            aria-pressed={showPassword}
            aria-controls="password confirm-password"
            className="rounded-full px-2 py-1 text-[13px] font-medium text-accent underline underline-offset-2"
          >
            {showPassword ? "Hide passwords" : "Show passwords"}
          </button>
        </div>
        <input
          ref={passwordRef}
          id="password"
          name="password"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          required
          aria-required="true"
          aria-invalid={errors.password ? true : undefined}
          aria-describedby={
            errors.password ? "hint-password error-password" : "hint-password"
          }
          value={values.password}
          onChange={(event) => update("password", event.target.value)}
          disabled={phase === "submitting"}
          className={`${inputBase} ${errors.password ? inputBad : inputOk}`}
        />
        <p id="hint-password" className={hintClass}>
          At least 8 characters.
        </p>
        {errors.password ? (
          <p id="error-password" className={errorClass}>
            {errors.password}
          </p>
        ) : null}
      </div>

      <div className="mt-4">
        <label htmlFor="confirm-password" className={labelClass}>
          Confirm password{" "}
          <span className="text-red-600" aria-hidden="true">
            *
          </span>
        </label>
        <input
          ref={confirmRef}
          id="confirm-password"
          name="confirmPassword"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          required
          aria-required="true"
          aria-invalid={errors.confirmPassword ? true : undefined}
          aria-describedby={
            errors.confirmPassword ? "error-confirm-password" : undefined
          }
          value={values.confirmPassword}
          onChange={(event) => update("confirmPassword", event.target.value)}
          disabled={phase === "submitting"}
          className={`${inputBase} ${
            errors.confirmPassword ? inputBad : inputOk
          }`}
        />
        {errors.confirmPassword ? (
          <p id="error-confirm-password" className={errorClass}>
            {errors.confirmPassword}
          </p>
        ) : null}
      </div>

      <div className="mt-5">
        <label htmlFor="terms" className="flex items-start gap-2.5 text-sm">
          <input
            ref={termsRef}
            id="terms"
            name="terms"
            type="checkbox"
            checked={values.terms}
            onChange={(event) => update("terms", event.target.checked)}
            disabled={phase === "submitting"}
            aria-invalid={errors.terms ? true : undefined}
            aria-describedby={errors.terms ? "error-terms" : undefined}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-line accent-[var(--color-accent)]"
          />
          <span className="text-ink-soft">
            I agree to the{" "}
            <Link
              href="/terms"
              target="_blank"
              className="font-medium text-accent underline underline-offset-2"
            >
              terms of use
              <span className="sr-only"> (opens in a new tab)</span>
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              target="_blank"
              className="font-medium text-accent underline underline-offset-2"
            >
              privacy notice
              <span className="sr-only"> (opens in a new tab)</span>
            </Link>
            .
          </span>
        </label>
        {errors.terms ? (
          <p id="error-terms" className={errorClass}>
            {errors.terms}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={phase === "submitting"}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#26262c] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {phase === "submitting" ? (
          <>
            <Spinner />
            Checking details…
          </>
        ) : (
          "Create account"
        )}
      </button>

      <p className="mt-5 text-center text-sm text-ink-soft">
        Already have an account?{" "}
        <span
          aria-disabled="true"
          title="Login is not built yet"
          className="cursor-not-allowed font-medium text-ink-soft underline decoration-dotted underline-offset-2"
        >
          Log in
        </span>{" "}
        <span className="text-xs">(coming soon)</span>
      </p>
    </form>
  );
}
