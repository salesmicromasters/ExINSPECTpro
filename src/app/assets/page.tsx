import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AssetPage } from "@/components/assets/asset-page";

export default function Assets() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="p-4 lg:p-6">
          <AssetPage />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
