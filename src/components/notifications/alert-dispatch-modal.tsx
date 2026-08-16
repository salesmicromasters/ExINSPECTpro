"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  BellRing, 
  Mail, 
  Send, 
  ShieldAlert, 
  Clock, 
  CheckCircle2, 
  Flame, 
  ExternalLink,
  MessageSquare
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AlertDispatchModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AlertDispatchModal({ open, onOpenChange }: AlertDispatchModalProps) {
  const { toast } = useToast();
  const [sending, setSending] = useState(false);

  const handleSimulateDispatch = (type: "email" | "teams") => {
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast({
        title: type === "email" ? "Automated Email Alerts Dispatched" : "Microsoft Teams Webhook Card Triggered",
        description: type === "email" 
          ? "5 notification digests sent to Facility & Fire Safety Managers." 
          : "Adaptive card posted to #fire-safety-alerts channel.",
      });
      onOpenChange(false);
    }, 1000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-6 bg-card">
        <DialogHeader className="border-b pb-3">
          <DialogTitle className="flex items-center gap-2 text-lg font-bold">
            <BellRing className="h-5 w-5 text-primary" />
            Automated Alert & Notification Dispatch Simulator
          </DialogTitle>
          <DialogDescription className="text-xs">
            Test and preview multi-channel enterprise alert delivery via SMTP Email and Microsoft Teams Webhook cards.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="teams" className="w-full mt-2">
          <TabsList className="grid grid-cols-2 w-full">
            <TabsTrigger value="teams" className="text-xs flex items-center gap-1.5">
              <MessageSquare className="h-3.5 w-3.5 text-blue-400" /> Microsoft Teams Adaptive Card
            </TabsTrigger>
            <TabsTrigger value="email" className="text-xs flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-amber-400" /> HTML Email Alert Digest
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: Microsoft Teams Card Simulation */}
          <TabsContent value="teams" className="space-y-4 pt-3">
            <div className="rounded-xl border-2 border-indigo-500/40 bg-slate-900 text-white p-5 shadow-lg space-y-3">
              {/* Teams Channel Header */}
              <div className="flex items-center justify-between border-b border-slate-700 pb-2">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded bg-indigo-600 flex items-center justify-center font-bold text-xs text-white">
                    MS
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-100">ExInspectPro Fire Bot</span>
                    <span className="text-[10px] text-slate-400 ml-2">App • Today at 08:30 AM</span>
                  </div>
                </div>
                <Badge variant="outline" className="text-[10px] text-red-400 border-red-500/40 bg-red-500/10">
                  Critical Finding
                </Badge>
              </div>

              {/* Card Body */}
              <div className="space-y-2 text-xs">
                <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <Flame className="h-4 w-4 text-red-500" />
                  🚨 Fire Extinguisher Overdue Alert: Chemical Warehouse Zone B
                </h4>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  The automated daily compliance bot detected 1 critical extinguisher overdue for statutory BIS inspection at Mumbai Manufacturing Plant.
                </p>

                <div className="grid grid-cols-2 gap-2 p-3 rounded-lg bg-slate-950/70 border border-slate-800 text-[11px]">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase">Asset Tag:</span>
                    <p className="font-mono font-bold text-red-400">TAG-MUM-003</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase">Extinguisher Type:</span>
                    <p className="font-semibold text-slate-200">AFFF Foam 9L</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase">Days Overdue:</span>
                    <p className="font-bold text-amber-400 font-mono">+11 Days</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase">Compliance Risk:</span>
                    <p className="font-bold text-red-400">High (Flammable Hazard)</p>
                  </div>
                </div>
              </div>

              {/* Teams Action Buttons */}
              <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                <Button size="sm" className="h-7 text-xs bg-indigo-600 hover:bg-indigo-700 text-white font-semibold">
                  Acknowledge Alert
                </Button>
                <Button size="sm" variant="outline" className="h-7 text-xs border-slate-700 text-slate-200 hover:bg-slate-800">
                  Assign Technician
                </Button>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <Button 
                onClick={() => handleSimulateDispatch("teams")} 
                disabled={sending}
                className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs gap-1.5 font-bold"
              >
                <Send className="h-3.5 w-3.5" />
                {sending ? "Triggering Webhook..." : "Send Test MS Teams Webhook"}
              </Button>
            </div>
          </TabsContent>

          {/* TAB 2: Email Alert Simulation */}
          <TabsContent value="email" className="space-y-4 pt-3">
            <div className="rounded-xl border bg-white text-slate-900 p-5 shadow-lg space-y-3">
              <div className="border-b pb-2 space-y-1 text-xs">
                <p><strong className="text-slate-700">From:</strong> compliance-alerts@exinspect.pro</p>
                <p><strong className="text-slate-700">To:</strong> safety-head@facility.com, col.verma@exinspect.pro</p>
                <p><strong className="text-slate-700">Subject:</strong> [ACTION REQUIRED] Weekly BIS Fire Extinguisher Compliance & Due-Date Digest</p>
              </div>

              <div className="space-y-2 text-xs pt-1 text-slate-800">
                <h4 className="font-bold text-slate-950 text-sm">Ex-INSPECT Pro Statutory Compliance Summary</h4>
                <p className="text-slate-600">
                  Here is your automated weekly digest of upcoming due dates, pending manager approvals, and certificates expiring within the next 30 days.
                </p>

                <div className="border rounded p-2.5 bg-slate-50 space-y-1.5 font-mono text-[11px]">
                  <div className="flex justify-between text-slate-700">
                    <span>• Inspections Due (Next 7 Days):</span>
                    <strong className="text-amber-700">2 Assets</strong>
                  </div>
                  <div className="flex justify-between text-slate-700">
                    <span>• Hydrostatic Tests Due (PESO):</span>
                    <strong className="text-red-700">1 Cylinder (TAG-HYD-005)</strong>
                  </div>
                  <div className="flex justify-between text-slate-700">
                    <span>• Pending Manager Approvals:</span>
                    <strong className="text-blue-700">1 Report (INS-2026-0043)</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <Button 
                onClick={() => handleSimulateDispatch("email")} 
                disabled={sending}
                className="bg-amber-600 hover:bg-amber-700 text-white text-xs gap-1.5 font-bold"
              >
                <Mail className="h-3.5 w-3.5" />
                {sending ? "Sending Email..." : "Send Test Email Digest"}
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
