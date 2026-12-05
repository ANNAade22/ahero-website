"use client";

import { contactReasons } from "@/lib/content";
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

const shortLabels: Record<(typeof contactReasons)[number], string> = {
  "General inquiry": "General",
  "Program information / referral": "Programs",
  "Volunteer interest": "Volunteer",
  Partnership: "Partnership",
  "Donation / funding": "Donation",
  Media: "Media",
  Other: "Other",
};

const reasonOptions = contactReasons.map((value) => ({
  value,
  label: shortLabels[value],
}));

export function ContactForm() {
  const { status, errors, onBlur, onInput, onSubmit, reset } = useInquiry("contact");

  if (status === "success") {
    return (
      <FormSuccess actionLabel="Send another message" onReset={reset}>
        A member of the AHERO team will respond as soon as possible.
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
        legend="What's this about?"
        name="reason"
        options={reasonOptions}
        defaultValue={contactReasons[0]}
      />
      <TextArea
        label="Message"
        name="message"
        placeholder="How can we help?"
        error={errors.message}
        onBlur={onBlur}
        onInput={onInput}
      />
      {status === "error" ? (
        <FormError>
          Something went wrong sending your message. Please try again or call
          (615) 506-8853.
        </FormError>
      ) : null}
      <SubmitButton loading={status === "loading"}>Send Message</SubmitButton>
    </form>
  );
}
