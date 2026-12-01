"use client";

import { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";

interface ShareArticleActionsProps {
  title: string;
  url: string;
}

export function ShareArticleActions({ title, url }: ShareArticleActionsProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  const xShareUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
  const linkedInShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted">
        <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
        Share:
      </span>
      <a
        href={xShareUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="border border-white/15 bg-ink px-3 py-1.5 text-xs font-medium text-white hover:border-lime hover:text-lime"
      >
        X / Twitter
      </a>
      <a
        href={linkedInShareUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="border border-white/15 bg-ink px-3 py-1.5 text-xs font-medium text-white hover:border-lime hover:text-lime"
      >
        LinkedIn
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 border border-white/15 bg-ink px-3 py-1.5 text-xs font-medium text-white hover:border-lime hover:text-lime"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copy Link</span>
          </>
        )}
      </button>
    </div>
  );
}
