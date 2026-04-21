import { cn } from "@/lib/utils";
import { InboxIcon } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export function EmptyState({
  icon: Icon = InboxIcon,
  title = "No data",
  description,
  action,
  className,
}: {
  icon?: LucideIcon;
  title?: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 py-12 text-center",
        className
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
        <Icon className="size-6" />
      </div>
      <div className="flex flex-col gap-1">
        <p className="type-card-title text-foreground">{title}</p>
        {description && (
          <p className="type-body text-muted-foreground">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}
