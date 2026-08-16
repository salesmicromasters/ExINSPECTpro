import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { ModuleSettingsProvider } from "@/context/module-settings-context";
import { UserProvider } from '@/context/user-context';
import { FirebaseClientProvider } from '@/firebase';
import { ProjectIdProvider } from '@/context/project-id-context';

import { RoleProvider } from '@/context/role-context';

export const metadata: Metadata = {
  title: 'Ex-INSPECT Pro - Fire Extinguisher & Asset Safety System',
  description: 'Enterprise fire extinguisher inspection, asset lifecycle, QR management, BIS compliance, and maintenance platform.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <FirebaseClientProvider>
          <ProjectIdProvider>
            <RoleProvider>
              <UserProvider>
                <ModuleSettingsProvider>
                  {children}
                </ModuleSettingsProvider>
              </UserProvider>
            </RoleProvider>
          </ProjectIdProvider>
        </FirebaseClientProvider>
        <Toaster />
      </body>
    </html>
  );
}
