"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "cn";

declare global {
  interface Window {
    phantomAnalytics?: { track(name: string, data?: Record<string, string>): void };
  }
}

/**
 * A dark one-line shell command with a copy button, styled like the article's pre blocks.
 * `event` is reported to Phantom on a copy, by the button or by selecting the text.
 */
export function CopyCommand({ command, event, className }: { command: string; event?: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  function report(via: string) {
    if (event) window.phantomAnalytics?.track(event, { via });
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      report("button");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the text stays selectable.
    }
  }

  return (
    <div className={cn("flex items-center gap-3 rounded-[12px] bg-[#0b0c10] py-[10px] pr-[10px] pl-[20px] text-[#f6f7fb]", className)}>
      <code onCopy={() => report("selection")} className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-[14px] leading-[1.6] select-all">
        <span className="text-white/40 select-none">$ </span>
        {command}
      </code>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Copied" : "Copy command"}
        className="flex h-[36px] shrink-0 items-center gap-2 rounded-full bg-white/10 px-[14px] text-[14px] transition-colors hover:bg-white/20"
      >
        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
