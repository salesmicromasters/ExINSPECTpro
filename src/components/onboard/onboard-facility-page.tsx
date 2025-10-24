"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Building, PlusCircle } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useFirestore, addDocumentNonBlocking, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";

const formSchema = z.object({
  name: z.string().min(1, "Facility name is required"),
  city: z.string().min(1, "City is required"),
});

type FormData = z.infer<typeof formSchema>;

export function OnboardFacilityPage() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const facilitiesCollection = useMemoFirebase(() => collection(firestore, 'facilities'), [firestore]);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", city: "" },
  });

  const onSubmit = (data: FormData) => {
    addDocumentNonBlocking(facilitiesCollection, data);
    toast({
      title: "Facility Added",
      description: `${data.name} has been successfully added.`,
    });
    form.reset();
  };

  return (
    <Card className="max-w-xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Building /> Add New Facility</CardTitle>
        <CardDescription>Enter the details of the new facility.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField control={form.control} name="city" render={({ field }) => (
              <FormItem>
                <FormLabel>City</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl><SelectTrigger><SelectValue placeholder="Select a city" /></SelectTrigger></FormControl>
                  <SelectContent>
                    <SelectItem value="Mumbai">Mumbai</SelectItem>
                    <SelectItem value="New York">New York</SelectItem>
                    <SelectItem value="London">London</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="name" render={({ field }) => (
              <FormItem>
                <FormLabel>Facility Name</FormLabel>
                <FormControl><Input placeholder="e.g., Main Facility" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <Button type="submit" className="w-full">
              <PlusCircle className="mr-2" />
              Add Facility
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
