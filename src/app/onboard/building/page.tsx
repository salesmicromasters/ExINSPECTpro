
import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { OnboardBuildingPage } from "@/components/onboard/onboard-building-page";

export default function OnboardBuilding() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="p-4 lg:p-6">
          <OnboardBuildingPage />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
