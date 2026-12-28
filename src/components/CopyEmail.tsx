"use client";

import { useEffect, useRef, useState } from "react";

/** Puts text on the clipboard. False if the browser wouldn't allow it. */
async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for older browsers / non-secure contexts.
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      ta.remove();
    }
  }
}

/**
 * A contact card's call to action: clicking it copies the address and says so
 * in place of the label. If copying is blocked it shows the address instead.
 */
export function CopyEmailCta({ email, label }: { email: string; label: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "blocked">("idle");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    const ok = await copyText(email);
    window.clearTimeout(timer.current);
    setStatus(ok ? "copied" : "blocked");
    if (ok) timer.current = window.setTimeout(() => setStatus("idle"), 2500);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="mt-5 inline-flex cursor-pointer select-text items-center gap-1.5 text-left font-semibold text-saffron transition-colors hover:text-saffron-dark"
    >
      <span aria-live="polite">
        {status === "copied"
          ? "Email copied to your clipboard"
          : status === "blocked"
            ? email
            : label}
      </span>
      {status !== "blocked" && (
        <span aria-hidden>{status === "copied" ? "✓" : "→"}</span>
      )}
    </button>
  );
}

// Shows an email as a mailto: link (opens the visitor's mail app) with a copy
// button beside it, so if no mail handler is set they can still grab the
// address. Used in the footer's "Get in touch" list.
export function CopyEmail({
  email,
  tone = "onDark",
  compact = false,
}: {
  email: string;
  tone?: "onDark" | "onLight";
  // compact: just a "Copy email" button, no address shown (for the contact cards).
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const linkCls =
    tone === "onLight" ? "text-content" : "text-paper/90";
  const btnCls =
    tone === "onLight" ? "text-content-soft" : "text-paper/45";

  async function copy() {
    await copyText(email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  if (compact) {
    return (
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Email copied" : "Copy email address"}
        className={`inline-flex items-center gap-1.5 text-sm font-medium ${btnCls} transition-colors hover:text-saffron`}
      >
        {copied ? (
          <>
            <CheckIcon />
            <span className="text-saffron">Copied!</span>
          </>
        ) : (
          <>
            <CopyIcon />
            <span>Copy email</span>
          </>
        )}
      </button>
    );
  }

  return (
    <span className="inline-flex items-center gap-2">
      <a
        href={`mailto:${email}`}
        className={`${linkCls} transition-colors hover:text-saffron`}
      >
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Email copied" : `Copy ${email}`}
        className={`inline-flex items-center gap-1 ${btnCls} transition-colors hover:text-saffron`}
      >
        {copied ? (
          <>
            <CheckIcon />
            <span className="text-xs font-medium text-saffron">Copied!</span>
          </>
        ) : (
          <CopyIcon />
        )}
      </button>
    </span>
  );
}

function CopyIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
      <rect
        x="9"
        y="9"
        width="11"
        height="11"
        rx="2"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M5 15V5a2 2 0 0 1 2-2h10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
      <path
        d="M20 6 9 17l-5-5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
