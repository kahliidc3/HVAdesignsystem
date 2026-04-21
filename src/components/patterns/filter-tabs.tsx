"use client";

import { cn } from "@/lib/utils";

export function FilterTabs({
  tabs,
  active,
  onSelect,
  className,
}: {
  tabs: { key: string; label: string; count?: number }[];
  active: string;
  onSelect: (key: string) => void;
  className?: string;
}) {
  return (
    <div
      className={cn("flex flex-wrap items-center gap-1.5", className)}
      role="tablist"
    >
      {tabs.map((tab) => (
        <button
          key={tab.key}
          role="tab"
          aria-selected={active === tab.key}
          onClick={() => onSelect(tab.key)}
          className={cn(
            "type-label inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 transition-colors",
            active === tab.key
              ? "border-primary/35 bg-primary/10 text-primary"
              : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
        >
          {tab.label}
          {tab.count != null && (
            <span className="type-caption rounded-full bg-foreground/10 px-1.5 py-0.5">
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
