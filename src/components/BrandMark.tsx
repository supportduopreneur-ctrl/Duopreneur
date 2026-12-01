import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
}

/**
 * Vector recreation of the Duopreneur twin-peak interlocking bridge mark
 * in Deep Slate (#2B3E47) and Signature Emerald (#0D8F76).
 */
export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 88 52"
      fill="none"
      className={cn("h-9 w-auto shrink-0", className)}
    >
      {/* Left Slate Peak */}
      <path
        d="M8 44L30 8L43 29L36.5 31.5L30 20.5L18.5 39H26.5L22 44H8Z"
        fill="#2B3E47"
      />
      {/* Right Emerald Peak */}
      <path
        d="M40 44L61 8L80 44H62.5L58 38.5H69L61 21L49.5 39H56.5L52.5 44H40Z"
        fill="#0D8F76"
      />
      {/* Connecting Emerald Bridge Arc */}
      <path
        d="M17 34.5C29 19.5 55 18.5 70 33.5C57.5 25.5 31.5 26 17 34.5Z"
        fill="#0D8F76"
      />
    </svg>
  );
}

export function BrandWordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-display text-lg font-extrabold tracking-tight",
        className
      )}
    >
      <span className="text-[#2B3E47]">DUO</span>
      <span className="text-[#0D8F76]">PRENEUR</span>
    </span>
  );
}
