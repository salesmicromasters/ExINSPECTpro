"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Landmark, PlusCircle } from "lucide-react";
import { useFirestore, addDocumentNonBlocking, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";

const formSchema = z.object({
  name: z.string().min(1, "Country name is required"),
});

type FormData = z.infer<typeof formSchema>;

export function OnboardCountryPage() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const countriesCollection = useMemoFirebase(() => collection(firestore, 'countries'), [firestore]);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "" },
  });

  const onSubmit = (data: FormData) => {
    addDocumentNonBlocking(countriesCollection, data);
    toast({
      title: "Country Added",
      description: `${data.name} has been successfully added.`,
    });
    form.reset();
  };

  return (
    <Card className="max-w-xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Landmark /> Add New Country</CardTitle>
        <CardDescription>Enter the name of the new country to add it to the system.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField control={form.control} name="name" render={({ field }) => (
              <FormItem>
                <FormLabel>Country Name</FormLabel>
                <FormControl><Input placeholder="e.g., India" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <Button type="submit" className="w-full">
              <PlusCircle className="mr-2" />
              Add Country
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
