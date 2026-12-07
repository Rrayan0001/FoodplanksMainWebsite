"use client";

import { useState } from "react";

export function CopyPhone({ number }: { number: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(number);
    } catch {
      const field = document.createElement("textarea");
      field.value = number;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button type="button" className="v2-copy-btn" onClick={copy} aria-live="polite">
      {copied ? "Copied" : "Copy number"}
    </button>
  );
}
