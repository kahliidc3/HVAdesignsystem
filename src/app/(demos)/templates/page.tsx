"use client";

import { useState } from "react";
import {
  PlusIcon,
  LayoutDashboardIcon,
  MessageSquareIcon,
  ShoppingBagIcon,
  BriefcaseIcon,
  LineChartIcon,
  UsersIcon,
  SettingsIcon,
  FileTextIcon,
  MailIcon,
  CheckIcon,
  type LucideIcon,
} from "lucide-react";
import { PageHeader } from "@/components/patterns/page-header";
import { FilterTabs } from "@/components/patterns/filter-tabs";
import { SearchInput } from "@/components/patterns/search-input";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

interface Template {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: LucideIcon;
  accent: string;
  uses: number;
  updated: string;
  featured?: boolean;
}

const templates: Template[] = [
  {
    id: "1",
    title: "Product Analytics Dashboard",
    description:
      "KPI cards, trend charts, and cohort tables — ready for your data pipeline.",
    category: "Analytics",
    icon: LineChartIcon,
    accent: "bg-primary/10 text-primary",
    uses: 1284,
    updated: "2 days ago",
    featured: true,
  },
  {
    id: "2",
    title: "Customer Directory",
    description:
      "Paginated table, filter chips, bulk actions, and CSV export.",
    category: "CRM",
    icon: UsersIcon,
    accent: "bg-[var(--status-info)]/10 text-[var(--status-info)]",
    uses: 864,
    updated: "5 days ago",
  },
  {
    id: "3",
    title: "Order Workspace",
    description:
      "Split-panel orders list with inline status and timeline view.",
    category: "Operations",
    icon: ShoppingBagIcon,
    accent: "bg-[var(--status-success)]/10 text-[var(--status-success)]",
    uses: 612,
    updated: "1 week ago",
  },
  {
    id: "4",
    title: "Internal Wiki",
    description:
      "Sidebar navigation, markdown viewer, breadcrumbs and search.",
    category: "Content",
    icon: FileTextIcon,
    accent: "bg-[var(--status-warning)]/10 text-[var(--status-warning)]",
    uses: 402,
    updated: "2 weeks ago",
  },
  {
    id: "5",
    title: "Team Onboarding",
    description:
      "Multi-step wizard with progress checklist and invite flow.",
    category: "HR",
    icon: BriefcaseIcon,
    accent: "bg-primary/10 text-primary",
    uses: 318,
    updated: "3 weeks ago",
  },
  {
    id: "6",
    title: "Outreach Inbox",
    description:
      "Unified inbox, reply composer and labelled conversations.",
    category: "Communication",
    icon: MailIcon,
    accent: "bg-[var(--status-info)]/10 text-[var(--status-info)]",
    uses: 275,
    updated: "1 month ago",
  },
  {
    id: "7",
    title: "Support Desk",
    description:
      "Ticket queue, SLA badges, assignee avatars and priority filters.",
    category: "Support",
    icon: MessageSquareIcon,
    accent: "bg-[var(--status-danger)]/10 text-[var(--status-danger)]",
    uses: 231,
    updated: "1 month ago",
  },
  {
    id: "8",
    title: "Admin Console",
    description:
      "Tabbed settings surface with role switches and audit logs.",
    category: "Operations",
    icon: SettingsIcon,
    accent: "bg-primary/10 text-primary",
    uses: 189,
    updated: "2 months ago",
  },
  {
    id: "9",
    title: "Executive Overview",
    description:
      "Compact dashboard for leadership with revenue and NPS trend.",
    category: "Analytics",
    icon: LayoutDashboardIcon,
    accent: "bg-[var(--status-success)]/10 text-[var(--status-success)]",
    uses: 156,
    updated: "2 months ago",
  },
];

const CATEGORIES = [
  "All",
  "Analytics",
  "CRM",
  "Operations",
  "Content",
  "HR",
  "Communication",
  "Support",
];

export default function TemplatesPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string | null>(null);

  const tabs = CATEGORIES.map((cat) => ({
    key: cat.toLowerCase(),
    label: cat,
    count:
      cat === "All"
        ? templates.length
        : templates.filter((t) => t.category === cat).length,
  }));

  const filtered = templates.filter((t) => {
    if (
      activeCategory !== "all" &&
      t.category.toLowerCase() !== activeCategory
    )
      return false;
    if (
      search &&
      !t.title.toLowerCase().includes(search.toLowerCase()) &&
      !t.description.toLowerCase().includes(search.toLowerCase())
    )
      return false;
    return true;
  });

  const featured = templates.find((t) => t.featured);

  return (
    <div className="app-page flex flex-col gap-6">
      <PageHeader
        title="Templates"
        subtitle="Pick a starting point and customise it for your workspace"
        actions={
          <Button>
            <PlusIcon className="size-4" />
            New Template
          </Button>
        }
      />

      {featured && (
        <Card className="border border-primary/20 bg-primary/[0.03]">
          <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div
                className={cn(
                  "flex size-11 items-center justify-center rounded-lg",
                  featured.accent
                )}
              >
                <featured.icon className="size-5" />
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">Featured</Badge>
                  <span className="type-caption text-muted-foreground">
                    {featured.category}
                  </span>
                </div>
                <p className="type-card-title text-foreground">
                  {featured.title}
                </p>
                <p className="type-body-muted max-w-xl">
                  {featured.description}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Button variant="outline">Preview</Button>
              <Button>Use template</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <FilterTabs
          tabs={tabs}
          active={activeCategory}
          onSelect={setActiveCategory}
        />
        <SearchInput
          placeholder="Search templates…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="sm:w-60"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="type-caption py-12 text-center text-muted-foreground">
          No templates match your filter
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((template) => {
            const Icon = template.icon;
            const isSelected = selected === template.id;
            return (
              <button
                key={template.id}
                onClick={() => setSelected(isSelected ? null : template.id)}
                className={cn(
                  "group/template flex flex-col gap-4 rounded-lg border bg-card p-4 text-left ring-1 transition-colors duration-150 ease-out",
                  isSelected
                    ? "border-primary ring-primary/30"
                    : "border-border ring-transparent hover:border-primary/35"
                )}
              >
                <div className="flex items-start justify-between">
                  <div
                    className={cn(
                      "flex size-10 items-center justify-center rounded-lg",
                      template.accent
                    )}
                  >
                    <Icon className="size-5" />
                  </div>
                  {isSelected && (
                    <span className="flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <CheckIcon className="size-3.5" />
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <p className="type-card-title text-foreground">
                    {template.title}
                  </p>
                  <p className="type-caption text-muted-foreground">
                    {template.description}
                  </p>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <Badge variant="secondary">{template.category}</Badge>
                  <span className="type-caption text-muted-foreground">
                    {template.uses.toLocaleString()} uses · {template.updated}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
