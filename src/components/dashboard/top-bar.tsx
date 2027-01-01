import Link from "next/link";
import { Plus, Search, SquareTerminal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";

export function TopBar() {
  return (
    <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-md">
      <div className="flex items-center gap-1 sm:flex-1 sm:gap-2">
        {/* Drawer icon: collapses the sidebar on desktop, opens the drawer on mobile */}
        <SidebarTrigger className="size-11 sm:size-9" />
        <Link
          href="/dashboard"
          aria-label="DevStash dashboard"
          className="flex shrink-0 items-center gap-2 text-base font-semibold tracking-tight text-foreground"
        >
          <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <SquareTerminal className="size-4" aria-hidden="true" />
          </span>
          {/* Icon-only below sm so the search field keeps usable width on phones */}
          <span className="hidden sm:inline">DevStash</span>
        </Link>
      </div>

      {/* Display only for now: search is wired up in a later phase */}
      <div className="relative min-w-0 flex-1 sm:max-w-md">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          type="search"
          aria-label="Search items"
          placeholder="Search items..."
          className="h-11 bg-input/30 pl-8 sm:h-9"
        />
      </div>

      <div className="flex items-center justify-end sm:flex-1">
        {/* Display only for now: opens the create-item dialog in a later phase */}
        <Button type="button" className="h-11 sm:h-9">
          <Plus data-icon="inline-start" aria-hidden="true" />
          New Item
        </Button>
      </div>
    </header>
  );
}
