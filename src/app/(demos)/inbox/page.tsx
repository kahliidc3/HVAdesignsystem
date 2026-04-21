"use client";

import { useState } from "react";
import {
  StarIcon,
  ArchiveIcon,
  ReplyIcon,
  TrashIcon,
  MoreHorizontalIcon,
  PaperclipIcon,
  SendIcon,
} from "lucide-react";
import { PageHeader } from "@/components/patterns/page-header";
import { FilterTabs } from "@/components/patterns/filter-tabs";
import { StatusBadge } from "@/components/patterns/status-badge";
import { SearchInput } from "@/components/patterns/search-input";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { StatusType } from "@/types/ui";

interface Message {
  id: number;
  from: string;
  initials: string;
  subject: string;
  preview: string;
  body: string;
  time: string;
  date: string;
  unread: boolean;
  starred: boolean;
  tag: string;
  priority: StatusType;
}

const messages: Message[] = [
  {
    id: 1,
    from: "Sarah Chen",
    initials: "SC",
    subject: "Q2 Revenue Report Ready for Review",
    preview: "Hi team, the Q2 revenue report has been finalized and is ready for review.",
    body: `Hi team,

The Q2 revenue report has been finalized and is ready for your review. We saw a 23% increase compared to Q1, driven primarily by the enterprise segment.

Key highlights:
• Enterprise ARR grew to $2.4M
• Net Revenue Retention hit 118%
• 12 new enterprise logos added this quarter

Please review and share your feedback by Friday. I'll be available for a sync call on Thursday afternoon if anyone has questions.

Best,
Sarah`,
    time: "10:32 AM",
    date: "Today",
    unread: true,
    starred: false,
    tag: "Finance",
    priority: "info",
  },
  {
    id: 2,
    from: "Marcus Johnson",
    initials: "MJ",
    subject: "Urgent: Production deploy blocked",
    preview: "The CI pipeline is failing on the auth service. We need to investigate immediately.",
    body: `Team,

The CI pipeline has been failing for the past 2 hours on the auth service. The root issue appears to be a dependency conflict introduced in the latest merge.

Current status:
• 3 PRs blocked from merging
• Staging environment is unavailable
• The on-call team is investigating

I've already rolled back to the last stable build (v2.4.1). Staging should be back up within 30 minutes.

Action needed: @DevOps please check the dependency tree in PR #284.

Marcus`,
    time: "9:15 AM",
    date: "Today",
    unread: true,
    starred: true,
    tag: "Engineering",
    priority: "danger",
  },
  {
    id: 3,
    from: "Emily Park",
    initials: "EP",
    subject: "Design System v2.0 — Component Inventory",
    preview: "Sharing the updated component inventory for the design system refresh.",
    body: `Hi all,

Attached is the updated component inventory for the Design System v2.0 refresh. I've audited all 47 components and categorised them by complexity and usage frequency.

Summary:
• 18 components need minor updates
• 7 components need full redesigns
• 4 components are deprecated and can be removed
• 18 components are stable — no changes needed

I'd love to schedule a review session with the frontend team to align on priorities. Let me know your availability for next week.

Cheers,
Emily`,
    time: "Yesterday",
    date: "Yesterday",
    unread: false,
    starred: true,
    tag: "Design",
    priority: "success",
  },
  {
    id: 4,
    from: "David Kim",
    initials: "DK",
    subject: "Client onboarding — GlobalFin delayed",
    preview: "The GlobalFin onboarding timeline has been pushed back by two weeks.",
    body: `Hi,

Unfortunately, GlobalFin has requested a two-week delay on their onboarding. Their legal team needs more time to complete the data processing agreement review.

Impact:
• Original go-live: June 2
• New go-live: June 16
• $48K ARR affected this quarter

I've synced with their account manager and have a revised timeline locked in. No action needed from the team right now.

I'll send a full update after our check-in call on Wednesday.

David`,
    time: "Mon",
    date: "Monday",
    unread: false,
    starred: false,
    tag: "Sales",
    priority: "warning",
  },
  {
    id: 5,
    from: "Lina K.",
    initials: "LK",
    subject: "User Research findings — Checkout flow",
    preview: "Our Q1 checkout flow research is complete. Key takeaway: 3-step checkout wins.",
    body: `Team,

The user research study on the checkout flow is complete. We ran 24 moderated sessions and the results are clear.

Key findings:
• Users prefer 3-step checkout over single-page
• Progress indicators reduced abandonment by 31%
• Mobile users struggle with the card input form
• 68% of users use autofill — we should optimise for this

Recommendation: prioritise the 3-step checkout redesign in the next sprint. Full report is in Notion.

Happy to present findings in the next design review.

Lina`,
    time: "Sun",
    date: "Sunday",
    unread: false,
    starred: false,
    tag: "Research",
    priority: "info",
  },
];

