import Link from "next/link";
import { Plus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function TopBar() {
  return (
    <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-md">
      <div className="flex items-center sm:flex-1">
        <Link
          href="/dashboard"
          className="shrink-0 text-base font-semibold tracking-tight text-foreground"
        >
          DevStash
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
