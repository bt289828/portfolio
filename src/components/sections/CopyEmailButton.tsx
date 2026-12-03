"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { copyText } from "@/lib/clipboard";

export function CopyEmailButton({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(t);
  }, [state]);

  return (
    <>
      <button
        type="button"
        onClick={async () => setState((await copyText(email)) ? "copied" : "failed")}
        className="inline-flex items-center justify-center gap-2 rounded-full border border-line-2 px-5 py-4 font-mono text-sm text-fg-2 transition-colors hover:border-fg-3 hover:text-fg"
      >
        {state === "copied" ? <Check size={16} className="text-signal" aria-hidden /> : <Copy size={16} aria-hidden />}
        {state === "copied" ? "Copied" : state === "failed" ? "Copy blocked — use the link" : "Copy email"}
      </button>
      <span role="status" className="sr-only">
        {state === "copied" ? "Email address copied to clipboard" : state === "failed" ? "Copy failed" : ""}
      </span>
    </>
  );
}
