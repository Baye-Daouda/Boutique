"use client";

import { formatPriceShort } from "@/lib/utils";
import { supports } from "@/lib/data";
import type { SupportType } from "@/lib/types";

interface SupportSelectorProps {
  selected: SupportType | null;
  onSelect: (support: SupportType) => void;
}

export default function SupportSelector({ selected, onSelect }: SupportSelectorProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {supports.map((s) => (
        <button
          key={s.id}
          type="button"
          onClick={() => onSelect(s.id)}
          className={`rounded-2xl border p-7 text-left transition-all duration-300 ${
            selected === s.id
              ? "border-foreground bg-foreground text-white shadow-lg"
              : "border-border bg-card shadow-[var(--shadow)] hover:shadow-[var(--shadow-lg)] hover:-translate-y-0.5"
          }`}
        >
          <span className={`text-[10px] font-bold uppercase tracking-wider ${selected === s.id ? "text-white/60" : "text-accent"}`}>
            {s.name === "Sous verre" ? "Premium" : s.name === "Canva" ? "Populaire" : s.name === "Forex / PVC" ? "Économique" : "Exclusif"}
          </span>
          <h3 className="font-serif mt-4 text-xl font-medium">{s.name}</h3>
          <p className={`mt-2 text-xs leading-relaxed ${selected === s.id ? "text-white/70" : "text-muted"}`}>
            {s.description}
          </p>
          <p className={`mt-5 text-sm font-semibold ${selected === s.id ? "text-accent-light" : "text-foreground"}`}>
            dès {formatPriceShort(s.priceFrom)}
          </p>
        </button>
      ))}
    </div>
  );
}
