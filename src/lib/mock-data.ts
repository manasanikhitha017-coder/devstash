// Single source of truth for mock data until the database (Prisma/Neon) is wired up.
// Shapes mirror the models in context/project-overview.md (Prisma schema).
export type ContentType = "TEXT" | "FILE" | "URL";
export type SystemItemTypeName =
  | "snippet"
  | "prompt"
  | "command"
  | "note"
  | "file"
  | "image"
  | "link";
export interface MockUser {
  id: string;
  name: string;
  email: string;
  image: string | null;
  isPro: boolean;
  stripeCustomerId: string | null;
  stripeSubscriptionId: string | null;
  createdAt: string;
  updatedAt: string;
}
export interface MockItemType {
  id: string;
  name: SystemItemTypeName;
  /** Lucide React icon name */
  icon: string;
  /** Hex colour from the type colour palette */
  color: string;
  isSystem: boolean;
  /** null for system types */
  userId: string | null;
}
export interface MockCollection {
  id: string;
  name: string;
  description: string | null;
  isFavorite: boolean;
  /** Item type used when creating a new item in this collection */
  defaultTypeId: string | null;
  userId: string;
  createdAt: string;
  updatedAt: string;
}
export interface MockItem {
  id: string;
  title: string;
  contentType: ContentType;
  /** TEXT types */
  content: string | null;
  /** FILE types (Cloudflare R2 URL once storage exists) */
  fileUrl: string | null;
  fileName: string | null;
  /** Bytes */
  fileSize: number | null;
  /** URL types */
  url: string | null;
  description: string | null;
  isFavorite: boolean;
  isPinned: boolean;
  language: string | null;
  userId: string;
  itemTypeId: string;
  /** Tag names (Tag model) */
  tags: string[];
  /** Join table ItemCollection: which collections this item belongs to */
  collectionIds: string[];
  createdAt: string;
  updatedAt: string;
}
export interface MockData {
  currentUser: MockUser;
  itemTypes: MockItemType[];
  collections: MockCollection[];
  items: MockItem[];
}
// ============================================
// CURRENT USER
// ============================================
export const currentUser: MockUser = {
  id: "user_devstash_1",
  name: "Alex Carter",
  email: "alex@devstash.dev",
  image: null,
  // Pro during development: everyone can access pro features (see project spec)
  isPro: true,
  stripeCustomerId: null,
  stripeSubscriptionId: null,
  createdAt: "2026-12-01T09:00:00.000Z",
  updatedAt: "2026-12-30T18:20:00.000Z",
};
// ============================================
// ITEM TYPES (system types, immutable)
// ============================================
export const itemTypes: MockItemType[] = [
  { id: "type_snippet", name: "snippet", icon: "Code", color: "#3b82f6", isSystem: true, userId: null },
  { id: "type_prompt", name: "prompt", icon: "Sparkles", color: "#8b5cf6", isSystem: true, userId: null },
  { id: "type_command", name: "command", icon: "Terminal", color: "#f97316", isSystem: true, userId: null },
  { id: "type_note", name: "note", icon: "StickyNote", color: "#fde047", isSystem: true, userId: null },
  { id: "type_file", name: "file", icon: "File", color: "#6b7280", isSystem: true, userId: null },
  { id: "type_image", name: "image", icon: "Image", color: "#ec4899", isSystem: true, userId: null },
  { id: "type_link", name: "link", icon: "Link", color: "#10b981", isSystem: true, userId: null },
];
// ============================================
// COLLECTIONS
// ============================================
export const collections: MockCollection[] = [
  {
    id: "col_react_patterns",
    name: "React Patterns",
    description: "Reusable hooks, component recipes and frontend notes.",
    isFavorite: true,
    defaultTypeId: "type_snippet",
    userId: currentUser.id,
    createdAt: "2026-12-05T10:30:00.000Z",
    updatedAt: "2026-12-30T14:05:00.000Z",
  },
  {
    id: "col_python_snippets",
    name: "Python Snippets",
    description: "Python and FastAPI building blocks.",
    isFavorite: false,
    defaultTypeId: "type_snippet",
    userId: currentUser.id,
    createdAt: "2026-12-08T16:45:00.000Z",
    updatedAt: "2026-12-28T11:10:00.000Z",
  },
  {
    id: "col_context_files",
    name: "Context Files",
    description: "Context files, prompts and diagrams for AI-assisted coding.",
    isFavorite: false,
    defaultTypeId: "type_prompt",
    userId: currentUser.id,
    createdAt: "2026-12-12T08:15:00.000Z",
    updatedAt: "2026-12-31T19:40:00.000Z",
  },
];
// ============================================
// ITEMS
// ============================================
export const items: MockItem[] = [
  {
    id: "item_useauth_hook",
    title: "useAuth hook snippet",
    contentType: "TEXT",
    content: [
      "export function useAuth() {",
      "  const { data: session, status } = useSession();",
      "  return { user: session?.user ?? null, isLoading: status === \"loading\" };",
      "}",
    ].join("\n"),
    fileUrl: null,
    fileName: null,
    fileSize: null,
    url: null,
    description: "Thin wrapper around NextAuth useSession with a loading flag.",
    isFavorite: true,
    isPinned: true,
    language: "typescript",
    userId: currentUser.id,
    itemTypeId: "type_snippet",
    tags: ["react", "hooks", "auth"],
    collectionIds: ["col_react_patterns"],
    createdAt: "2026-12-18T09:20:00.000Z",
    updatedAt: "2026-12-30T14:05:00.000Z",
  },
  {
    id: "item_code_review_prompt",
    title: "Code review prompt",
    contentType: "TEXT",
    content: [
      "You are a senior engineer reviewing a pull request.",
      "Review the diff for correctness, security, performance and readability.",
      "Group findings by severity (critical, high, medium, low) and suggest a minimal fix for each.",
    ].join("\n"),
    fileUrl: null,
    fileName: null,
    fileSize: null,
    url: null,
    description: "Structured review prompt that returns findings by severity.",
    isFavorite: true,
    isPinned: false,
    language: null,
    userId: currentUser.id,
    itemTypeId: "type_prompt",
    tags: ["review", "prompt"],
    collectionIds: ["col_context_files"],
    createdAt: "2026-12-20T11:05:00.000Z",
    updatedAt: "2026-12-29T17:30:00.000Z",
  },
  {
    id: "item_git_reset_hard",
    title: "git reset --hard HEAD~1",
    contentType: "TEXT",
    content: "git reset --hard HEAD~1",
    fileUrl: null,
    fileName: null,
    fileSize: null,
    url: null,
    description: "Undo the last commit and discard its changes.",
    isFavorite: false,
    isPinned: false,
    language: "bash",
    userId: currentUser.id,
    itemTypeId: "type_command",
    tags: ["git"],
    collectionIds: [],
    createdAt: "2026-12-21T08:40:00.000Z",
    updatedAt: "2026-12-21T08:40:00.000Z",
  },
  {
    id: "item_fastapi_jwt_dependency",
    title: "FastAPI JWT auth dependency",
    contentType: "TEXT",
    content: [
      "from fastapi import Depends, HTTPException, status",
      "from fastapi.security import OAuth2PasswordBearer",
      "",
      "oauth2_scheme = OAuth2PasswordBearer(tokenUrl=\"token\")",
      "",
      "async def get_current_user(token: str = Depends(oauth2_scheme)) -> User:",
      "    user = decode_token(token)",
      "    if user is None:",
      "        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED)",
      "    return user",
    ].join("\n"),
    fileUrl: null,
    fileName: null,
    fileSize: null,
    url: null,
    description: "Reusable dependency that validates a bearer token.",
    isFavorite: false,
    isPinned: false,
    language: "python",
    userId: currentUser.id,
    itemTypeId: "type_snippet",
    tags: ["python", "fastapi", "auth"],
    collectionIds: ["col_python_snippets"],
    createdAt: "2026-12-22T13:15:00.000Z",
    updatedAt: "2026-12-28T11:10:00.000Z",
  },
  {
    id: "item_python_venv_note",
    title: "Python virtualenv cheatsheet",
    contentType: "TEXT",
    content: [
      "python -m venv .venv",
      "source .venv/bin/activate  # Windows: .venv\\Scripts\\activate",
      "pip freeze > requirements.txt",
    ].join("\n"),
    fileUrl: null,
    fileName: null,
    fileSize: null,
    url: null,
    description: "Create, activate and snapshot a virtual environment.",
    isFavorite: false,
    isPinned: false,
    language: "markdown",
    userId: currentUser.id,
    itemTypeId: "type_note",
    tags: ["python", "venv"],
    collectionIds: ["col_python_snippets"],
    createdAt: "2026-12-23T10:00:00.000Z",
    updatedAt: "2026-12-23T10:00:00.000Z",
  },
  {
    id: "item_docker_system_prune",
    title: "Docker system prune",
    contentType: "TEXT",
    content: "docker system prune -af --volumes",
    fileUrl: null,
    fileName: null,
    fileSize: null,
    url: null,
    description: "Remove all unused containers, images, networks and volumes.",
    isFavorite: false,
    isPinned: false,
    language: "bash",
    userId: currentUser.id,
    itemTypeId: "type_command",
    tags: ["docker"],
    collectionIds: [],
    createdAt: "2026-12-24T09:30:00.000Z",
    updatedAt: "2026-12-24T09:30:00.000Z",
  },
  {
    id: "item_claude_context_file",
    title: "CLAUDE.md context file",
    contentType: "FILE",
    content: null,
    fileUrl: "/mock-files/claude-md-context.md",
    fileName: "CLAUDE.md",
    fileSize: 4096,
    url: null,
    description: "Project context file used to prime AI coding sessions.",
    isFavorite: false,
    isPinned: false,
    language: null,
    userId: currentUser.id,
    itemTypeId: "type_file",
    tags: ["context", "ai"],
    collectionIds: ["col_context_files"],
    createdAt: "2026-12-27T15:20:00.000Z",
    updatedAt: "2026-12-31T19:40:00.000Z",
  },
  {
    id: "item_architecture_diagram",
    title: "DevStash architecture diagram",
    contentType: "FILE",
    content: null,
    fileUrl: "/mock-files/devstash-architecture.png",
    fileName: "devstash-architecture.png",
    fileSize: 184320,
    url: null,
    description: "High-level flow: Next.js app, Neon Postgres, R2 storage, OpenAI.",
    isFavorite: false,
    isPinned: false,
    language: null,
    userId: currentUser.id,
    itemTypeId: "type_image",
    tags: ["architecture", "diagram"],
    collectionIds: ["col_context_files"],
    createdAt: "2026-12-29T12:10:00.000Z",
    updatedAt: "2026-12-29T12:10:00.000Z",
  },
  {
    id: "item_tailwind_v4_docs",
    title: "Tailwind CSS v4 docs",
    contentType: "URL",
    content: null,
    fileUrl: null,
    fileName: null,
    fileSize: null,
    url: "https://tailwindcss.com/docs",
    description: "Theme configuration now lives in CSS via @theme.",
    isFavorite: false,
    isPinned: false,
    language: null,
    userId: currentUser.id,
    itemTypeId: "type_link",
    tags: ["css", "docs"],
    collectionIds: ["col_react_patterns"],
    createdAt: "2026-12-30T10:50:00.000Z",
    updatedAt: "2026-12-30T10:50:00.000Z",
  },
  {
    id: "item_nextjs_route_handlers_note",
    title: "Next.js route handlers cheatsheet",
    contentType: "TEXT",
    content: [
      "// src/app/api/items/route.ts",
      "export async function GET() {",
      "  return Response.json({ items: [] });",
      "}",
      "",
      "export async function POST(request: Request) {",
      "  const body = await request.json();",
      "  return Response.json({ success: true, data: body }, { status: 201 });",
      "}",
    ].join("\n"),
    fileUrl: null,
    fileName: null,
    fileSize: null,
    url: null,
    description: "Minimal GET and POST handlers for the App Router.",
    isFavorite: false,
    isPinned: false,
    language: "typescript",
    userId: currentUser.id,
    itemTypeId: "type_note",
    tags: ["nextjs", "api"],
    collectionIds: ["col_react_patterns"],
    createdAt: "2026-12-31T09:05:00.000Z",
    updatedAt: "2026-12-31T09:05:00.000Z",
  },
  {
    id: "item_prompt_optimizer_system",
    title: "System prompt: prompt optimizer",
    contentType: "TEXT",
    content: [
      "You rewrite developer prompts so they are specific, unambiguous and testable.",
      "Keep the original intent, remove filler, and state the expected output format.",
    ].join("\n"),
    fileUrl: null,
    fileName: null,
    fileSize: null,
    url: null,
    description: "Base system message for the pro prompt optimizer feature.",
    isFavorite: false,
    isPinned: false,
    language: null,
    userId: currentUser.id,
    itemTypeId: "type_prompt",
    tags: ["ai", "prompt"],
    collectionIds: ["col_context_files"],
    createdAt: "2027-01-01T07:30:00.000Z",
    updatedAt: "2027-01-01T07:30:00.000Z",
  },
];

export const mockData: MockData = {
  currentUser,
  itemTypes,
  collections,
  items,
};
