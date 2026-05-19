"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FaqItem {
  q: string;
  a: string;
}

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-border border border-border rounded-sm bg-card">
      {items.map((it, i) => (
        <FaqRow key={i} item={it} defaultOpen={i === 0} />
      ))}
    </div>
  );
}

function FaqRow({ item, defaultOpen }: { item: FaqItem; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-left px-5 py-4 hover:bg-muted/50"
      >
        <span className="font-display text-lg text-forest-deep pr-4">{item.q}</span>
        <ChevronDown className={`size-5 text-gold transition-transform shrink-0 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{item.a}</div>
      )}
    </div>
  );
}
