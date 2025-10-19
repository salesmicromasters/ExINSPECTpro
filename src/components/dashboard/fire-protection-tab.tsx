import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HydrantChecklist } from "./hydrant-checklist";
import { Flame, Droplets, Wind, Siren, CheckSquare, SprayCan, Fan, HardHat } from "lucide-react";

const modules = [
  { name: "Fire Hydrants", icon: Flame },
  { name: "Pump House", icon: Droplets },
  { name: "Sprinklers", icon: SprayCan },
  { name: "Wet Risers", icon: Wind },
  { name: "Hose Reels", icon: Fan },
  { name: "Valves", icon: Siren },
  { name: "Water Tanks", icon: HardHat },
  { name: "Yard Hydrants", icon: CheckSquare },
];

export function FireProtectionTab() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Module Dashboard</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {modules.map((mod) => (
              <Card
                key={mod.name}
                className="flex cursor-pointer flex-col items-center justify-center p-6 transition-all hover:shadow-lg hover:ring-2 hover:ring-primary"
              >
                <mod.icon className="mb-2 h-8 w-8 text-primary" />
                <p className="text-center text-sm font-medium">{mod.name}</p>
              </Card>
            ))}
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-1">
        <HydrantChecklist />
      </div>
      <div className="lg:col-span-3">
        <Card>
          <CardHeader>
            <CardTitle>Pump House Status</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4 md:grid-cols-4">
             <div className="flex flex-col items-center p-4 rounded-lg bg-card-foreground/5">
                <p className="text-sm text-muted-foreground">Auto Mode</p>
                <p className="text-2xl font-bold text-green-500">✅ Enabled</p>
             </div>
             <div className="flex flex-col items-center p-4 rounded-lg bg-card-foreground/5">
                <p className="text-sm text-muted-foreground">Battery Backup</p>
                <p className="text-2xl font-bold">85%</p>
             </div>
             <div className="flex flex-col items-center p-4 rounded-lg bg-card-foreground/5">
                <p className="text-sm text-muted-foreground">Controller</p>
                <p className="text-2xl font-bold">OK</p>
             </div>
             <div className="flex flex-col items-center p-4 rounded-lg bg-card-foreground/5">
                <p className="text-sm text-muted-foreground">Last Test</p>
                <p className="text-lg font-semibold">12 Oct 2025</p>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
