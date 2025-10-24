"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Building2, PlusCircle } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useFirestore, addDocumentNonBlocking, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";

const formSchema = z.object({
  name: z.string().min(1, "Building name is required"),
  facility: z.string().min(1, "Facility is required"),
});

type FormData = z.infer<typeof formSchema>;

export function OnboardBuildingPage() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const buildingsCollection = useMemoFirebase(() => collection(firestore, 'buildings'), [firestore]);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", facility: "" },
  });

  const onSubmit = (data: FormData) => {
    addDocumentNonBlocking(buildingsCollection, data);
    toast({
      title: "Building Added",
      description: `${data.name} has been successfully added.`,
    });
    form.reset();
  };

  return (
    <Card className="max-w-xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Building2 /> Add New Building</CardTitle>
        <CardDescription>Enter the details of the new building.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField control={form.control} name="facility" render={({ field }) => (
              <FormItem>
                <FormLabel>Facility</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl><SelectTrigger><SelectValue placeholder="Select a facility" /></SelectTrigger></FormControl>
                  <SelectContent>
                    <SelectItem value="Main Facility">Main Facility</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="name" render={({ field }) => (
              <FormItem>
                <FormLabel>Building Name</FormLabel>
                <FormControl><Input placeholder="e.g., Building A" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <Button type="submit" className="w-full">
              <PlusCircle className="mr-2" />
              Add Building
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