const filterTabs = [
  { key: "all", label: "All", count: messages.length },
  { key: "unread", label: "Unread", count: messages.filter((m) => m.unread).length },
  { key: "starred", label: "Starred", count: messages.filter((m) => m.starred).length },
];

export default function InboxPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [selected, setSelected] = useState<Message>(messages[0]);
  const [search, setSearch] = useState("");
  const [replying, setReplying] = useState(false);

  const filtered = messages.filter((m) => {
    if (activeTab === "unread" && !m.unread) return false;
    if (activeTab === "starred" && !m.starred) return false;
    if (
      search &&
      !m.subject.toLowerCase().includes(search.toLowerCase()) &&
      !m.from.toLowerCase().includes(search.toLowerCase())
    )
      return false;
    return true;
  });

  return (
    <div className="app-page flex flex-col gap-4">
      <PageHeader
        title="Inbox"
        subtitle="Your messages and notifications"
        actions={
          <Button>
            <SendIcon className="size-4" />
            Compose
          </Button>
        }
      />

      <div className="flex gap-4">
        {/* ── Left: message list ── */}
        <div className="flex w-72 shrink-0 flex-col gap-3">
          <SearchInput
            placeholder="Search messages…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <FilterTabs
            tabs={filterTabs}
            active={activeTab}
            onSelect={setActiveTab}
          />

          <div className="flex flex-col gap-1">
            {filtered.length === 0 ? (
              <p className="type-caption py-8 text-center text-muted-foreground">
                No messages found
              </p>
            ) : (
              filtered.map((msg) => (
                <button
                  key={msg.id}
                  onClick={() => { setSelected(msg); setReplying(false); }}
                  className={cn(
                    "w-full rounded-lg border p-3 text-left transition-colors",
                    selected.id === msg.id
                      ? "border-primary/35 bg-primary/5"
                      : "border-transparent hover:bg-muted"
                  )}
                >
                  <div className="flex items-start gap-2.5">
                    <Avatar size="sm">
                      <AvatarFallback>{msg.initials}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={cn(
                            "truncate text-sm",
                            msg.unread
                              ? "font-semibold text-foreground"
                              : "font-medium text-muted-foreground"
                          )}
                        >
                          {msg.from}
                        </span>
                        <span className="type-caption shrink-0 text-muted-foreground">
                          {msg.time}
                        </span>
                      </div>
                      <p
                        className={cn(
                          "truncate text-xs",
                          msg.unread
                            ? "font-medium text-foreground"
                            : "text-muted-foreground"
                        )}
                      >
                        {msg.subject}
                      </p>
                      <p className="type-caption mt-0.5 truncate text-muted-foreground">
                        {msg.preview}
                      </p>
                    </div>
                    {msg.unread && (
                      <span className="mt-1 size-2 shrink-0 rounded-full bg-primary" />
                    )}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* ── Right: message detail ── */}
        <Card className="min-w-0 flex-1">
          <CardContent className="flex flex-col gap-4 p-5">
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <h2 className="type-detail-title text-foreground">
                  {selected.subject}
                </h2>
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={selected.priority} label={selected.tag} />
                  <span className="type-caption text-muted-foreground">
                    {selected.date} · {selected.time}
                  </span>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <Button variant="ghost" size="icon-sm">
                  <StarIcon
                    className={cn(
                      "size-4",
                      selected.starred && "fill-amber-400 text-amber-400"
                    )}
                  />
                </Button>
                <Button variant="ghost" size="icon-sm">
                  <ArchiveIcon className="size-4" />
                </Button>
                <Button variant="ghost" size="icon-sm">
                  <TrashIcon className="size-4" />
                </Button>
                <Button variant="ghost" size="icon-sm">
                  <MoreHorizontalIcon className="size-4" />
                </Button>
              </div>
            </div>

            {/* Sender */}
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>{selected.initials}</AvatarFallback>
              </Avatar>
              <div>
                <p className="type-card-title text-foreground">{selected.from}</p>
                <p className="type-caption text-muted-foreground">to me</p>
              </div>
            </div>

            <Separator />

            {/* Body */}
            <pre className="type-body font-sans leading-relaxed whitespace-pre-wrap text-foreground">
              {selected.body}
            </pre>

            <Separator />

            {/* Reply */}
            {replying ? (
              <div className="flex flex-col gap-3">
                <Textarea
                  placeholder={`Reply to ${selected.from}…`}
                  className="min-h-24 resize-none"
                  autoFocus
                />
                <div className="flex items-center gap-2">
                  <Button size="sm">
                    <SendIcon className="size-3.5" />
                    Send Reply
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setReplying(false)}
                  >
                    Cancel
                  </Button>
                  <Button variant="ghost" size="icon-sm" className="ml-auto">
                    <PaperclipIcon className="size-4" />
                  </Button>
                </div>
              </div>
            ) : (
              <Button
                variant="outline"
                className="w-fit"
                onClick={() => setReplying(true)}
              >
                <ReplyIcon className="size-4" />
                Reply
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
