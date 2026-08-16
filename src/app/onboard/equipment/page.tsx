import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { EnterpriseOnboardingHub } from "@/components/onboard/enterprise-onboarding-hub";

export default function OnboardEquipment() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="p-3 sm:p-4 lg:p-6 min-w-0 w-full max-w-full overflow-x-hidden">
          <EnterpriseOnboardingHub />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
