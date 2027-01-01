# Current Feature
<!-- Feature Name -->
## Feature
Dashboard UI - Phase 2 (`context/features/dashboard-phase-2-spec.md`) - branch `feature/dashboard-phase-2`, started from `main` (`1834aa1`)
## Status
In Progress
## Goals
- Collapsible sidebar
- Item types list with links to `/items/TYPE` (for example `/items/snippets`)
- Favorite collections
- Most recent collections
- User avatar area at the bottom
- Drawer icon to open/close the sidebar
- Always a drawer on mobile view
## Notes
- Mock data is imported directly from `src/lib/mock-data.ts` (`itemTypes`, `collections`, `currentUser`) - no database yet
- Item type links follow the route table in `context/project-overview.md`: `/items/${type.name}s` (`snippet` -> `/items/snippets`, `prompt` -> `/items/prompts`, ...)
- Planned: shadcn `sidebar` (`SidebarProvider`, `Sidebar`, `SidebarTrigger`; collapsible in icon mode on desktop, Sheet drawer on mobile) plus `avatar`, `tooltip`, `sheet`, `separator`, `skeleton`
- Planned files: `src/components/dashboard/app-sidebar.tsx`, `src/components/dashboard/item-type-icon.tsx` (Lucide icon + type colour per `SystemItemTypeName`); `TopBar` gets the `SidebarTrigger` drawer icon; `src/app/dashboard/layout.tsx` wraps everything in `SidebarProvider`
- The `/items/*` pages do not exist yet, so the type links are wired but their routes are a later feature
## Project status so far
- Next.js 16.5.3 + React 19.3.1 + Tailwind CSS v4.3.3 (Turbopack loader); dark mode by default (`dark` class on `<html>` plus `viewport.colorScheme: "dark"`)
- `src/app/page.tsx` is a bare `<h1>DevStash</h1>`
- `src/lib/mock-data.ts`: single source of truth for mock data (1 user, 7 system item types, 3 collections, 11 items)
- ShadCN UI initialized (`radix-nova`, Lucide icons, Geist); components so far: `button`, `input`
- Dashboard Phase 1 (merged into `main` via `1834aa1`): `/dashboard` route, `TopBar` (brand icon + name, search input, New Item button - display only), Sidebar/Main placeholders
- No database, auth, API routes or tests yet
## History
<!-- Keep this updated. Earliest to latest -->
- Project setup and boilerplate cleanup
- Mock data: added `src/lib/mock-data.ts` (user, 7 system item types, 3 collections, 11 items)
- Dashboard Phase 1: ShadCN UI initialized with the button component and theme variables
- Dashboard Phase 1: added the `/dashboard` route and layout (top bar with search and New Item button, Sidebar/Main placeholders), dark mode on by default
- Dashboard Phase 1: added the "DevStash" brand name and terminal icon to the top bar; merged into `main` (`1834aa1`)
- Dashboard Phase 2: started on `feature/dashboard-phase-2`; plan documented