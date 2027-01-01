import Link from "next/link";
import { Folder, Star } from "lucide-react";

import { Card } from "@/components/ui/card";
import { formatCount, formatDate } from "@/lib/format";
import type { MockCollection } from "@/lib/mock-data";

interface CollectionCardProps {
  collection: MockCollection;
  itemCount: number;
}

export function CollectionCard({ collection, itemCount }: CollectionCardProps) {
  return (
    <Link
      href={`/collections/${collection.id}`}
      className="group block rounded-xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      <Card className="h-full gap-3 px-4 transition-shadow duration-150 group-hover:ring-foreground/25">
        <div className="flex items-center justify-between gap-2">
          <span className="flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <Folder className="size-4" aria-hidden="true" />
          </span>
          {collection.isFavorite ? (
            <>
              <Star aria-hidden="true" className="size-4 fill-current text-muted-foreground" />
              <span className="sr-only">Favorite collection</span>
            </>
          ) : null}
        </div>

        <div className="min-w-0 space-y-1">
          <h3 className="truncate font-medium">{collection.name}</h3>
          {collection.description ? (
            <p className="line-clamp-2 text-muted-foreground">{collection.description}</p>
          ) : null}
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>{formatCount(itemCount, "item")}</span>
          <time dateTime={collection.updatedAt} className="tabular-nums">
            <span className="sr-only">Updated </span>
            {formatDate(collection.updatedAt)}
          </time>
        </div>
      </Card>
    </Link>
  );
}
