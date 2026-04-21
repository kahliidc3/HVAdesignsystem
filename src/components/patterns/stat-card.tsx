import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUpIcon, TrendingDownIcon } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export function StatCard({
  label,
  value,
  hint,
  trend,
  icon: Icon,
  className,
}: {
  label: string;
  value: string | number;
  hint?: string;
  trend?: { value: number; direction: "up" | "down" };
  icon?: LucideIcon;
  className?: string;
}) {
  return (
    <Card size="sm" className={cn("gap-2", className)}>
      <CardContent className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <span className="type-label text-muted-foreground">{label}</span>
          <span className="type-metric text-foreground">{value}</span>
          {hint && (
            <span className="type-caption text-muted-foreground">{hint}</span>
          )}
        </div>
        <div className="flex flex-col items-end gap-1">
          {Icon && (
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon className="size-4" />
            </div>
          )}
          {trend && (
            <span
              className={cn(
                "type-caption inline-flex items-center gap-0.5 font-semibold",
                trend.direction === "up"
                  ? "text-[var(--status-success)]"
                  : "text-[var(--status-danger)]"
              )}
            >
              {trend.direction === "up" ? (
                <TrendingUpIcon className="size-3" />
              ) : (
                <TrendingDownIcon className="size-3" />
              )}
              {trend.value}%
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
