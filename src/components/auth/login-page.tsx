
'use client';

import { useAuth, initiateAnonymousSignIn } from "@/firebase";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

export function LoginPage() {
  const auth = useAuth();

  if (!auth) {
     return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
        <p className="ml-2">Connecting to auth service...</p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Welcome to Ex-INSPECT Pro</CardTitle>
          <CardDescription>
            Sign in to continue to your dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full" onClick={() => initiateAnonymousSignIn(auth)}>
            Sign In Anonymously
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
