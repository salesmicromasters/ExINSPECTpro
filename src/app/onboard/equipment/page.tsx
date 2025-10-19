
import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { OnboardEquipmentPage } from "@/components/onboard/onboard-equipment-page";

export default function OnboardEquipment() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="p-4 lg:p-6">
          <OnboardEquipmentPage />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
