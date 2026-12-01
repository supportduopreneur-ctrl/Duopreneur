import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
  inverted?: boolean;
}

export function BrandMark({ className, inverted = false }: BrandMarkProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 36"
      fill="none"
      className={cn("h-9 w-9 shrink-0", className)}
    >
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="4"
        className={inverted ? "stroke-ink/20 fill-ink" : "stroke-white/15 fill-ink-surface"}
        strokeWidth="1.5"
      />
      <path
        d="M9 11L15.5 25L20 15.5"
        stroke="#C7F36B"
        strokeWidth="2.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M27 11H22.5C20.567 11 19 12.567 19 14.5V21.5C19 23.433 20.567 25 22.5 25H27"
        stroke="#5B6CFF"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      <rect x="25" y="16.5" width="3" height="3" fill="#C7F36B" />
    </svg>
  );
}
