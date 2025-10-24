
'use client';

import { Suspense } from "react";
import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { OnboardUserPage } from "@/components/onboard/onboard-user-page";
import { useUser } from "@/firebase";
import { Loader2 } from "lucide-react";
import { LoginPage } from "@/components/auth/login-page";

function UserOnboarding() {
  const { user, isUserLoading } = useUser();

  if (isUserLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!user) {
    // Render a minimal login page if the user is not authenticated
    return <div className="flex justify-center items-center pt-20"><LoginPage /></div>;
  }

  return <OnboardUserPage />;
}

export default function OnboardUser() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="p-4 lg:p-6">
           <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><Loader2 className="h-8 w-8 animate-spin" /></div>}>
              <UserOnboarding />
           </Suspense>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
