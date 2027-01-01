# DevStash

A developer knowledge hub for snippets, commands, prompts, notes, files, images, links and custom types.

## Context Files

Read the following to get the full context of the project:

- @context/project-overview.md
- @context/coding-standards.md
- @context/ai-interaction.md
- @context/current-feature.md

## Commands

- **Dev server**: `npm run dev` (runs on http://localhost:3000)
- **Build**: `npm run build`
- **Production server**: `npm run start`
- **Lint**: `npm run lint`

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Working notes (repo memory)

- Active feature and its plan live in `context/current-feature.md`; read it first, update Status/Notes as work lands, and append to History when done.

- Workflow (`context/ai-interaction.md`): document the feature first, one branch per feature (`feature/<name>`), conventional commits, no AI trailers, build must pass before committing.

- Mock data: `src/lib/mock-data.ts` is the single source of truth until Prisma/Neon exist. It exports `currentUser`, `itemTypes`, `collections`, `items`, `mockData` and the types `MockUser`, `MockItemType`, `MockCollection`, `MockItem`, `MockData`, `SystemItemTypeName`, `ContentType`. Components import it directly (server or client).

- Item type names are singular (`snippet`, `prompt`, `command`, `note`, `file`, `image`, `link`); routes are plural: `/items/<name>s` (see the route table in `context/project-overview.md`).

- ShadCN: style `radix-nova`, `components.json` aliases `@/components`, `@/lib/utils` (`cn` re-exported from the `cn` package), `@/hooks`. Add components only when needed with `npx --yes shadcn@latest add <name> -y`; theme tokens live in `src/app/globals.css` (Tailwind v4, no JS config file).

- Sidebar responsive rule (user decision, overrides the tablet row in `context/project-overview.md`): inline collapsible sidebar from 768px (`md`) up, left Sheet drawer only below 768px (phones). That is shadcn's stock breakpoint: `md:`/`md:flex` in `src/components/ui/sidebar.tsx` and `MOBILE_BREAKPOINT = 768` in `src/hooks/use-mobile.ts`; keep the two in sync. `use-mobile.ts` uses `useSyncExternalStore` (stock setState-in-effect fails the lint rule). The sidebar starts expanded on every load; the `sidebar_state` cookie is written on toggle but never read, so a collapsed sidebar does not persist.

- Dark mode is the only mode for now: `dark` class on `<html>` in `src/app/layout.tsx` plus `viewport.colorScheme = "dark"`.

- Dashboard shell: `src/app/dashboard/layout.tsx` (sidebar + `TopBar` + `<main>`), `src/components/dashboard/top-bar.tsx`, `src/components/dashboard/app-sidebar.tsx`. Root `/` is a separate bare page (`<h1>DevStash</h1>`).

- Dashboard main area (`src/app/dashboard/page.tsx`, a server component): stats cards (`dashboard-stats.tsx`), recent collections (`collection-card.tsx`), pinned items and recent item rows (`item-row.tsx`), all in `src/components/dashboard/`; data comes straight from `src/lib/mock-data.ts`. Dates are absolute UTC dates via `src/lib/format.ts` (`formatDate`, `formatCount`) because the page is prerendered; do not use relative times. Item rows are not links yet (no item detail route); collection cards link to `/collections/<id>`. Item/collection titles wrap (2 lines for items) rather than truncate so phone widths stay readable next to the date; all text sits at 12px or larger and stays above 4.5:1 contrast (`text-muted-foreground` is the lowest, ~6.9:1).

- Verification loop with no test suite yet: `npx tsc --noEmit`, `npm run lint`, `npm run build`, then `next start -p 3131` and measure the real page in headless Chrome over CDP (`C:\Program Files\Google\Chrome\Application\chrome.exe --headless=new --remote-debugging-port=9333 --user-data-dir=<temp>`), using a throwaway script outside the repo; stop the server/Chrome and delete temp files afterwards.

- `AGENTS.md` blocks between `BEGIN:nextjs-agent-*` / `END:nextjs-agent-*` are generated by the Next.js CLI (`experimental.agentFeedback` in `next.config.ts`); keep them, they get re-added if removed.
