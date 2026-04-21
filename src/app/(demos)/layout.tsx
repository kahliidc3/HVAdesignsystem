"use client";

import {
  LayoutDashboardIcon,
  MessageSquareIcon,
  RocketIcon,
  ShoppingBagIcon,
  SettingsIcon,
  TableIcon,
  LockIcon,
  FileTextIcon,
  HomeIcon,
  InboxIcon,
  UsersIcon,
  LayoutTemplateIcon,
} from "lucide-react";
import { AppShell } from "@/components/patterns/app-shell";
import type { NavGroup } from "@/types/ui";

const navGroups: NavGroup[] = [
  {
    items: [{ label: "Home", href: "/", icon: HomeIcon }],
  },
  {
    title: "Demos",
    items: [
      { label: "CRM Dashboard", href: "/crm-dashboard", icon: LayoutDashboardIcon },
      { label: "Social Feed", href: "/social-feed", icon: MessageSquareIcon },
      { label: "SaaS Landing", href: "/saas-landing", icon: RocketIcon },
      { label: "E-commerce", href: "/ecommerce", icon: ShoppingBagIcon },
      { label: "Admin Settings", href: "/admin-settings", icon: SettingsIcon },
      { label: "Data Table", href: "/data-table", icon: TableIcon },
      { label: "Auth Pages", href: "/auth-pages", icon: LockIcon },
      { label: "Detail Page", href: "/detail-page", icon: FileTextIcon },
      { label: "Inbox", href: "/inbox", icon: InboxIcon },
      { label: "Team", href: "/team", icon: UsersIcon },
      { label: "Templates", href: "/templates", icon: LayoutTemplateIcon },
    ],
  },
];

export default function DemosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell navGroups={navGroups}>{children}</AppShell>;
}
