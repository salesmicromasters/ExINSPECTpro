
import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { OnboardFloorPage } from "@/components/onboard/onboard-floor-page";

export default function OnboardFloor() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="p-4 lg:p-6">
          <OnboardFloorPage />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
