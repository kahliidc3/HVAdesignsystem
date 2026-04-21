"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { SidebarNav } from "@/components/patterns/sidebar-nav";
import { TopBar } from "@/components/patterns/top-bar";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import type { NavGroup } from "@/types/ui";

export function AppShell({
  children,
  navGroups,
  logo,
}: {
  children: React.ReactNode;
  navGroups: NavGroup[];
  logo?: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="app-shell flex h-screen overflow-hidden">
      {/* Desktop sidebar */}
      <aside className="hidden w-60 shrink-0 border-r border-sidebar-border bg-sidebar text-sidebar-foreground lg:flex lg:flex-col">
        <div className="flex h-14 items-center gap-2 border-b border-sidebar-border px-4">
          {logo ?? (
            <span className="type-section-title text-sidebar-foreground">
              HVA
            </span>
          )}
        </div>
        <div className="flex-1 overflow-y-auto">
          <SidebarNav groups={navGroups} />
        </div>
      </aside>

      {/* Mobile sidebar */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="left"
          showCloseButton={false}
          className="w-60 bg-sidebar p-0 text-sidebar-foreground"
        >
          <div className="flex h-14 items-center gap-2 border-b border-sidebar-border px-4">
            {logo ?? (
              <span className="type-section-title text-sidebar-foreground">
                HVA
              </span>
            )}
          </div>
          <SidebarNav groups={navGroups} />
        </SheetContent>
      </Sheet>

      {/* Main */}
      <div className="flex flex-1 flex-col">
        <TopBar onMenuClick={() => setMobileOpen(true)} />
        <main
          className={cn(
            "app-route-content flex-1 overflow-y-auto p-4 lg:p-6"
          )}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
