"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { CONTACT_EMAIL, FORM_ENDPOINT } from "@/lib/site";

type FieldName = "name" | "email" | "website" | "message";

type Values = Record<FieldName, string> & { honey: string };

type Errors = Partial<Record<FieldName, string>>;

type Status = "idle" | "submitting" | "success" | "error";

const emptyValues: Values = {
  name: "",
  email: "",
  website: "",
  message: "",
  honey: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizeWebsite(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  const withProtocol = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  let url: URL;
  try {
    url = new URL(withProtocol);
  } catch {
    return null;
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") return null;
  if (url.username || url.password) return null;
  if (!url.hostname.includes(".")) return null;

  const path = url.pathname === "/" ? "" : url.pathname.replace(/\/+$/, "");
  return `${url.origin}${path}${url.search}${url.hash}`;
}

function validate(values: Values): Errors {
  const errors: Errors = {};
  const name = values.name.trim().replace(/\s+/g, " ");
  const email = values.email.trim();
  const message = values.message.trim();

  if (name.length < 1 || name.length > 100) {
    errors.name = "Enter your name.";
  }

  if (!emailPattern.test(email) || email.length > 254) {
    errors.email = "Enter a valid email address.";
  }

  if (!normalizeWebsite(values.website)) {
    errors.website = "Enter a valid website URL.";
  }

  if (message.length > 2000) {
    errors.message = "Keep the message under 2,000 characters.";
  }

  return errors;
}

function isAccepted(payload: unknown): boolean {
  if (!payload || typeof payload !== "object" || !("success" in payload)) {
    return true;
  }

  const success = (payload as { success: unknown }).success;
  return success === true || success === "true";
}

const fieldClassName =
  "mt-2 w-full border-b border-field bg-transparent py-3 text-base text-ink focus:border-ink";

export function AuditForm() {
  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const successRef = useRef<HTMLHeadingElement>(null);
  const pendingFocus = useRef<FieldName | null>(null);
  const baseId = useId();

  useEffect(() => {
    if (status === "success") {
      successRef.current?.focus();
    }
  }, [status]);

  useEffect(() => {
    const field = pendingFocus.current;
    if (!field) return;
    pendingFocus.current = null;
    document.getElementById(`${baseId}-${field}`)?.focus();
  }, [errors, baseId]);

  function update(field: keyof Values, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (field !== "honey" && errors[field]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
    if (status === "error") setStatus("idle");
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = (["name", "email", "website", "message"] as const).find(
      (field) => nextErrors[field],
    );
    if (firstInvalid) {
      pendingFocus.current = firstInvalid;
      return;
    }

    if (values.honey.trim()) {
      setStatus("success");
      return;
    }

    const website = normalizeWebsite(values.website);
    if (!website) return;

    const message = values.message.trim();
    setStatus("submitting");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          Name: values.name.trim().replace(/\s+/g, " "),
          Email: values.email.trim(),
          Website: website,
          ...(message ? { Message: message } : {}),
          _subject: `New free audit request: ${website}`,
          // FormSubmit treats the string "false" as the off switch for its captcha.
          _captcha: "false",
          _template: "table",
          _replyto: values.email.trim(),
          _honey: "",
        }),
      });

      const payload: unknown = await response.json().catch(() => null);
      if (!response.ok || !isAccepted(payload)) {
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border-t border-line pt-8" role="status">
        <h3
          ref={successRef}
          tabIndex={-1}
          className="text-3xl text-ink"
        >
          Request received.
        </h3>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-soft">
          We will review the site and reply by email.
        </p>
      </div>
    );
  }

  return (
    <form
      className="flex min-w-0 flex-col gap-6"
      noValidate
      onSubmit={onSubmit}
      aria-busy={status === "submitting"}
    >
      <div className="honeypot" aria-hidden="true">
        <label htmlFor={`${baseId}-honey`}>Company</label>
        <input
          id={`${baseId}-honey`}
          name="_honey"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.honey}
          onChange={(event) => update("honey", event.target.value)}
        />
      </div>

      <Field
        id={`${baseId}-name`}
        label="Name"
        error={errors.name}
      >
        <input
          id={`${baseId}-name`}
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={100}
          value={values.name}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? `${baseId}-name-error` : undefined}
          className={fieldClassName}
          onChange={(event) => update("name", event.target.value)}
        />
      </Field>

      <Field id={`${baseId}-email`} label="Email" error={errors.email}>
        <input
          id={`${baseId}-email`}
          name="email"
          type="email"
          autoComplete="email"
          autoCapitalize="none"
          inputMode="email"
          required
          maxLength={254}
          spellCheck={false}
          value={values.email}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? `${baseId}-email-error` : undefined}
          className={fieldClassName}
          onChange={(event) => update("email", event.target.value)}
        />
      </Field>

      <Field id={`${baseId}-website`} label="Website" error={errors.website}>
        <input
          id={`${baseId}-website`}
          name="website"
          type="text"
          autoComplete="url"
          autoCapitalize="none"
          inputMode="url"
          required
          spellCheck={false}
          value={values.website}
          aria-invalid={errors.website ? true : undefined}
          aria-describedby={errors.website ? `${baseId}-website-error` : undefined}
          className={fieldClassName}
          onChange={(event) => update("website", event.target.value)}
        />
      </Field>

      <Field
        id={`${baseId}-message`}
        label="Message"
        optional
        error={errors.message}
      >
        <textarea
          id={`${baseId}-message`}
          name="message"
          rows={4}
          maxLength={2000}
          value={values.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? `${baseId}-message-error` : undefined}
          className={`${fieldClassName} min-h-28 resize-none`}
          onChange={(event) => update("message", event.target.value)}
        />
      </Field>

      {status === "error" ? (
        <p className="text-sm text-accent" role="alert">
          We could not send that. Please try again, or email{" "}
          <a className="underline underline-offset-[0.2em]" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      ) : null}

      <button
        type="submit"
        className="inline-flex min-h-12 w-full items-center justify-center bg-ink px-6 text-base font-medium text-paper hover:bg-accent disabled:cursor-wait disabled:bg-ink-soft sm:w-auto"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? "Sending…" : "Request the audit"}
      </button>
      <p className="max-w-sm text-sm leading-relaxed text-muted">
        Name, email, and website are required. We use them only to prepare and
        send your audit.
      </p>
      <noscript>
        <p className="text-sm leading-relaxed text-ink-soft">
          JavaScript is required for the form. Email {CONTACT_EMAIL} with your
          website and we will reply.
        </p>
      </noscript>
    </form>
  );
}

function Field({
  id,
  label,
  optional = false,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
        {optional ? <span className="font-normal text-muted"> (optional)</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-accent">
          {error}
        </p>
      ) : null}
    </div>
  );
}
