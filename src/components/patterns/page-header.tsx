import { cn } from "@/lib/utils";

export function PageHeader({
  title,
  subtitle,
  actions,
  className,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "motion-page-header flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between",
        className
      )}
    >
      <div>
        <h1 className="type-page-title text-foreground">{title}</h1>
        {subtitle && (
          <p className="type-page-subtitle text-muted-foreground">{subtitle}</p>
        )}
      </div>
      {actions && (
        <div className="motion-header-controls flex items-center gap-2">
          {actions}
        </div>
      )}
    </div>
  );
}
