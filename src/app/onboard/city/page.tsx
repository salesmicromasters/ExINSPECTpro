
import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { OnboardCityPage } from "@/components/onboard/onboard-city-page";

export default function OnboardCity() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="p-4 lg:p-6">
          <OnboardCityPage />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
