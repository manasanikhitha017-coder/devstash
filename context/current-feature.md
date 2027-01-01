# Current Feature
<!-- Feature Name -->
## Feature
Mock data
## Status
Completed
## Goals
- Single source of truth for mock data until the database (Prisma/Neon) is wired up
- `src/lib/mock-data.ts` with types + data for the dashboard UI: current user, item types, collections, items
- Shapes mirror the Prisma schema and item types from `context/project-overview.md`
## Notes
- Types are declared in the same file and exported (`MockUser`, `MockItemType`, `MockCollection`, `MockItem`, `MockData`)
- `ItemCollection` join table is represented as `collectionIds: string[]` on each item; tags as `tags: string[]`
- Dates are ISO strings so the data is JSON-serialisable across server/client components
- Current user has `isPro: true` for development (all users can access everything for now)
- File/image `fileUrl` values are `/mock-files/...` placeholders; no files exist there yet
- Mock data seeds the dashboard from the overview layout (React Patterns, Python Snippets, Context Files; useAuth hook snippet, Code review prompt, git reset --hard HEAD~1)
## History
<!-- Keep this updated. Earliest to latest -->
- Project setup and boilerplate cleanup
- Mock data: added `src/lib/mock-data.ts` (user, 7 system item types, 3 collections, 11 items)
