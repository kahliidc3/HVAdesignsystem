import { Badge } from "@/components/ui/badge";
import type { StatusType } from "@/types/ui";

const statusVariantMap: Record<StatusType, "success" | "danger" | "warning" | "info"> = {
  success: "success",
  danger: "danger",
  warning: "warning",
  info: "info",
};

export function StatusBadge({
  status,
  label,
}: {
  status: StatusType;
  label: string;
}) {
  return <Badge variant={statusVariantMap[status]}>{label}</Badge>;
}
