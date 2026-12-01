import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/faqs";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-white/12 border-y border-white/12">
      {items.map((item, idx) => (
        <details key={item.id} className="faq-item group">
          <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors hover:text-lime">
            <span className="flex items-baseline gap-4">
              <span className="font-mono text-xs text-lime">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-base font-medium text-white group-hover:text-lime sm:text-lg">
                {item.question}
              </span>
            </span>
            <ChevronDown
              className="h-5 w-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180 group-open:text-lime"
              aria-hidden="true"
            />
          </summary>
          <div className="pb-6 pl-9 pr-4 text-sm leading-relaxed text-muted sm:text-base">
            <p>{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
