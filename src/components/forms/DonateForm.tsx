"use client";

import { FormEvent, useState } from "react";

const amounts = [
  "I want to learn more",
  "$25 – $100",
  "$100 – $500",
  "$500 – $2,500",
  "$2,500+",
  "Sponsorship / program gift",
] as const;

export function DonateForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "donate", ...data }),
      });

      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setMessage(
        "Thank you. Your support inquiry was received. Our team will follow up soon. Online giving will be available in a future update.",
      );
      form.reset();
    } catch {
      setStatus("error");
      setMessage(
        "Something went wrong. Please email Info@herrightsorg.com directly.",
      );
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-navy">
          Full name
          <input name="name" required className="input-ahero mt-2" autoComplete="name" />
        </label>
        <label className="block text-sm font-medium text-navy">
          Email
          <input
            name="email"
            type="email"
            required
            className="input-ahero mt-2"
            autoComplete="email"
          />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-navy">
          Phone <span className="font-normal text-ink-muted">(optional)</span>
          <input name="phone" type="tel" className="input-ahero mt-2" autoComplete="tel" />
        </label>
        <label className="block text-sm font-medium text-navy">
          Organization <span className="font-normal text-ink-muted">(optional)</span>
          <input name="organization" className="input-ahero mt-2" />
        </label>
      </div>
      <label className="block text-sm font-medium text-navy">
        Interest / gift range
        <select name="amount" className="input-ahero mt-2" defaultValue={amounts[0]}>
          {amounts.map((amount) => (
            <option key={amount} value={amount}>
              {amount}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium text-navy">
        Message
        <textarea
          name="message"
          required
          rows={4}
          className="input-ahero mt-2 resize-y"
          placeholder="Tell us how you'd like to support AHERO."
        />
      </label>
      <p className="text-xs leading-relaxed text-ink-muted">
        Online payment processing is coming soon. This form sends a support
        inquiry to our team — no payment is collected on this page.
      </p>
      <button type="submit" className="btn-primary" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Send Support Inquiry"}
      </button>
      {message ? (
        <p
          role="status"
          className={
            status === "error" ? "text-sm text-red-700" : "text-sm text-teal"
          }
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
