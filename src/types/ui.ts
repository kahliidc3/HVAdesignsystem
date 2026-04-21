import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon?: LucideIcon;
  badge?: string;
}

export interface NavGroup {
  title?: string;
  items: NavItem[];
}

export type StatusType = "success" | "danger" | "warning" | "info";

export interface StatItem {
  label: string;
  value: string | number;
  hint?: string;
  trend?: { value: number; direction: "up" | "down" };
  icon?: LucideIcon;
  status?: StatusType;
}

export interface TableColumn<T> {
  key: string;
  header: string;
  render?: (row: T) => React.ReactNode;
  className?: string;
}
