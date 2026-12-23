"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { email, emailLink } from "./contact";

export default function EmailContact() {
  const address = useRef<HTMLAnchorElement>(null);
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(""), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied");
    } catch {
      if (address.current) window.getSelection()?.selectAllChildren(address.current);
      setStatus("Copy the selected address manually");
    }
  }

  return (
    <span className="email-contact">
      <a ref={address} href={emailLink}>{email}</a>
      <button type="button" aria-label="Copy email address" title="Copy email address" onClick={copyEmail}>
        {status === "Copied" ? <Check size={15} /> : <Copy size={15} />}
      </button>
      <span role="status">{status}</span>
    </span>
  );
}
