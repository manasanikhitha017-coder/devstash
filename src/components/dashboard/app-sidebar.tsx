"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Folder, Star } from "lucide-react";

import { ItemTypeIcon } from "@/components/dashboard/item-type-icon";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { collections, currentUser, itemTypes } from "@/lib/mock-data";

const RECENT_COLLECTIONS_LIMIT = 5;

const favoriteCollections = collections.filter((collection) => collection.isFavorite);
const recentCollections = [...collections]
  .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt))
  .slice(0, RECENT_COLLECTIONS_LIMIT);

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function AppSidebar() {
  const pathname = usePathname();

  return (
    // Desktop only: sits below the sticky top bar (h-14) so the top bar spans the full width
    <Sidebar collapsible="icon" className="top-14! h-[calc(100svh-3.5rem)]!">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Types</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {itemTypes.map((type) => {
                // Route table in project-overview.md: /items/snippets, /items/prompts, ...
                const href = `/items/${type.name}s`;
                const label = `${type.name}s`;
                return (
                  <SidebarMenuItem key={type.id}>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname.startsWith(href)}
                      tooltip={label[0].toUpperCase() + label.slice(1)}
                    >
                      <Link href={href}>
                        <ItemTypeIcon icon={type.icon} name={type.name} />
                        <span>{label[0].toUpperCase() + label.slice(1)}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {favoriteCollections.length > 0 ? (
          <SidebarGroup>
            <SidebarGroupLabel>Favorite collections</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {favoriteCollections.map((collection) => (
                  <SidebarMenuItem key={collection.id}>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname.startsWith(`/collections/${collection.id}`)}
                      tooltip={collection.name}
                    >
                      <Link href={`/collections/${collection.id}`}>
                        <Star aria-hidden="true" />
                        <span>{collection.name}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ) : null}

        <SidebarGroup>
          <SidebarGroupLabel>Recent collections</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {recentCollections.map((collection) => (
                <SidebarMenuItem key={collection.id}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith(`/collections/${collection.id}`)}
                    tooltip={collection.name}
                  >
                    <Link href={`/collections/${collection.id}`}>
                      <Folder aria-hidden="true" />
                      <span>{collection.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="flex items-center gap-2 rounded-md p-1 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:p-0">
          <Avatar className="size-8 shrink-0">
            {currentUser.image ? (
              <AvatarImage src={currentUser.image} alt={currentUser.name} />
            ) : null}
            <AvatarFallback>{initials(currentUser.name)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
            <div className="flex items-center gap-1.5">
              <span className="truncate text-sm font-medium">{currentUser.name}</span>
              {currentUser.isPro ? (
                <span className="shrink-0 rounded-full bg-sidebar-accent px-1.5 py-0.5 text-xs font-medium text-sidebar-accent-foreground">
                  Pro
                </span>
              ) : null}
            </div>
            <p className="truncate text-xs text-muted-foreground">{currentUser.email}</p>
          </div>
        </div>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
