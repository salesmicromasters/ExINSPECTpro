"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Image from "next/image";
import { useCollection, useFirestore, useMemoFirebase, addDocumentNonBlocking } from "@/firebase";
import { collection } from "firebase/firestore";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Asset } from "@/lib/types";
import { PlusCircle, MapPin } from "lucide-react";
import { Skeleton } from "../ui/skeleton";

const formSchema = z.object({
  name: z.string().min(1, "Asset name is required"),
  type: z.string().min(1, "Asset type is required"),
  country: z.string().min(1, "Country is required"),
  city: z.string().min(1, "City is required"),
  facility: z.string().min(1, "Facility is required"),
  building: z.string().min(1, "Building is required"),
  floor: z.string().min(1, "Floor is required"),
  room: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const floorMapImage = PlaceHolderImages.find(img => img.id === "floor-plan-1");

export function AssetPage() {
  const { toast } = useToast();
  const [positioningAsset, setPositioningAsset] = useState<Omit<Asset, 'id'> | null>(null);

  const firestore = useFirestore();
  const assetsCollection = useMemoFirebase(() => collection(firestore, "assets"), [firestore]);
  const { data: assets, isLoading } = useCollection<Asset>(assetsCollection);


  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      type: "hydrant",
      country: "India",
      city: "Mumbai",
      facility: "Main Facility",
      building: "Building A",
      floor: "Floor 1",
      room: "",
    },
  });

  const onSubmit: SubmitHandler<FormData> = (data) => {
    const newAsset: Omit<Asset, 'id'> = {
      name: data.name,
      type: data.type,
      status: "active",
      location: {
        country: data.country,
        city: data.city,
        facility: data.facility,
        building: data.building,
        floor: data.floor,
        room: data.room,
      },
    };
    setPositioningAsset(newAsset);
    form.reset();
  };

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!positioningAsset) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    const assetWithPosition = { ...positioningAsset, mapPosition: { x, y } };
    
    addDocumentNonBlocking(assetsCollection, assetWithPosition);
    setPositioningAsset(null);

    toast({
      title: "Asset Added",
      description: `${assetWithPosition.name} has been added and positioned on the map.`,
    });
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><PlusCircle /> Add New Asset</CardTitle>
            <CardDescription>Fill in the details to add a new asset to your facility.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Asset Name</FormLabel>
                    <FormControl><Input placeholder="e.g., Main Entrance Hydrant" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="type" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Asset Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Select asset type" /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="hydrant">Fire Hydrant</SelectItem>
                        <SelectItem value="sprinkler">Sprinkler</SelectItem>
                        <SelectItem value="hose_reel">Hose Reel</SelectItem>
                        <SelectItem value="extinguisher">Fire Extinguisher</SelectItem>
                        <SelectItem value="dg_set">DG Set</SelectItem>
                        <SelectItem value="pump">Pump</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                
                <h3 className="text-md font-medium pt-4 border-b">Location</h3>
                
                <FormField control={form.control} name="floor" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Floor</FormLabel>
                    <FormControl><Input placeholder="e.g., Ground Floor" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="room" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Room / Zone (Optional)</FormLabel>
                    <FormControl><Input placeholder="e.g., Server Room" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                
                <Button type="submit" className="w-full">
                  <MapPin className="mr-2" />
                  Position on Map
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Floor Map</CardTitle>
            <CardDescription>
              {positioningAsset 
                ? `Click on the map to place the "${positioningAsset.name}" asset.`
                : "View asset locations on the floor plan."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {floorMapImage && (
              <div 
                className="relative w-full aspect-[3/2] rounded-lg border bg-muted cursor-pointer"
                onClick={handleMapClick}
              >
                <Image
                  src={floorMapImage.imageUrl}
                  alt={floorMapImage.description}
                  fill
                  style={{ objectFit: 'cover' }}
                  className="rounded-lg"
                  data-ai-hint={floorMapImage.imageHint}
                />
                {assets?.map(asset => asset.mapPosition && (
                  <div key={asset.id} className="absolute" style={{ left: `${asset.mapPosition.x}%`, top: `${asset.mapPosition.y}%`, transform: 'translate(-50%, -50%)' }}>
                     <div className="relative group">
                        <MapPin className="h-6 w-6 text-primary drop-shadow-lg"/>
                        <div className="absolute bottom-full mb-2 w-max bg-gray-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                            {asset.name} ({asset.type})
                        </div>
                    </div>
                  </div>
                ))}
                 {positioningAsset && (
                  <div className="absolute inset-0 bg-primary/20 flex items-center justify-center rounded-lg pointer-events-none">
                    <p className="text-primary-foreground bg-primary p-2 rounded-md">Click to place asset</p>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      
      <div className="lg:col-span-3">
        <Card>
          <CardHeader>
            <CardTitle>Asset List</CardTitle>
            <CardDescription>A list of all registered assets in your facility.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading && (
                  <>
                    <TableRow><TableCell colSpan={4}><Skeleton className="h-8" /></TableCell></TableRow>
                    <TableRow><TableCell colSpan={4}><Skeleton className="h-8" /></TableCell></TableRow>
                    <TableRow><TableCell colSpan={4}><Skeleton className="h-8" /></TableCell></TableRow>
                  </>
                )}
                {!isLoading && assets && assets.length > 0 ? assets.map((asset) => (
                  <TableRow key={asset.id}>
                    <TableCell className="font-medium">{asset.name}</TableCell>
                    <TableCell>{asset.type}</TableCell>
                    <TableCell>{`${asset.location.floor}, ${asset.location.building}`}</TableCell>
                    <TableCell><Badge>{asset.status}</Badge></TableCell>
                  </TableRow>
                )) : !isLoading && (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center">No assets added yet.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
