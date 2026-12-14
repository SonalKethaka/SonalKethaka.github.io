"use client";

import { useEffect, useState } from "react";
import { PiCheck, PiCopy } from "react-icons/pi";

export default function CopyEmail({ email }) {
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  const label = { idle: "Copy", copied: "Copied", failed: "Select and copy it" }[status];

  return (
    <p className="email">
      <a href={`mailto:${email}`}>{email}</a>
      <button type="button" onClick={copy} aria-label={`${label} email address`}>
        {status === "copied" ? <PiCheck aria-hidden="true" /> : <PiCopy aria-hidden="true" />}
        <span aria-live="polite">{label}</span>
      </button>
    </p>
  );
}
