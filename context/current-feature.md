# Current Feature

<!-- Feature Name -->

## Feature

Dashboard UI - Phase 1 (`context/features/dashboard-phase-1-spec.md`)

## Status

In Progress

## Goals

- ShadCN UI initialization and component installation
- Dashboard route at `/dashboard`
- Main dashboard layout and global styles
- Dark mode by default
- Top bar with search and "new item" button (display only)
- Placeholders for the sidebar and main area (an `h2` with "Sidebar" and "Main")

## Notes

- Branch: `feature/dashboard-phase-1` (starts from `feature/mock-data`, which is not merged into `main` yet)
- ShadCN initialized with `npx shadcn@latest init -y -b radix -p nova` (v4.24.1, radix base, "Nova" preset: Lucide icons + Geist)
- ShadCN added: `components.json`, `src/lib/utils.ts` (`cn` re-exported from the `cn` package), `src/components/ui/button.tsx`
- New dependencies: `class-variance-authority`, `cn`, `lucide-react`, `radix-ui`, `shadcn`, `tw-animate-css`
- `src/app/globals.css` now has the ShadCN imports (`tw-animate-css`, `shadcn/tailwind.css`), the `dark` custom variant, `@theme inline` tokens, `:root` and `.dark` colour variables, and base layer styles (`body` uses `bg-background text-foreground`, `html` uses Geist)
- Fixed the ShadCN-generated font tokens: `--font-sans`/`--font-heading` now point to `--font-geist-sans` and `--font-mono` to `--font-geist-mono` (the CLI wrote a self-referencing `--font-sans: var(--font-sans)`)
- Added the `input` component with `npx shadcn@latest add input -y` (`src/components/ui/input.tsx`)
- `src/app/dashboard/layout.tsx`: `TopBar` on top, an `aside` placeholder with an `h2` "Sidebar" (256px, `bg-sidebar`), and a `main` area that renders the page
- `src/app/dashboard/page.tsx`: an `h2` "Main" placeholder
- `src/components/dashboard/top-bar.tsx`: sticky header with the "DevStash" brand link (to `/dashboard`) on the left - a `SquareTerminal` icon in a `bg-primary` rounded chip plus the name (name hidden below `sm`, so phones show the icon only and the search keeps its width) - a "Search items..." input (Search icon) in the middle and a "New Item" button (Plus icon) on the right; search and button are display only, no handlers yet
- Dark mode by default: `dark` class on `<html>` in `src/app/layout.tsx` plus `viewport.colorScheme = "dark"`, so the ShadCN dark tokens apply and native controls/scrollbars are dark. Metadata title is now "DevStash" (was "Create Next App")
- Top bar controls are 44px tall below the `sm` breakpoint (36px from `sm` up) for touch targets
- All phase 1 spec items are implemented; status stays In Progress until the work is reviewed

## Project status so far

- Next.js 16.5.3 + React 19.3.1 + Tailwind CSS v4.3.3 (Turbopack loader), base template cleaned out
- `src/app/page.tsx` is a bare `<h1>DevStash</h1>`
- `src/lib/mock-data.ts` is the single source of truth for mock data (user, 7 system item types, 3 collections, 11 items) - committed on `feature/mock-data` (`ea1e500`) and merged into `main` via PR #1
- ShadCN UI initialized on this branch (see notes) with `button` and `input` components
- `/dashboard` route exists: top bar, Sidebar/Main placeholders, dark theme by default
- No database, auth, API routes or tests yet

## History

<!-- Keep this updated. Earliest to latest -->

- Project setup and boilerplate cleanup
- Mock data: added `src/lib/mock-data.ts` (user, 7 system item types, 3 collections, 11 items)
- Dashboard Phase 1: started on `feature/dashboard-phase-1`; ShadCN UI initialized with the button component and theme variables
- Dashboard Phase 1: added the `/dashboard` route and layout (top bar with search and New Item button, Sidebar/Main placeholders), dark mode on by default
