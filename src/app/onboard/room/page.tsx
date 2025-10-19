
import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { OnboardRoomPage } from "@/components/onboard/onboard-room-page";

export default function OnboardRoom() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="p-4 lg:p-6">
          <OnboardRoomPage />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
