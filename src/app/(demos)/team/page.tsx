"use client";

import { useState } from "react";
import {
  PlusIcon,
  UsersIcon,
  UserCheckIcon,
  BuildingIcon,
  MailIcon,
  MoreHorizontalIcon,
} from "lucide-react";
import { PageHeader } from "@/components/patterns/page-header";
import { StatCard } from "@/components/patterns/stat-card";
import { FilterTabs } from "@/components/patterns/filter-tabs";
import { StatusBadge } from "@/components/patterns/status-badge";
import { SearchInput } from "@/components/patterns/search-input";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { StatusType } from "@/types/ui";

interface Member {
  id: number;
  name: string;
  initials: string;
  role: string;
  department: string;
  email: string;
  status: StatusType;
  statusLabel: string;
  joined: string;
}

const members: Member[] = [
  {
    id: 1,
    name: "Sarah Chen",
    initials: "SC",
    role: "Head of Finance",
    department: "Finance",
    email: "sarah@hva.studio",
    status: "success",
    statusLabel: "Active",
    joined: "Jan 2023",
  },
  {
    id: 2,
    name: "Marcus Johnson",
    initials: "MJ",
    role: "Lead Engineer",
    department: "Engineering",
    email: "marcus@hva.studio",
    status: "success",
    statusLabel: "Active",
    joined: "Mar 2022",
  },
  {
    id: 3,
    name: "Emily Park",
    initials: "EP",
    role: "Senior Designer",
    department: "Design",
    email: "emily@hva.studio",
    status: "info",
    statusLabel: "In meeting",
    joined: "Jun 2022",
  },
  {
    id: 4,
    name: "David Kim",
    initials: "DK",
    role: "Account Executive",
    department: "Sales",
    email: "david@hva.studio",
    status: "warning",
    statusLabel: "Away",
    joined: "Sep 2023",
  },
  {
    id: 5,
    name: "Lina K.",
    initials: "LK",
    role: "UX Researcher",
    department: "Design",
    email: "lina@hva.studio",
    status: "success",
    statusLabel: "Active",
    joined: "Feb 2023",
  },
  {
    id: 6,
    name: "Alex D.",
    initials: "AD",
    role: "DevOps Engineer",
    department: "Engineering",
    email: "alex@hva.studio",
    status: "danger",
    statusLabel: "Offline",
    joined: "Nov 2022",
  },
  {
    id: 7,
    name: "Tom R.",
    initials: "TR",
    role: "Backend Engineer",
    department: "Engineering",
    email: "tom@hva.studio",
    status: "success",
    statusLabel: "Active",
    joined: "Jul 2022",
  },
  {
    id: 8,
    name: "Jessica M.",
    initials: "JM",
    role: "Product Manager",
    department: "Product",
    email: "jessica@hva.studio",
    status: "info",
    statusLabel: "In meeting",
    joined: "Apr 2021",
  },
  {
    id: 9,
    name: "Ana Lopez",
    initials: "AL",
    role: "Marketing Lead",
    department: "Marketing",
    email: "ana@hva.studio",
    status: "success",
    statusLabel: "Active",
    joined: "Aug 2023",
  },
];

const DEPARTMENTS = ["All", "Engineering", "Design", "Product", "Sales", "Finance", "Marketing"];

export default function TeamPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filterTabs = DEPARTMENTS.map((dep) => ({
    key: dep.toLowerCase(),
    label: dep,
    count:
      dep === "All"
        ? members.length
        : members.filter((m) => m.department === dep).length,
  }));

  const filtered = members.filter((m) => {
    if (activeFilter !== "all" && m.department.toLowerCase() !== activeFilter)
      return false;
    if (
      search &&
      !m.name.toLowerCase().includes(search.toLowerCase()) &&
      !m.role.toLowerCase().includes(search.toLowerCase())
    )
      return false;
    return true;
  });

  const activeCount = members.filter((m) => m.status === "success").length;
  const deptCount = new Set(members.map((m) => m.department)).size;

  return (
    <div className="app-page flex flex-col gap-6">
      <PageHeader
        title="Team"
        subtitle="Manage your team members and departments"
        actions={
          <Button>
            <PlusIcon className="size-4" />
            Invite Member
          </Button>
        }
      />

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total Members" value={members.length} icon={UsersIcon} />
        <StatCard label="Active Now" value={activeCount} icon={UserCheckIcon} hint="online right now" />
        <StatCard label="Departments" value={deptCount} icon={BuildingIcon} />
      </div>

      {/* Filters + search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <FilterTabs
          tabs={filterTabs}
          active={activeFilter}
          onSelect={setActiveFilter}
        />
        <SearchInput
          placeholder="Search members…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="sm:w-52"
        />
      </div>

      {/* Members grid */}
      {filtered.length === 0 ? (
        <p className="type-caption py-12 text-center text-muted-foreground">
          No members found
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((member) => (
            <Card key={member.id} className="group">
              <CardContent className="flex flex-col gap-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar size="lg">
                      <AvatarFallback>{member.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="type-card-title text-foreground">
                        {member.name}
                      </p>
                      <p className="type-caption text-muted-foreground">
                        {member.role}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <MoreHorizontalIcon className="size-4" />
                  </Button>
                </div>

                <div className="flex items-center justify-between">
                  <Badge variant="secondary">{member.department}</Badge>
                  <StatusBadge
                    status={member.status}
                    label={member.statusLabel}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-1.5 text-muted-foreground">
                    <MailIcon className="size-3.5 shrink-0" />
                    <span className="type-caption truncate">{member.email}</span>
                  </div>
                  <span className="type-caption shrink-0 text-muted-foreground">
                    Since {member.joined}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
