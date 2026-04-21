"use client";

import {
  ArrowLeftIcon,
  MailIcon,
  PhoneIcon,
  MapPinIcon,
  CalendarIcon,
  EditIcon,
  MoreHorizontalIcon,
  ClockIcon,
  CheckCircleIcon,
  MessageSquareIcon,
  FileTextIcon,
} from "lucide-react";
import Link from "next/link";
import { SectionCard } from "@/components/patterns/section-card";
import { StatusBadge } from "@/components/patterns/status-badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress, ProgressTrack, ProgressIndicator } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

const activities = [
  { icon: CheckCircleIcon, color: "text-[var(--status-success)]", title: "Invoice #1042 paid", description: "$4,800.00 received", time: "2 hrs ago" },
  { icon: MessageSquareIcon, color: "text-[var(--status-info)]", title: "New comment on project", description: "Sarah left feedback on the wireframes", time: "5 hrs ago" },
  { icon: FileTextIcon, color: "text-muted-foreground", title: "Proposal sent", description: "Q2 consulting proposal delivered", time: "1 day ago" },
  { icon: CalendarIcon, color: "text-[var(--status-warning)]", title: "Meeting scheduled", description: "Review call on April 15 at 2:00 PM", time: "2 days ago" },
];

export default function DetailPage() {
  return (
    <div className="app-page flex flex-col gap-6">
      {/* Back nav */}
      <Link
        href="/crm-dashboard"
        className="motion-enter-fast type-label inline-flex w-fit items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeftIcon className="size-4" />
        Back to Dashboard
      </Link>

      {/* Entity header */}
      <div className="motion-page-header flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="detail-page-header__identity flex items-start gap-4">
          <Avatar size="lg" className="size-14">
            <AvatarFallback className="text-lg">AC</AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-1">
            <h1 className="type-detail-title text-foreground">Acme Corporation</h1>
            <p className="type-page-subtitle text-muted-foreground">
              Enterprise client since January 2024
            </p>
            <div className="detail-page-header__chips mt-1 flex flex-wrap items-center gap-2">
              <StatusBadge status="success" label="Active" />
              <Badge variant="secondary">Enterprise</Badge>
              <Badge variant="info">Priority</Badge>
            </div>
          </div>
        </div>
        <div className="motion-header-controls flex items-center gap-2">
          <Button variant="outline" size="sm">
            <EditIcon className="size-4" />
            Edit
          </Button>
          <Button variant="ghost" size="icon-sm">
            <MoreHorizontalIcon className="size-4" />
          </Button>
        </div>
      </div>

      {/* Meta row */}
      <div className="detail-page-header__meta flex flex-wrap gap-4 rounded-lg bg-muted/50 px-4 py-3">
        <div className="flex items-center gap-2 text-muted-foreground">
          <MailIcon className="size-4" />
          <span className="type-label">contact@acme.co</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <PhoneIcon className="size-4" />
          <span className="type-label">+1 (555) 123-4567</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <MapPinIcon className="size-4" />
          <span className="type-label">San Francisco, CA</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <CalendarIcon className="size-4" />
          <span className="type-label">Joined Jan 15, 2024</span>
        </div>
      </div>

      {/* Content sections */}
      <div className="detail-page-stack grid gap-4 lg:grid-cols-3">
        <div className="flex flex-col gap-4 lg:col-span-2">
          <SectionCard title="Project Overview" action={<Button variant="ghost" size="icon-xs"><EditIcon className="size-3.5" /></Button>}>
            <div className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-0.5">
                  <span className="type-caption text-muted-foreground">Total Revenue</span>
                  <span className="type-metric text-foreground">$48,200</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="type-caption text-muted-foreground">Open Invoices</span>
                  <span className="type-metric text-foreground">$8,400</span>
                </div>
              </div>
              <Separator />
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="type-label text-foreground">Project Progress</span>
                  <span className="type-caption text-muted-foreground">72%</span>
                </div>
                <Progress value={72}>
                  <ProgressTrack>
                    <ProgressIndicator />
                  </ProgressTrack>
                </Progress>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Key Contacts">
            <div className="flex flex-col gap-3">
              {[
                { name: "Sarah Chen", role: "VP of Engineering", initials: "SC" },
                { name: "Marcus Johnson", role: "Product Manager", initials: "MJ" },
                { name: "Emily Park", role: "Finance Director", initials: "EP" },
              ].map((contact) => (
                <div key={contact.name} className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>{contact.initials}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="type-card-title text-foreground">{contact.name}</p>
                    <p className="type-caption text-muted-foreground">{contact.role}</p>
                  </div>
                  <Button variant="ghost" size="icon-xs">
                    <MailIcon className="size-3.5" />
                  </Button>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Activity timeline */}
        <SectionCard title="Recent Activity">
          <div className="flex flex-col gap-0">
            {activities.map((a, i) => {
              const Icon = a.icon;
              return (
                <div key={i} className="relative flex gap-3 pb-6 last:pb-0">
                  {i < activities.length - 1 && (
                    <div className="absolute left-[11px] top-6 bottom-0 w-px bg-border" />
                  )}
                  <div className={`flex size-6 shrink-0 items-center justify-center rounded-full bg-muted ${a.color}`}>
                    <Icon className="size-3.5" />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <p className="type-label text-foreground">{a.title}</p>
                    <p className="type-caption text-muted-foreground">{a.description}</p>
                    <p className="type-caption flex items-center gap-1 text-muted-foreground">
                      <ClockIcon className="size-3" />
                      {a.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
