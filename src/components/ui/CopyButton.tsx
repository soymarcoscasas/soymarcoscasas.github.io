"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeout = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timeout);
  }, [copied]);

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex items-center gap-2 rounded-md border border-line px-3 py-2 text-sm text-muted transition-colors duration-200 hover:border-accent hover:text-accent-text"
    >
      {copied ? (
        <Check aria-hidden="true" className="size-4 text-accent-text" />
      ) : (
        <Copy aria-hidden="true" className="size-4" />
      )}
      <span aria-hidden={copied}>{copied ? "Copiado" : label}</span>
      <span role="status" className="sr-only">
        {copied ? "Copiado al portapapeles" : ""}
      </span>
    </button>
  );
}
