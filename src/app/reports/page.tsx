
import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { ReportsPage } from "@/components/reports/reports-page";

export default function Reports() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="p-3.5 sm:p-4 lg:p-6 min-w-0 w-full max-w-full overflow-x-hidden">
          <ReportsPage />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
