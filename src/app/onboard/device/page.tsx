
import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { OnboardDevicePage } from "@/components/onboard/onboard-device-page";

export default function OnboardDevice() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="p-4 lg:p-6">
          <OnboardDevicePage />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
