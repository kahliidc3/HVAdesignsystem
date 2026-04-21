"use client";

import { useState } from "react";
import {
  UsersIcon,
  DollarSignIcon,
  TrendingUpIcon,
  ClipboardCheckIcon,
  MoreHorizontalIcon,
} from "lucide-react";
import { PageHeader } from "@/components/patterns/page-header";
import { StatCard } from "@/components/patterns/stat-card";
import { ChartCard } from "@/components/patterns/chart-card";
import { FilterTabs } from "@/components/patterns/filter-tabs";
import { StatusBadge } from "@/components/patterns/status-badge";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

const stats = [
  { label: "Total Revenue", value: "$48,290", icon: DollarSignIcon, trend: { value: 12.5, direction: "up" as const }, hint: "vs last month" },
  { label: "New Clients", value: "142", icon: UsersIcon, trend: { value: 8.2, direction: "up" as const }, hint: "vs last month" },
  { label: "Conversion Rate", value: "24.8%", icon: TrendingUpIcon, trend: { value: 3.1, direction: "down" as const }, hint: "vs last month" },
  { label: "Tasks Completed", value: "89", icon: ClipboardCheckIcon, trend: { value: 15.0, direction: "up" as const }, hint: "this week" },
];

const revenueOption = {
  tooltip: { trigger: "axis" },
  grid: { top: 20, right: 16, bottom: 28, left: 48, containLabel: false },
  xAxis: { type: "category", data: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"], axisLine: { lineStyle: { color: "#d6dee7" } }, axisLabel: { color: "#607080" } },
  yAxis: { type: "value", splitLine: { lineStyle: { color: "#d6dee7", type: "dashed" } }, axisLabel: { color: "#607080" } },
  series: [
    { name: "Revenue", type: "bar", data: [18200, 22100, 19800, 28300, 35100, 48290], itemStyle: { color: "#0984e3", borderRadius: [6, 6, 0, 0] }, barWidth: "45%" },
  ],
};

const leadsOption = {
  tooltip: { trigger: "axis" },
  grid: { top: 20, right: 16, bottom: 28, left: 48, containLabel: false },
  xAxis: { type: "category", data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], axisLine: { lineStyle: { color: "#d6dee7" } }, axisLabel: { color: "#607080" } },
  yAxis: { type: "value", splitLine: { lineStyle: { color: "#d6dee7", type: "dashed" } }, axisLabel: { color: "#607080" } },
  series: [
    { name: "Leads", type: "line", data: [12, 19, 15, 22, 28, 18, 24], smooth: true, itemStyle: { color: "#00cec9" }, areaStyle: { color: { type: "linear", x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: "rgba(0,206,201,0.25)" }, { offset: 1, color: "rgba(0,206,201,0.02)" }] } } },
  ],
};

const activities = [
  { name: "Sarah Chen", action: "Closed deal with Acme Corp", time: "2 min ago", status: "success" as const, amount: "$12,400" },
  { name: "Marcus Johnson", action: "New lead assigned", time: "18 min ago", status: "info" as const, amount: "" },
  { name: "Emily Park", action: "Invoice overdue - TechStart Inc", time: "1 hr ago", status: "danger" as const, amount: "$3,200" },
  { name: "David Kim", action: "Meeting scheduled with GlobalFin", time: "2 hrs ago", status: "warning" as const, amount: "" },
  { name: "Ana Lopez", action: "Proposal sent to BrightEdge", time: "3 hrs ago", status: "info" as const, amount: "$8,750" },
];

const periodTabs = [
  { key: "7d", label: "7 days" },
  { key: "30d", label: "30 days" },
  { key: "90d", label: "90 days" },
];

export default function CrmDashboardPage() {
  const [period, setPeriod] = useState("30d");

  return (
    <div className="app-page flex flex-col gap-6">
      <PageHeader
        title="Dashboard"
        subtitle="Overview of your sales pipeline and activity"
        actions={
          <FilterTabs tabs={periodTabs} active={period} onSelect={setPeriod} />
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <ChartCard title="Revenue" description="Monthly revenue trend" option={revenueOption} />
        <ChartCard title="Leads" description="Weekly new leads" option={leadsOption} />
      </div>

      <div className="app-panel p-0">
        <div className="flex items-center justify-between border-b border-border/50 px-4 py-3">
          <h3 className="type-section-title text-foreground">Recent Activity</h3>
          <Button variant="ghost" size="icon-sm">
            <MoreHorizontalIcon />
          </Button>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Person</TableHead>
              <TableHead>Activity</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-right">Time</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {activities.map((a, i) => (
              <TableRow key={i}>
                <TableCell className="font-medium">{a.name}</TableCell>
                <TableCell>{a.action}</TableCell>
                <TableCell>
                  <StatusBadge status={a.status} label={a.status} />
                </TableCell>
                <TableCell className="text-right">
                  {a.amount && <Badge variant="secondary">{a.amount}</Badge>}
                </TableCell>
                <TableCell className="text-right text-muted-foreground">
                  {a.time}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
