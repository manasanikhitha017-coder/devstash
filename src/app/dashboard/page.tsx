import { CollectionCard } from "@/components/dashboard/collection-card";
import { DashboardStats } from "@/components/dashboard/dashboard-stats";
import { ItemRow } from "@/components/dashboard/item-row";
import { Card } from "@/components/ui/card";
import { collections, items, type MockItem } from "@/lib/mock-data";

const RECENT_COLLECTIONS_LIMIT = 6;
const RECENT_ITEMS_LIMIT = 10;

function byUpdatedAtDesc(a: { updatedAt: string }, b: { updatedAt: string }) {
  return Date.parse(b.updatedAt) - Date.parse(a.updatedAt);
}

const recentCollections = [...collections].sort(byUpdatedAtDesc).slice(0, RECENT_COLLECTIONS_LIMIT);
const pinnedItems = items.filter((item) => item.isPinned);
const recentItems = [...items].sort(byUpdatedAtDesc).slice(0, RECENT_ITEMS_LIMIT);

const collectionNameById = new Map(collections.map((collection) => [collection.id, collection.name]));

function collectionNamesFor(item: MockItem) {
  return item.collectionIds
    .map((id) => collectionNameById.get(id))
    .filter((name): name is string => name !== undefined);
}

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <DashboardStats
        itemCount={items.length}
        collectionCount={collections.length}
        favoriteItemCount={items.filter((item) => item.isFavorite).length}
        favoriteCollectionCount={collections.filter((collection) => collection.isFavorite).length}
      />

      <section aria-labelledby="recent-collections-heading" className="space-y-3">
        <h2
          id="recent-collections-heading"
          className="text-xs font-semibold tracking-wider text-muted-foreground uppercase"
        >
          Recent collections
        </h2>
        {recentCollections.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {recentCollections.map((collection) => (
              <CollectionCard
                key={collection.id}
                collection={collection}
                itemCount={items.filter((item) => item.collectionIds.includes(collection.id)).length}
              />
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No collections yet.</p>
        )}
      </section>

      {pinnedItems.length > 0 ? (
        <section aria-labelledby="pinned-items-heading" className="space-y-3">
          <h2
            id="pinned-items-heading"
            className="text-xs font-semibold tracking-wider text-muted-foreground uppercase"
          >
            Pinned items
          </h2>
          <Card className="py-0">
            <ul className="divide-y divide-border">
              {pinnedItems.map((item) => (
                <ItemRow key={item.id} item={item} collectionNames={collectionNamesFor(item)} />
              ))}
            </ul>
          </Card>
        </section>
      ) : null}

      <section aria-labelledby="recent-items-heading" className="space-y-3">
        <h2
          id="recent-items-heading"
          className="text-xs font-semibold tracking-wider text-muted-foreground uppercase"
        >
          Recent items
        </h2>
        {recentItems.length > 0 ? (
          <Card className="py-0">
            <ul className="divide-y divide-border">
              {recentItems.map((item) => (
                <ItemRow key={item.id} item={item} collectionNames={collectionNamesFor(item)} />
              ))}
            </ul>
          </Card>
        ) : (
          <p className="text-sm text-muted-foreground">No items yet.</p>
        )}
      </section>
    </div>
  );
}
