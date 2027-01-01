import { TopBar } from "@/components/dashboard/top-bar";

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <TopBar />

      <div className="flex flex-1">
        {/* Placeholder until the real sidebar lands in phase 2 */}
        <aside className="w-64 shrink-0 border-r border-border bg-sidebar p-4">
          <h2 className="px-1 text-sm font-semibold tracking-tight text-sidebar-foreground">
            Sidebar
          </h2>
        </aside>

        <main className="min-w-0 flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
