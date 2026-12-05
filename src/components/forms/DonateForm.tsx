"use client";

import {
  ChoiceChips,
  Field,
  FormError,
  FormSuccess,
  Honeypot,
  SubmitButton,
  TextArea,
  useInquiry,
} from "@/components/forms/fields";

const amounts = [
  { value: "I want to learn more", label: "Learn more" },
  { value: "$25 – $100", label: "$25–100" },
  { value: "$100 – $500", label: "$100–500" },
  { value: "$500 – $2,500", label: "$500–2.5k" },
  { value: "$2,500+", label: "$2.5k+" },
  { value: "Sponsorship / program gift", label: "Sponsorship" },
] as const;

export function DonateForm() {
  const { status, errors, onBlur, onInput, onSubmit, reset } = useInquiry("donate");

  if (status === "success") {
    return (
      <FormSuccess actionLabel="Send another inquiry" onReset={reset}>
        Your support inquiry was received. Our team will follow up soon.
        Online giving will be available in a future update.
      </FormSuccess>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative space-y-5" noValidate>
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Full name"
          name="name"
          autoComplete="name"
          error={errors.name}
          onBlur={onBlur}
          onInput={onInput}
        />
        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          error={errors.email}
          onBlur={onBlur}
          onInput={onInput}
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" optional />
        <Field label="Organization" name="organization" autoComplete="organization" optional />
      </div>
      <ChoiceChips
        legend="Interest / gift range"
        name="amount"
        options={amounts}
        defaultValue={amounts[0].value}
      />
      <TextArea
        label="Message"
        name="message"
        rows={4}
        placeholder="Tell us how you'd like to support AHERO."
        error={errors.message}
        onBlur={onBlur}
        onInput={onInput}
      />
      <div className="flex items-start gap-3 rounded-xl border border-teal/20 bg-teal/[0.06] px-4 py-3 text-sm leading-relaxed text-teal">
        <svg viewBox="0 0 16 16" aria-hidden className="mt-0.5 h-4 w-4 shrink-0">
          <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path d="M8 7.2v4.3M8 4.6v.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <p>
          No payment is collected here. This sends a support inquiry to our
          team — online giving is coming soon.
        </p>
      </div>
      {status === "error" ? (
        <FormError>
          Something went wrong sending your inquiry. Please try again or call
          (615) 506-8853.
        </FormError>
      ) : null}
      <SubmitButton loading={status === "loading"}>Send Support Inquiry</SubmitButton>
    </form>
  );
}
