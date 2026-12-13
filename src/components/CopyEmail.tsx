"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="rounded-full border border-line px-7 py-3.5 font-mono text-sm transition hover:border-accent hover:text-accent"
      aria-live="polite"
    >
      {copied ? "✓ Copied!" : email}
    </button>
  );
}
