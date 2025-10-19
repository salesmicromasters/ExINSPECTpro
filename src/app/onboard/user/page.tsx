
import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { OnboardUserPage } from "@/components/onboard/onboard-user-page";

export default function OnboardUser() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="p-4 lg:p-6">
          <OnboardUserPage />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
