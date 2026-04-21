"use client";

import { useState } from "react";
import {
  PlusIcon,
  DownloadIcon,
  MoreHorizontalIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "lucide-react";
import { PageHeader } from "@/components/patterns/page-header";
import { SearchInput } from "@/components/patterns/search-input";
import { FilterTabs } from "@/components/patterns/filter-tabs";
import { StatusBadge } from "@/components/patterns/status-badge";
import { EmptyState } from "@/components/patterns/empty-state";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import type { StatusType } from "@/types/ui";

interface Order {
  id: string;
  customer: string;
  email: string;
  product: string;
  amount: string;
  status: StatusType;
  statusLabel: string;
  date: string;
}

const orders: Order[] = [
  { id: "ORD-7281", customer: "Sarah Chen", email: "sarah@acme.co", product: "Pro Plan", amount: "$1,200.00", status: "success", statusLabel: "Paid", date: "Apr 8, 2026" },
  { id: "ORD-7280", customer: "Marcus Johnson", email: "marcus@techstart.io", product: "Enterprise", amount: "$4,800.00", status: "warning", statusLabel: "Pending", date: "Apr 7, 2026" },
  { id: "ORD-7279", customer: "Emily Park", email: "emily@globalfin.com", product: "Pro Plan", amount: "$1,200.00", status: "danger", statusLabel: "Overdue", date: "Apr 6, 2026" },
  { id: "ORD-7278", customer: "David Kim", email: "david@brightedge.co", product: "Starter", amount: "$228.00", status: "success", statusLabel: "Paid", date: "Apr 5, 2026" },
  { id: "ORD-7277", customer: "Ana Lopez", email: "ana@novacorp.io", product: "Pro Plan", amount: "$1,200.00", status: "success", statusLabel: "Paid", date: "Apr 4, 2026" },
  { id: "ORD-7276", customer: "James Wright", email: "james@bluesky.dev", product: "Enterprise", amount: "$4,800.00", status: "info", statusLabel: "Processing", date: "Apr 3, 2026" },
  { id: "ORD-7275", customer: "Mia Tanaka", email: "mia@flowstate.ai", product: "Starter", amount: "$228.00", status: "success", statusLabel: "Paid", date: "Apr 2, 2026" },
  { id: "ORD-7274", customer: "Omar Hassan", email: "omar@zenith.co", product: "Pro Plan", amount: "$1,200.00", status: "warning", statusLabel: "Pending", date: "Apr 1, 2026" },
];

const statusTabs = [
  { key: "all", label: "All", count: orders.length },
  { key: "success", label: "Paid", count: orders.filter((o) => o.status === "success").length },
  { key: "warning", label: "Pending", count: orders.filter((o) => o.status === "warning").length },
  { key: "danger", label: "Overdue", count: orders.filter((o) => o.status === "danger").length },
];

export default function DataTablePage() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = orders.filter((o) => {
    if (filter !== "all" && o.status !== filter) return false;
    if (search && !o.customer.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="app-page flex flex-col gap-6">
      <PageHeader
        title="Orders"
        subtitle="Manage customer orders and payments"
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <DownloadIcon className="size-4" />
              Export
            </Button>
            <Button size="sm">
              <PlusIcon className="size-4" />
              New Order
            </Button>
          </div>
        }
      />

      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <SearchInput
            placeholder="Search customers..."
            className="w-full sm:w-64"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <FilterTabs tabs={statusTabs} active={filter} onSelect={setFilter} />
        </div>

        <div className="app-panel overflow-hidden p-0">
          {filtered.length === 0 ? (
            <EmptyState
              title="No orders found"
              description="Try adjusting your search or filters"
            />
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-10">
                      <Checkbox />
                    </TableHead>
                    <TableHead>Order</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Product</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="w-10" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell>
                        <Checkbox />
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="font-mono">
                          {order.id}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{order.customer}</p>
                          <p className="type-caption text-muted-foreground">
                            {order.email}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>{order.product}</TableCell>
                      <TableCell className="font-medium">
                        {order.amount}
                      </TableCell>
                      <TableCell>
                        <StatusBadge
                          status={order.status}
                          label={order.statusLabel}
                        />
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {order.date}
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon-xs">
                          <MoreHorizontalIcon className="size-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              <div className="flex items-center justify-between border-t border-border/50 px-4 py-3">
                <p className="type-caption text-muted-foreground">
                  Showing {filtered.length} of {orders.length} orders
                </p>
                <div className="flex items-center gap-1">
                  <Button variant="outline" size="icon-xs" disabled>
                    <ChevronLeftIcon className="size-4" />
                  </Button>
                  <Button variant="outline" size="xs" className="min-w-8">
                    1
                  </Button>
                  <Button variant="ghost" size="xs" className="min-w-8">
                    2
                  </Button>
                  <Button variant="ghost" size="xs" className="min-w-8">
                    3
                  </Button>
                  <Button variant="outline" size="icon-xs">
                    <ChevronRightIcon className="size-4" />
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
