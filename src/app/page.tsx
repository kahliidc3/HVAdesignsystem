import Link from "next/link";
import {
  LayoutDashboardIcon,
  MessageSquareIcon,
  RocketIcon,
  ShoppingBagIcon,
  SettingsIcon,
  TableIcon,
  LockIcon,
  FileTextIcon,
  InboxIcon,
  UsersIcon,
  LayoutTemplateIcon,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme/theme-toggle";

const demos = [
  {
    href: "/crm-dashboard",
    title: "CRM Dashboard",
    description: "KPI cards, charts, activity table, date filters",
    icon: LayoutDashboardIcon,
  },
  {
    href: "/social-feed",
    title: "Social Feed",
    description: "Card-based feed, avatars, engagement metrics",
    icon: MessageSquareIcon,
  },
  {
    href: "/saas-landing",
    title: "SaaS Landing",
    description: "Hero, feature grid, pricing cards, CTA",
    icon: RocketIcon,
  },
  {
    href: "/ecommerce",
    title: "E-commerce",
    description: "Product grid, filters, cart summary",
    icon: ShoppingBagIcon,
  },
  {
    href: "/admin-settings",
    title: "Admin Settings",
    description: "Forms, tabs, switches, section cards",
    icon: SettingsIcon,
  },
  {
    href: "/data-table",
    title: "Data Table",
    description: "Full workspace: search, filters, paginated table",
    icon: TableIcon,
  },
  {
    href: "/auth-pages",
    title: "Auth Pages",
    description: "Login, signup, reset-password forms",
    icon: LockIcon,
  },
  {
    href: "/detail-page",
    title: "Detail Page",
    description: "Entity header, section cards, activity timeline",
    icon: FileTextIcon,
  },
  {
    href: "/inbox",
    title: "Inbox",
    description: "Split-panel message list, detail view, reply composer",
    icon: InboxIcon,
  },
  {
    href: "/team",
    title: "Team",
    description: "Member directory, department filters, status badges",
    icon: UsersIcon,
  },
  {
    href: "/templates",
    title: "Templates",
    description: "Featured template, category filters, selectable grid",
    icon: LayoutTemplateIcon,
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-4 py-12 sm:px-6">
      <div className="motion-page-header mb-12 flex items-start justify-between">
        <div>
          <h1 className="type-detail-title text-foreground">
            HVA Design System
          </h1>
          <p className="type-page-subtitle mt-1 max-w-lg text-muted-foreground">
            A reusable Next.js template with unified colors, typography,
            components, and layouts. Clone it and start building.
          </p>
        </div>
        <ThemeToggle />
      </div>

      <div className="motion-stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {demos.map((demo) => {
          const Icon = demo.icon;
          return (
            <Link
              key={demo.href}
              href={demo.href}
              className="group/card flex flex-col gap-3 rounded-xl border border-border bg-card p-5 ring-1 ring-foreground/5 transition-colors duration-150 ease-out hover:border-primary/40 hover:bg-primary/[0.02]"
            >
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="size-5" />
              </div>
              <div>
                <h2 className="type-card-title text-foreground">
                  {demo.title}
                </h2>
                <p className="type-caption mt-0.5 text-muted-foreground">
                  {demo.description}
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      <footer className="mt-16 border-t border-border pt-6">
        <p className="type-caption text-muted-foreground">
          Built with Next.js 16, Tailwind CSS v4, Base UI, and lucide-react.
          Fonts: Plus Jakarta Sans + Poppins.
        </p>
      </footer>
    </div>
  );
}
