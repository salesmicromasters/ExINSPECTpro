"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Monitor, PlusCircle } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useFirestore, addDocumentNonBlocking, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";

const formSchema = z.object({
  name: z.string().min(1, "Device name is required"),
  equipment: z.string().min(1, "Equipment is required"),
});

type FormData = z.infer<typeof formSchema>;

export function OnboardDevicePage() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const devicesCollection = useMemoFirebase(() => collection(firestore, 'devices'), [firestore]);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", equipment: "" },
  });

  const onSubmit = (data: FormData) => {
    addDocumentNonBlocking(devicesCollection, data);
    toast({
      title: "Device Added",
      description: `${data.name} has been successfully added.`,
    });
    form.reset();
  };

  return (
    <Card className="max-w-xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Monitor /> Add New Device</CardTitle>
        <CardDescription>Enter the details of the new device.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField control={form.control} name="equipment" render={({ field }) => (
              <FormItem>
                <FormLabel>Equipment</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl><SelectTrigger><SelectValue placeholder="Select equipment" /></SelectTrigger></FormControl>
                  <SelectContent>
                    <SelectItem value="Main Server Rack">Main Server Rack</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="name" render={({ field }) => (
              <FormItem>
                <FormLabel>Device Name</FormLabel>
                <FormControl><Input placeholder="e.g., Sensor-001" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <Button type="submit" className="w-full">
              <PlusCircle className="mr-2" />
              Add Device
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
