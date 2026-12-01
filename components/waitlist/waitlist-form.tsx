"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { type AudienceRole } from "./waitlist-context";
import { buttonClass, textActionClass } from "@/components/ui-classes";

const messages: Record<AudienceRole, string> = {
  reader:
    "As a reader, you would receive development updates and opportunities to try the reading experience early.",
  creator:
    "As a creator, you would receive pilot updates and submission information when onboarding opens.",
  both: "You would receive reader updates, early testing opportunities, and creator pilot information.",
};

const fieldLabelClass = "mb-3 block text-base font-bold overflow-anywhere";
const inputControlClass =
  "min-h-[50px] w-full rounded-none border-2 border-border bg-surface p-[13px] text-base text-text placeholder:text-muted aria-[invalid=true]:border-2 aria-[invalid=true]:border-error focus-visible:outline-[3px] focus-visible:outline-secondary focus-visible:outline-offset-[5px]";
const fieldErrorClass = "mt-[7px] max-w-[65ch] text-sm text-error empty:hidden";
const formNoteClass = "mt-[18px] max-w-[65ch] text-sm text-muted";

export function WaitlistForm({
  role,
  collectionEnabled = false,
}: {
  role: AudienceRole;
  collectionEnabled?: boolean;
}) {
  const [ready, setReady] = useState(false);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [consentError, setConsentError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [website, setWebsite] = useState("");
  const submittingRef = useRef(false);
  const [submittedRole, setSubmittedRole] = useState<AudienceRole | null>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    if (submittedRole) resultRef.current?.focus();
  }, [submittedRole]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || submittingRef.current) return;
    setSubmitError("");
    const trimmed = email.trim();
    const input = emailRef.current;
    if (!input) return;
    setEmail(trimmed);
    const emailValid = trimmed.length > 0 && input.validity.valid;
    setEmailError(
      emailValid ? "" : "Enter a valid email address, such as you@example.com.",
    );
    setConsentError(
      consent
        ? ""
        : "Please confirm you’d like development and early-access emails.",
    );
    if (!emailValid) {
      input.focus();
      return;
    }
    if (!consent) {
      consentRef.current?.focus();
      return;
    }

    if (collectionEnabled) {
      submittingRef.current = true;
      setSubmitting(true);
      try {
        const source = new URLSearchParams(window.location.search).get(
          "utm_source",
        );
        const response = await fetch("/api/waitlist/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: trimmed,
            role,
            consent,
            website,
            ...(source && /^[a-z0-9_-]{1,64}$/i.test(source) ? { source } : {}),
          }),
          signal: AbortSignal.timeout(30000),
        });
        const result = await response.json();
        if (!response.ok || result.status !== "pending") {
          setSubmitError(
            typeof result.message === "string"
              ? result.message
              : "We couldn’t complete your signup. Please try again.",
          );
          return;
        }
      } catch {
        setSubmitError(
          "We couldn’t reach the signup service. Your details are still here. Check your connection and try again.",
        );
        return;
      } finally {
        submittingRef.current = false;
        setSubmitting(false);
      }
    }

    setEmail("");
    setSubmittedRole(role);
  }

  function resetSignup() {
    setSubmittedRole(null);
    setEmail("");
    setConsent(false);
    setEmailError("");
    setConsentError("");
    setSubmitError("");
    requestAnimationFrame(() => emailRef.current?.focus());
  }

  return (
    <>
      <form
        id="waitlist-form"
        className="aria-busy:cursor-wait"
        noValidate
        hidden={submittedRole !== null}
        onSubmit={handleSubmit}
        aria-busy={submitting}
      >
        <label className={fieldLabelClass} htmlFor="email">
          Email address
        </label>
        <input
          ref={emailRef}
          id="email"
          className={inputControlClass}
          name={ready ? "email" : undefined}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
          maxLength={254}
          disabled={submitting}
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (event.target.value.trim() && event.target.validity.valid) {
              setEmailError("");
            }
          }}
          aria-invalid={emailError ? true : undefined}
          aria-describedby={
            collectionEnabled ? "email-error" : "email-error form-note"
          }
        />
        <p id="email-error" className={fieldErrorClass} aria-live="polite">
          {emailError}
        </p>

        <label className="mt-3.75 flex items-start gap-3 text-[0.9375rem] leading-normal overflow-anywhere">
          <input
            ref={consentRef}
            className="mt-0.5 h-4.5 w-4.5 shrink-0 accent-secondary focus-visible:outline-[3px] focus-visible:outline-secondary focus-visible:outline-offset-[5px]"
            type="checkbox"
            id="consent"
            required
            disabled={submitting}
            checked={consent}
            onChange={(event) => {
              setConsent(event.target.checked);
              if (event.target.checked) setConsentError("");
            }}
            aria-invalid={consentError ? true : undefined}
            aria-describedby="consent-error"
          />
          <span>
            I’d like 9inetales development and early-access emails. I can
            unsubscribe at any time.
          </span>
        </label>
        <p id="consent-error" className={fieldErrorClass} aria-live="polite">
          {consentError}
        </p>

        {collectionEnabled ? (
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="signup-website">Leave this field empty</label>
            <input
              id="signup-website"
              type="text"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
        ) : null}

        <p id="submit-error" className={fieldErrorClass} role="alert">
          {submitError}
        </p>

        <div
          className={
            collectionEnabled
              ? "mt-6.5 flex justify-end"
              : "mt-6.5 flex flex-wrap items-center justify-between gap-4"
          }
        >
          {!collectionEnabled ? (
            <p id="form-note" className="max-w-[65ch] text-sm text-muted">
              Demo mode: emails are not saved or sent yet.
            </p>
          ) : null}
          <button
            className={buttonClass}
            type="submit"
            disabled={!ready || submitting}
            aria-describedby={
              !collectionEnabled ? "form-note submit-error" : "submit-error"
            }
          >
            {submitting ? "Requesting confirmation…" : "Sign up"}{" "}
            <span aria-hidden="true">↗</span>
          </button>
        </div>

        <noscript>
          <p className={formNoteClass}>
            {collectionEnabled
              ? "Enable JavaScript to join the waitlist."
              : "Enable JavaScript to try the signup preview."}
          </p>
        </noscript>
      </form>

      <div
        ref={resultRef}
        id="signup-result"
        className="focus-visible:outline-[3px] focus-visible:outline-secondary focus-visible:outline-offset-[5px]"
        hidden={submittedRole === null}
        role="status"
        tabIndex={-1}
      >
        <span
          className="mb-5.5 grid h-12 w-12 place-items-center border-2 border-border bg-primary text-[1.7rem]"
          aria-hidden="true"
        >
          ✓
        </span>
        <h3 className="font-display text-[2.75rem] font-extrabold leading-[1.05] tracking-[0.02em] overflow-anywhere">
          {collectionEnabled
            ? "Check your inbox to confirm."
            : "Your first chapter starts here."}
        </h3>
        <p id="signup-message" className="mt-4.5 max-w-[65ch]">
          {collectionEnabled
            ? "For a new, eligible email address, we request a confirmation email. Click its link to join the waitlist, and check spam if it hasn’t arrived."
            : submittedRole
              ? messages[submittedRole]
              : ""}
        </p>
        <p className={formNoteClass}>
          {collectionEnabled
            ? "Already subscribed or previously unsubscribed? This form won’t change your existing preferences or subscription. Repeat requests may not send another email."
            : "This is the confirmation design. No signup was saved and no email will be sent."}
        </p>
        <button
          className={`${textActionClass} mt-5.5`}
          type="button"
          id="reset-signup"
          onClick={resetSignup}
        >
          {collectionEnabled ? "Use another email" : "Try another signup"}{" "}
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </>
  );
}