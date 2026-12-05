"use client";

import {
  FocusEvent,
  FormEvent,
  ReactNode,
  useCallback,
  useId,
  useState,
} from "react";
import clsx from "clsx";
import { motion, useReducedMotion } from "framer-motion";

export const MESSAGE_MAX = 1000;
export const HONEYPOT = "company_website";

type FieldErrors = Record<string, string | undefined>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateField(name: string, value: string): string | undefined {
  const v = value.trim();
  if (name === "name" && !v) return "Please tell us your name.";
  if (name === "email") {
    if (!v) return "We need an email to reply.";
    if (!EMAIL_RE.test(v)) return "That email doesn't look quite right.";
  }
  if (name === "message" && !v) return "Add a short message so we know how to help.";
  return undefined;
}

const VALIDATED = ["name", "email", "message"] as const;

export function useInquiry(type: "contact" | "donate") {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  const onBlur = useCallback(
    (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.currentTarget;
      if (!(VALIDATED as readonly string[]).includes(name)) return;
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    },
    [],
  );

  const onInput = useCallback(
    (e: FormEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.currentTarget;
      setErrors((prev) =>
        prev[name] ? { ...prev, [name]: validateField(name, value) } : prev,
      );
    },
    [],
  );

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    const next: FieldErrors = {};
    for (const name of VALIDATED) next[name] = validateField(name, data[name] ?? "");
    setErrors(next);

    const firstInvalid = VALIDATED.find((name) => next[name]);
    if (firstInvalid) {
      const el = form.elements.namedItem(firstInvalid);
      if (el instanceof HTMLElement) el.focus();
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, ...data }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const reset = useCallback(() => {
    setErrors({});
    setStatus("idle");
  }, []);

  return { status, errors, onBlur, onInput, onSubmit, reset };
}

function Label({
  htmlFor,
  children,
  optional,
  aside,
}: {
  htmlFor: string;
  children: ReactNode;
  optional?: boolean;
  aside?: ReactNode;
}) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-3">
      <label
        htmlFor={htmlFor}
        className="text-[11px] font-semibold tracking-[0.14em] text-navy uppercase"
      >
        {children}
      </label>
      {aside ?? (optional ? <span className="text-xs text-ink-muted">Optional</span> : null)}
    </div>
  );
}

function ErrorText({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-700">
      <svg viewBox="0 0 16 16" aria-hidden className="h-3.5 w-3.5 shrink-0">
        <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M8 4.5v4.2M8 11.2v.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      {children}
    </p>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  optional?: boolean;
  placeholder?: string;
  error?: string;
  onBlur?: (e: FocusEvent<HTMLInputElement>) => void;
  onInput?: (e: FormEvent<HTMLInputElement>) => void;
};

export function Field({
  label,
  name,
  type = "text",
  autoComplete,
  optional,
  placeholder,
  error,
  onBlur,
  onInput,
}: FieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div>
      <Label htmlFor={id} optional={optional}>
        {label}
      </Label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        required={!optional}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onBlur={onBlur}
        onInput={onInput}
        className="input-ahero"
      />
      <ErrorText id={errorId}>{error}</ErrorText>
    </div>
  );
}

type TextAreaProps = {
  label: string;
  name: string;
  rows?: number;
  placeholder?: string;
  error?: string;
  onBlur?: (e: FocusEvent<HTMLTextAreaElement>) => void;
  onInput?: (e: FormEvent<HTMLTextAreaElement>) => void;
};

export function TextArea({
  label,
  name,
  rows = 5,
  placeholder,
  error,
  onBlur,
  onInput,
}: TextAreaProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const [length, setLength] = useState(0);
  return (
    <div>
      <Label
        htmlFor={id}
        aside={
          <span
            className={clsx(
              "text-xs tabular-nums",
              length > MESSAGE_MAX * 0.9 ? "text-gold" : "text-ink-muted",
            )}
            aria-live="polite"
          >
            {length} / {MESSAGE_MAX}
          </span>
        }
      >
        {label}
      </Label>
      <textarea
        id={id}
        name={name}
        rows={rows}
        maxLength={MESSAGE_MAX}
        placeholder={placeholder}
        required
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onBlur={onBlur}
        onInput={(e) => {
          setLength(e.currentTarget.value.length);
          onInput?.(e);
        }}
        className="input-ahero resize-y"
      />
      <ErrorText id={errorId}>{error}</ErrorText>
    </div>
  );
}

type Choice = { value: string; label: string };

export function ChoiceChips({
  legend,
  name,
  options,
  defaultValue,
}: {
  legend: string;
  name: string;
  options: readonly Choice[];
  defaultValue?: string;
}) {
  return (
    <fieldset>
      <legend className="mb-2.5 text-[11px] font-semibold tracking-[0.14em] text-navy uppercase">
        {legend}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option.value}
            className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-navy/15 bg-ivory px-3.5 py-2 text-sm font-medium text-navy/80 transition-all duration-200 select-none hover:border-navy/40 hover:text-navy has-[:checked]:border-navy has-[:checked]:bg-navy has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold has-[:focus-visible]:ring-offset-2"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              defaultChecked={option.value === defaultValue}
              className="sr-only"
            />
            <svg
              viewBox="0 0 16 16"
              aria-hidden
              className="hidden h-3.5 w-3.5 text-gold-soft group-has-[:checked]:block"
            >
              <path
                d="M3.5 8.5 6.5 11.5 12.5 4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function SubmitButton({
  loading,
  children,
}: {
  loading: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="submit"
      disabled={loading}
      aria-busy={loading || undefined}
      className="btn-primary w-full sm:w-auto"
    >
      {loading ? (
        <>
          <span
            aria-hidden
            className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
          />
          Sending…
        </>
      ) : (
        children
      )}
    </button>
  );
}

export function FormError({ children }: { children: ReactNode }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
    >
      <svg viewBox="0 0 16 16" aria-hidden className="mt-0.5 h-4 w-4 shrink-0">
        <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M8 4.5v4.2M8 11.2v.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <p>{children}</p>
    </div>
  );
}

export function FormSuccess({
  title = "Thank you.",
  children,
  actionLabel,
  onReset,
}: {
  title?: string;
  children: ReactNode;
  actionLabel: string;
  onReset: () => void;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      role="status"
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center py-8 text-center"
    >
      <motion.span
        initial={reduce ? false : { scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, type: "spring", stiffness: 300, damping: 18 }}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 ring-1 ring-gold/50"
      >
        <svg viewBox="0 0 24 24" aria-hidden className="h-7 w-7 text-gold">
          <motion.path
            d="M5 12.5 10 17.5 19 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.25, duration: 0.5 }}
          />
        </svg>
      </motion.span>
      <h4 className="mt-5 font-serif text-3xl text-navy">{title}</h4>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-muted md:text-base">
        {children}
      </p>
      <button type="button" onClick={onReset} className="btn-outline mt-7">
        {actionLabel}
      </button>
    </motion.div>
  );
}
