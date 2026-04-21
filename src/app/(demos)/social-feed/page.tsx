"use client";

import {
  HeartIcon,
  MessageCircleIcon,
  ShareIcon,
  BookmarkIcon,
  ImageIcon,
  SmileIcon,
  SendIcon,
} from "lucide-react";
import { PageHeader } from "@/components/patterns/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";

const posts = [
  {
    author: "Jessica M.",
    initials: "JM",
    time: "12 min ago",
    content:
      "Just shipped the new onboarding flow! Conversion rates are already looking promising. Big thanks to the design team for the incredible work on the illustrations.",
    likes: 48,
    comments: 12,
    shares: 5,
    tags: ["Product", "Launch"],
  },
  {
    author: "Tom R.",
    initials: "TR",
    time: "1 hr ago",
    content:
      "Finished reading 'Designing Data-Intensive Applications' - highly recommend it for anyone working on distributed systems. The chapters on replication and partitioning are gold.",
    likes: 91,
    comments: 23,
    shares: 18,
    tags: ["Books", "Engineering"],
  },
  {
    author: "Lina K.",
    initials: "LK",
    time: "3 hrs ago",
    content:
      "Our Q1 user research findings are in! Key takeaway: users want fewer steps in checkout. We're planning a sprint to address the top 3 pain points.",
    likes: 36,
    comments: 8,
    shares: 3,
    tags: ["Research", "UX"],
  },
  {
    author: "Alex D.",
    initials: "AD",
    time: "5 hrs ago",
    content:
      "PSA: The new API rate limits go into effect next Monday. Make sure your integrations handle 429 responses gracefully. Docs have been updated with retry guidance.",
    likes: 72,
    comments: 31,
    shares: 22,
    tags: ["API", "DevOps"],
  },
];

export default function SocialFeedPage() {
  return (
    <div className="app-page mx-auto flex max-w-2xl flex-col gap-6">
      <PageHeader title="Feed" subtitle="What's happening in your network" />

      {/* Compose */}
      <Card>
        <CardContent className="flex flex-col gap-3">
          <div className="flex items-start gap-3">
            <Avatar>
              <AvatarFallback>YO</AvatarFallback>
            </Avatar>
            <Textarea
              placeholder="What's on your mind?"
              className="min-h-10 flex-1 resize-none border-0 bg-transparent p-0 shadow-none focus-visible:ring-0"
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon-sm">
                <ImageIcon className="size-4" />
              </Button>
              <Button variant="ghost" size="icon-sm">
                <SmileIcon className="size-4" />
              </Button>
            </div>
            <Button size="sm">
              <SendIcon data-icon="inline-start" className="size-3.5" />
              Post
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Posts */}
      {posts.map((post, i) => (
        <Card key={i}>
          <CardContent className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>{post.initials}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="type-card-title text-foreground">
                  {post.author}
                </p>
                <p className="type-caption text-muted-foreground">
                  {post.time}
                </p>
              </div>
              <Button variant="ghost" size="icon-sm">
                <BookmarkIcon className="size-4" />
              </Button>
            </div>

            <p className="type-body text-foreground">{post.content}</p>

            <div className="flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>

            <Separator />

            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground">
                <HeartIcon className="size-4" />
                {post.likes}
              </Button>
              <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground">
                <MessageCircleIcon className="size-4" />
                {post.comments}
              </Button>
              <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground">
                <ShareIcon className="size-4" />
                {post.shares}
              </Button>
              <div className="ml-auto">
                <AvatarGroup>
                  <Avatar size="sm"><AvatarFallback>A</AvatarFallback></Avatar>
                  <Avatar size="sm"><AvatarFallback>B</AvatarFallback></Avatar>
                  <Avatar size="sm"><AvatarFallback>C</AvatarFallback></Avatar>
                </AvatarGroup>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
