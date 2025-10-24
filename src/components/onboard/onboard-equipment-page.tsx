"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { HardDrive, PlusCircle } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useFirestore, addDocumentNonBlocking, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";

const formSchema = z.object({
  name: z.string().min(1, "Equipment name is required"),
  room: z.string().min(1, "Room/Zone is required"),
});

type FormData = z.infer<typeof formSchema>;

export function OnboardEquipmentPage() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const equipmentCollection = useMemoFirebase(() => collection(firestore, 'equipment'), [firestore]);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", room: "" },
  });

  const onSubmit = (data: FormData) => {
    addDocumentNonBlocking(equipmentCollection, data);
    toast({
      title: "Equipment Added",
      description: `${data.name} has been successfully added.`,
    });
    form.reset();
  };

  return (
    <Card className="max-w-xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><HardDrive /> Add New Equipment</CardTitle>
        <CardDescription>Enter the details of the new equipment.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField control={form.control} name="room" render={({ field }) => (
              <FormItem>
                <FormLabel>Room / Zone</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl><SelectTrigger><SelectValue placeholder="Select a room/zone" /></SelectTrigger></FormControl>
                  <SelectContent>
                    <SelectItem value="Server Room">Server Room</SelectItem>
                    <SelectItem value="Office Area">Office Area</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="name" render={({ field }) => (
              <FormItem>
                <FormLabel>Equipment Name</FormLabel>
                <FormControl><Input placeholder="e.g., Main Server Rack" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <Button type="submit" className="w-full">
              <PlusCircle className="mr-2" />
              Add Equipment
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
