import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { ModuleSettingsPage } from "@/components/settings/module-settings-page";

export default function Settings() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="p-3.5 sm:p-4 lg:p-6 min-w-0 w-full max-w-full overflow-x-hidden">
          <ModuleSettingsPage />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
