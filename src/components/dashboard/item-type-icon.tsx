import {
  Code,
  File as FileIcon,
  Image as ImageIcon,
  Link as LinkIcon,
  Sparkles,
  StickyNote,
  Terminal,
  type LucideIcon,
} from "lucide-react";

import type { SystemItemTypeName } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

// Icon names come from the mock data (`icon` field); they match the mapping in
// context/project-overview.md. Unknown names fall back to the file icon.
const ICONS: Record<string, LucideIcon> = {
  Code,
  Sparkles,
  Terminal,
  StickyNote,
  File: FileIcon,
  Image: ImageIcon,
  Link: LinkIcon,
};

// Static class names so Tailwind can see them (colours from project-overview.md).
const COLORS: Record<SystemItemTypeName, string> = {
  snippet: "text-[#3b82f6]",
  prompt: "text-[#8b5cf6]",
  command: "text-[#f97316]",
  note: "text-[#fde047]",
  file: "text-[#6b7280]",
  image: "text-[#ec4899]",
  link: "text-[#10b981]",
};

interface ItemTypeIconProps {
  /** Lucide icon name stored on the item type */
  icon: string;
  /** System item type name, used to pick the type colour */
  name: SystemItemTypeName;
  className?: string;
}

export function ItemTypeIcon({ icon, name, className }: ItemTypeIconProps) {
  const Icon = ICONS[icon] ?? FileIcon;

  return <Icon aria-hidden="true" className={cn(COLORS[name], className)} />;
}
