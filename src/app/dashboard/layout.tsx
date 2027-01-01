import { AppSidebar } from "@/components/dashboard/app-sidebar";
import { TopBar } from "@/components/dashboard/top-bar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <TooltipProvider>
      {/* flex-col so the top bar spans the full width above the sidebar */}
      <SidebarProvider className="flex-col bg-background">
        <TopBar />

        <div className="flex min-w-0 flex-1">
          <AppSidebar />
          <main className="min-w-0 flex-1 p-6">{children}</main>
        </div>
      </SidebarProvider>
    </TooltipProvider>
  );
}
