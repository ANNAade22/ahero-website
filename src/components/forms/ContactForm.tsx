"use client";

import { FormEvent, useState } from "react";
import { contactReasons } from "@/lib/content";

export function ContactForm() {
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
        body: JSON.stringify({ type: "contact", ...data }),
      });

      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setMessage("Thank you. A member of the AHERO team will respond as soon as possible.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage(
        "Something went wrong. Please email Info@herrightsorg.com or call (615) 506-8853.",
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
          Email address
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
          Phone number
          <input name="phone" type="tel" className="input-ahero mt-2" autoComplete="tel" />
        </label>
        <label className="block text-sm font-medium text-navy">
          Organization
          <input name="organization" className="input-ahero mt-2" />
        </label>
      </div>
      <label className="block text-sm font-medium text-navy">
        Reason for contact
        <select name="reason" className="input-ahero mt-2" defaultValue={contactReasons[0]}>
          {contactReasons.map((reason) => (
            <option key={reason} value={reason}>
              {reason}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium text-navy">
        Message
        <textarea name="message" required rows={5} className="input-ahero mt-2 resize-y" />
      </label>
      <button type="submit" className="btn-primary" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Send Message"}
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
