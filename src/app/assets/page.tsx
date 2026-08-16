import { Suspense } from "react";
import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AssetPage } from "@/components/assets/asset-page";
import { Loader2 } from "lucide-react";

export default function Assets() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="p-3 sm:p-4 lg:p-6 min-w-0 w-full max-w-full overflow-x-hidden">
          <Suspense fallback={<div className="flex items-center justify-center min-h-[50vh]"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}>
            <AssetPage />
          </Suspense>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
