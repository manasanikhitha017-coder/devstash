# Current Feature
<!-- Feature Name -->
## Feature
Dashboard UI - Phase 3 (`context/features/dashboard-phase-3-spec.md`) - branch `feature/dashboard-phase-3`, started from `main` (`071934b`)
## Status
Completed - merged into `main` (`a1e17b6`)
## Goals
- Main area to the right of the sidebar (`/dashboard` page content)
- 4 stat cards at the top: number of items, collections, favorite items and favorite collections (not in the screenshot)
- Recent collections
- Pinned items
- 10 recent items
## Notes
- Mock data is imported directly from `src/lib/mock-data.ts` (`itemTypes`, `collections`, `items`) - no database yet
- Implemented: `src/app/dashboard/page.tsx` (server component) composes `DashboardStats`, `CollectionCard` and `ItemRow` from `src/components/dashboard/`; shadcn `card` and `badge` added
- Stats (top of main area): Items 11, Collections 3, Favorite items 2, Favorite collections 1 = `items.length`, `collections.length`, `isFavorite` items, `isFavorite` collections; 1 column on phones, 2 from `sm`, 4 from `xl`
- Recent collections = all collections sorted by `updatedAt` descending (limit 6); cards link to `/collections/<id>` like the sidebar (route is a later feature) and show item count, updated date and a star for favorites
- Pinned items = `items.filter(isPinned)` (1 item); section is hidden when nothing is pinned
- Recent items = all items sorted by `updatedAt` descending, first 10 (`RECENT_ITEMS_LIMIT`); a pinned item also appears here
- Item rows show type icon + colour (`ItemTypeIcon`), title (wraps to 2 lines on phones, the pin icon marks pinned items), description, singular type name and collection badges; rows are not links yet (no item detail route)
- Dates are absolute UTC dates (`Dec 30, 2026`) from `src/lib/format.ts` (`formatDate`, `formatCount`) because the page is statically prerendered - relative times would freeze at build time
- The old "Main" placeholder heading is gone; page sections are `section[aria-labelledby]` with `h2` labels and `h3` item/collection titles; empty states ("No collections yet." / "No items yet.") exist for zero data
- At 360px item titles wrap instead of truncating (the date sits on the right of the title row); side by side title+date truncation cut every title
- Verified with tsc, lint, build and headless Chrome at 360, 768, 1024, 1280, 1536px: no horizontal overflow, main area starts at x=256 from 768px up and x=0 (drawer) at 360px, lowest text contrast 6.94:1
## Project status so far
- Next.js 16.5.3 + React 19.3.1 + Tailwind CSS v4.3.3 (Turbopack loader); dark mode by default (`dark` class on `<html>` plus `viewport.colorScheme: "dark"`)
- `src/app/page.tsx` is a bare `<h1>DevStash</h1>`
- `src/lib/mock-data.ts`: single source of truth for mock data (1 user, 7 system item types, 3 collections, 11 items)
- ShadCN UI initialized (`radix-nova`, Lucide icons, Geist); components so far: `avatar`, `badge`, `button`, `card`, `input`, `separator`, `sheet`, `sidebar`, `skeleton`, `tooltip`
- Dashboard Phase 1 (merged into `main` via `1834aa1`): `/dashboard` route, `TopBar` (brand icon + name, search input, New Item button - display only), Sidebar/Main placeholders
- Dashboard Phase 2 (merged into `main` via `d41f7c5`): collapsible sidebar with item types, favorite and recent collections, user area; drawer below 768px
- Dashboard Phase 3 (merged into `main` via `a1e17b6`): dashboard main area - 4 stat cards, recent collections, pinned items, 10 recent items (from the mock data)
- No database, auth, API routes or tests yet
## History
<!-- Keep this updated. Earliest to latest -->
- Project setup and boilerplate cleanup
- Mock data: added `src/lib/mock-data.ts` (user, 7 system item types, 3 collections, 11 items)
- Dashboard Phase 1: ShadCN UI initialized with the button component and theme variables
- Dashboard Phase 1: added the `/dashboard` route and layout (top bar with search and New Item button, Sidebar/Main placeholders), dark mode on by default
- Dashboard Phase 1: added the "DevStash" brand name and terminal icon to the top bar; merged into `main` (`1834aa1`)
- Dashboard Phase 2: started on `feature/dashboard-phase-2`; plan documented
- Dashboard Phase 2: implemented collapsible sidebar (item types, favorite and recent collections, user avatar area), drawer icon in the top bar, drawer below 768px (phones); merged into `main` (`d41f7c5`)
- Dashboard Phase 3: started on `feature/dashboard-phase-3`; plan documented
- Dashboard Phase 3: implemented the dashboard main area (4 stat cards, recent collections, pinned items, 10 recent items) on `feature/dashboard-phase-3`; merged into `main` (`a1e17b6`)