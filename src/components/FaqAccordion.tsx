import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/faqs";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-white px-6 shadow-sm sm:px-8">
      {items.map((item, idx) => (
        <details key={item.id} className="faq-item group">
          <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors hover:text-emerald-brand">
            <span className="flex items-baseline gap-4">
              <span className="font-mono text-xs font-semibold text-emerald-brand">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-base font-semibold text-slate-ink group-hover:text-emerald-brand sm:text-lg">
                {item.question}
              </span>
            </span>
            <ChevronDown
              className="h-5 w-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180 group-open:text-emerald-brand"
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
