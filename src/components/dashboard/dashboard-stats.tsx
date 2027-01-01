import { Boxes, FolderHeart, FolderOpen, Star, type LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";

interface DashboardStatsProps {
  itemCount: number;
  collectionCount: number;
  favoriteItemCount: number;
  favoriteCollectionCount: number;
}

interface Stat {
  label: string;
  value: number;
  icon: LucideIcon;
}

export function DashboardStats({
  itemCount,
  collectionCount,
  favoriteItemCount,
  favoriteCollectionCount,
}: DashboardStatsProps) {
  const stats: Stat[] = [
    { label: "Items", value: itemCount, icon: Boxes },
    { label: "Collections", value: collectionCount, icon: FolderOpen },
    { label: "Favorite items", value: favoriteItemCount, icon: Star },
    { label: "Favorite collections", value: favoriteCollectionCount, icon: FolderHeart },
  ];

  return (
    <section aria-label="Overview">
      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="gap-1 px-4">
            <dt className="truncate text-xs font-medium text-muted-foreground">
              {stat.label}
            </dt>
            <dd className="flex items-center justify-between gap-3">
              <span className="text-2xl font-semibold tracking-tight tabular-nums">
                {stat.value}
              </span>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <stat.icon className="size-4" aria-hidden="true" />
              </span>
            </dd>
          </Card>
        ))}
      </dl>
    </section>
  );
}
