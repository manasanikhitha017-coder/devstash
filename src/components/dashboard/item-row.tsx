import { Folder, Pin } from "lucide-react";

import { ItemTypeIcon } from "@/components/dashboard/item-type-icon";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/format";
import { itemTypes, type MockItem } from "@/lib/mock-data";

const itemTypeById = new Map(itemTypes.map((type) => [type.id, type]));

interface ItemRowProps {
  item: MockItem;
  /** Names of the collections the item belongs to */
  collectionNames: string[];
}

export function ItemRow({ item, collectionNames }: ItemRowProps) {
  const type = itemTypeById.get(item.itemTypeId);

  return (
    <li className="flex items-start gap-3 px-4 py-3">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
        {type ? <ItemTypeIcon icon={type.icon} name={type.name} className="size-4" /> : null}
      </span>

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-1.5">
            <h3 className="line-clamp-2 min-w-0 font-medium break-words">{item.title}</h3>
            {item.isPinned ? (
              <>
                <Pin aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
                <span className="sr-only">Pinned</span>
              </>
            ) : null}
          </div>
          <time
            dateTime={item.updatedAt}
            className="shrink-0 text-xs text-muted-foreground tabular-nums"
          >
            <span className="sr-only">Updated </span>
            {formatDate(item.updatedAt)}
          </time>
        </div>

        {item.description ? (
          <p className="line-clamp-1 text-muted-foreground">{item.description}</p>
        ) : null}

        {type || collectionNames.length > 0 ? (
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            {type ? <span className="capitalize">{type.name}</span> : null}
            {collectionNames.map((name) => (
              <Badge key={name} variant="secondary" className="gap-1">
                <Folder aria-hidden="true" />
                {name}
              </Badge>
            ))}
          </div>
        ) : null}
      </div>
    </li>
  );
}
