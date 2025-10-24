"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { User, PlusCircle } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useFirestore, setDocumentNonBlocking, useAuth } from "@/firebase";
import { doc } from "firebase/firestore";
import { useUser as useUserContext } from "@/context/user-context";
import { USER_ROLES } from "@/lib/roles";
import { useEffect } from "react";
import { useUser } from "@/firebase";

const formSchema = z.object({
  name: z.string().min(1, "User name is required"),
  email: z.string().email("Invalid email address"),
  role: z.string().min(1, "Role is required"),
});

type FormData = z.infer<typeof formSchema>;

export function OnboardUserPage() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const auth = useAuth();
  const { user: authUser } = useUser(); // Firebase Auth user
  const { user: contextUser } = useUserContext(); // Context user for role switching

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: contextUser.name,
      email: `${contextUser.name.toLowerCase().replace(" ", ".")}@example.com`,
      role: contextUser.role,
    },
  });

  useEffect(() => {
    // Reset the form when the user from the context changes
    form.reset({
      name: contextUser.name,
      email: `${contextUser.name.toLowerCase().replace(" ", ".")}@example.com`,
      role: contextUser.role,
    });
  }, [contextUser, form]);

  const onSubmit = (data: FormData) => {
    if (!firestore) {
      toast({ variant: "destructive", title: "Error", description: "Database not available." });
      return;
    }
    if (!authUser) {
      toast({ variant: "destructive", title: "Error", description: "You must be signed in to save a profile." });
      return;
    }
    
    // The document ID MUST match the authenticated user's ID (uid) to pass security rules.
    const userDocRef = doc(firestore, 'users', authUser.uid);
    
    setDocumentNonBlocking(userDocRef, data, { merge: true });

    toast({
      title: "User Profile Saved",
      description: `${data.name}'s profile has been saved to your database.`,
    });
  };

  return (
    <Card className="max-w-xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><User /> Add/Update User Profile</CardTitle>
        <CardDescription>
          Add or update the profile for the currently authenticated user. Switch users from the header to update a different profile.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
             <FormField control={form.control} name="name" render={({ field }) => (
              <FormItem>
                <FormLabel>User Name</FormLabel>
                <FormControl><Input placeholder="e.g., John Doe" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="email" render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl><Input type="email" placeholder="e.g., john.doe@example.com" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="role" render={({ field }) => (
              <FormItem>
                <FormLabel>Role</FormLabel>
                 <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl><SelectTrigger><SelectValue placeholder="Select a role" /></SelectTrigger></FormControl>
                  <SelectContent>
                    {Object.entries(USER_ROLES).map(([roleId, roleData]) => (
                      <SelectItem key={roleId} value={roleId}>{roleData.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )} />
            <Button type="submit" className="w-full" disabled={!authUser}>
              <PlusCircle className="mr-2" />
              {authUser ? "Save Profile to Database" : "Sign In to Save"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
