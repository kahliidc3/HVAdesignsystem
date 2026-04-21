"use client";

import { MenuIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme/theme-toggle";

export function TopBar({
  title,
  onMenuClick,
}: {
  title?: string;
  onMenuClick?: () => void;
}) {
  return (
    <header className="flex h-14 items-center gap-3 border-b border-border bg-card px-4 lg:px-6">
      {onMenuClick && (
        <Button
          variant="ghost"
          size="icon-sm"
          className="lg:hidden"
          onClick={onMenuClick}
        >
          <MenuIcon className="size-5" />
        </Button>
      )}
      {title && <h1 className="type-section-title text-foreground">{title}</h1>}
      <div className="ml-auto flex items-center gap-2">
        <ThemeToggle />
      </div>
    </header>
  );
}
