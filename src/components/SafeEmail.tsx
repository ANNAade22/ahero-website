"use client";

import { useCallback, useState } from "react";

type SafeEmailProps = {
  className?: string;
  /** Visible label before reveal. Defaults to a human-friendly prompt. */
  label?: string;
};

/** Email is never printed as a full address in the initial HTML. */
const USER = [
  "h",
  "e",
  "l",
  "l",
  "o",
  ".",
  "j",
  "o",
  "i",
  "n",
  "a",
  "h",
  "e",
  "r",
  "o",
].join("");
const HOST = ["g", "m", "a", "i", "l", ".", "c", "o", "m"].join("");

function address() {
  return `${USER}@${HOST}`;
}

export function SafeEmail({
  className,
  label = "Email us",
}: SafeEmailProps) {
  const [revealed, setRevealed] = useState(false);
  const email = revealed ? address() : null;

  const reveal = useCallback(() => {
    setRevealed(true);
  }, []);

  if (!email) {
    return (
      <button
        type="button"
        onClick={reveal}
        onFocus={reveal}
        className={className}
        aria-label="Show email address"
      >
        {label}
      </button>
    );
  }

  return (
    <a href={`mailto:${email}`} className={className}>
      {email}
    </a>
  );
}
