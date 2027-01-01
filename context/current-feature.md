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
- Not done yet: `/dashboard` route, dashboard layout, top bar, sidebar/main placeholders, `dark` class on `<html>` (so dark mode is not the default yet)

## Project status so far

- Next.js 16.5.3 + React 19.3.1 + Tailwind CSS v4.3.3 (Turbopack loader), base template cleaned out
- `src/app/page.tsx` is a bare `<h1>DevStash</h1>`
- `src/lib/mock-data.ts` is the single source of truth for mock data (user, 7 system item types, 3 collections, 11 items) - committed on `feature/mock-data` (`ea1e500`), not merged to `main`
- ShadCN UI initialized on this branch (see notes)
- No database, auth, API routes or tests yet

## History

<!-- Keep this updated. Earliest to latest -->

- Project setup and boilerplate cleanup
- Mock data: added `src/lib/mock-data.ts` (user, 7 system item types, 3 collections, 11 items)
- Dashboard Phase 1: started on `feature/dashboard-phase-1`; ShadCN UI initialized with the button component and theme variables
