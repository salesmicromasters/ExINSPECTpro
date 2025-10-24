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
import { useFirestore, setDocumentNonBlocking } from "@/firebase";
import { doc } from "firebase/firestore";
import { useUser } from "@/context/user-context";
import { USER_ROLES } from "@/lib/roles";
import { useEffect } from "react";

const formSchema = z.object({
  name: z.string().min(1, "User name is required"),
  email: z.string().email("Invalid email address"),
  role: z.string().min(1, "Role is required"),
});

type FormData = z.infer<typeof formSchema>;

export function OnboardUserPage() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const { user } = useUser(); // This is the context user, not Firebase Auth user

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: user.name,
      email: `${user.name.toLowerCase().replace(" ", ".")}@example.com`, // Simulate an email
      role: user.role,
    },
  });

  useEffect(() => {
    // Reset the form when the user from the context changes
    form.reset({
      name: user.name,
      email: `${user.name.toLowerCase().replace(" ", ".")}@example.com`,
      role: user.role,
    });
  }, [user, form]);

  const onSubmit = (data: FormData) => {
    if (!firestore) {
      toast({ variant: "destructive", title: "Error", description: "Database not available." });
      return;
    }
    // We use the static user ID from the roles file as the document ID
    const userDocRef = doc(firestore, 'users', user.id);
    
    // We'll save the user profile data under their specific user ID.
    // Note: This does not create a Firebase Auth user, it just saves profile data.
    setDocumentNonBlocking(userDocRef, data, { merge: true });

    toast({
      title: "User Profile Saved",
      description: `${data.name}'s profile has been saved to the database.`,
    });
  };

  return (
    <Card className="max-w-xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><User /> Add/Update User Profile</CardTitle>
        <CardDescription>
          Add or update user profiles in the database. The form is pre-filled with the currently selected user.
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
            <Button type="submit" className="w-full">
              <PlusCircle className="mr-2" />
              Add/Update User in Database
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
