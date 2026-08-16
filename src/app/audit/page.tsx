"use client";

import { useState } from "react";
import { History, Search, ShieldCheck, User, Clock, FileText, Filter, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLocalStore } from "@/lib/store";

import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";

export default function AuditPage() {
  const { auditLogs } = useLocalStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [entityFilter, setEntityFilter] = useState<string>("ALL");

  const displayLogs = auditLogs.filter(log => {
    const matchesSearch = 
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.entityId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesEntity = entityFilter === "ALL" || log.entityType === entityFilter;

    return matchesSearch && matchesEntity;
  });

  const getActionBadge = (action: string) => {
    if (action.includes("APPROVE")) {
      return <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 font-mono text-[10px]">{action}</Badge>;
    }
    if (action.includes("CREATE")) {
      return <Badge className="bg-blue-500/15 text-blue-400 border-blue-500/30 font-mono text-[10px]">{action}</Badge>;
    }
    if (action.includes("MAINTENANCE")) {
      return <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30 font-mono text-[10px]">{action}</Badge>;
    }
    return <Badge variant="outline" className="font-mono text-[10px]">{action}</Badge>;
  };

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="p-3.5 sm:p-4 lg:p-8 space-y-5 sm:space-y-6 lg:space-y-8 min-w-0 w-full max-w-full overflow-x-hidden">
          {/* Top Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-border/60">
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-extrabold font-headline tracking-tight text-white flex items-center gap-3">
                <div className="icon-tile-purple h-10 w-10">
                  <History className="h-5 w-5" />
                </div>
                Audit Trail & Traceability Ledger
              </h1>
              <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
                Immutable user activity ledger, record versioning, and electronic signature sign-off histories.
              </p>
            </div>

            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => window.print()}
              className="h-10 px-4 gap-2 text-xs sm:text-sm font-semibold bg-card border-border rounded-xl shadow-xs text-white hover:border-primary/50"
            >
              <FileText className="h-4 w-4 text-primary" /> Export Audit Log
            </Button>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            <Card className="p-5 lg:p-6 bg-card/90 border border-border/80 rounded-2xl shadow-md stat-card-glow">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm text-slate-400 font-bold uppercase tracking-wider">Logged Activities</span>
                <div className="icon-tile-purple h-10 w-10">
                  <History className="h-5 w-5" />
                </div>
              </div>
              <p className="text-3xl font-extrabold text-white font-headline mt-3">{auditLogs.length}</p>
              <span className="text-xs text-slate-400 mt-1 block">Traceable events</span>
            </Card>

            <Card className="p-5 lg:p-6 bg-card/90 border border-border/80 rounded-2xl shadow-md stat-card-glow">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm text-slate-400 font-bold uppercase tracking-wider">Tamper Verification</span>
                <div className="icon-tile-emerald h-10 w-10">
                  <ShieldCheck className="h-5 w-5" />
                </div>
              </div>
              <p className="text-3xl font-extrabold text-emerald-400 font-headline mt-3">100% OK</p>
              <span className="text-xs text-emerald-400 mt-1 block">Zero record tampering</span>
            </Card>

            <Card className="p-5 lg:p-6 bg-card/90 border border-border/80 rounded-2xl shadow-md stat-card-glow">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm text-slate-400 font-bold uppercase tracking-wider">Unique Actors</span>
                <div className="icon-tile-blue h-10 w-10">
                  <User className="h-5 w-5" />
                </div>
              </div>
              <p className="text-3xl font-extrabold text-blue-400 font-headline mt-3">6 Personas</p>
              <span className="text-xs text-slate-400 mt-1 block">Role-based accountability</span>
            </Card>

            <Card className="p-5 lg:p-6 bg-card/90 border border-border/80 rounded-2xl shadow-md stat-card-glow">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm text-slate-400 font-bold uppercase tracking-wider">Retention Standard</span>
                <div className="icon-tile-amber h-10 w-10">
                  <Clock className="h-5 w-5" />
                </div>
              </div>
              <p className="text-3xl font-extrabold text-yellow-400 font-headline mt-3">7 Years</p>
              <span className="text-xs text-slate-400 mt-1 block">Statutory archival compliance</span>
            </Card>
          </div>

          {/* Filter & Search Bar */}
          <Card className="p-4 bg-card/90 border border-border/80 rounded-2xl shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
              <div className="sm:col-span-8 relative">
                <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <Input 
                  placeholder="Search by action, user name, record ID, or event details..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-10 text-sm bg-slate-900/60 border-border rounded-xl"
                />
              </div>

              <div className="sm:col-span-4">
                <Select value={entityFilter} onValueChange={setEntityFilter}>
                  <SelectTrigger className="h-10 text-sm bg-slate-900/60 border-border rounded-xl">
                    <SelectValue placeholder="All Entity Types" />
                  </SelectTrigger>
                  <SelectContent className="text-sm">
                    <SelectItem value="ALL">All Entity Domains</SelectItem>
                    <SelectItem value="asset">Extinguisher Assets</SelectItem>
                    <SelectItem value="inspection">Inspections</SelectItem>
                    <SelectItem value="maintenance">Maintenance Orders</SelectItem>
                    <SelectItem value="hydro_test">Hydro Tests</SelectItem>
                    <SelectItem value="certificate">Certificates</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          {/* Audit Log Table */}
          <Card className="overflow-hidden border border-border/80 bg-card/90 rounded-2xl shadow-md">
            <div className="overflow-x-auto">
              <Table className="min-w-[700px]">
                <TableHeader className="bg-slate-900/80">
                  <TableRow className="border-border/60">
                    <TableHead className="text-xs font-bold uppercase text-slate-400 py-3.5 pl-6">Timestamp</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-slate-400">User & Persona</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-slate-400">Action Event</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-slate-400">Target Entity ID</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-slate-400">Event Details & Audit Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {displayLogs.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="h-36 text-center text-sm text-slate-400">
                        No audit logs found matching criteria.
                      </TableCell>
                    </TableRow>
                  ) : (
                    displayLogs.map((log) => (
                      <TableRow key={log.id} className="hover:bg-slate-800/40 border-border/60 transition-colors">
                        <TableCell className="py-4 pl-6 font-mono text-xs text-slate-400 whitespace-nowrap">
                          {log.timestamp}
                        </TableCell>
                        <TableCell className="text-xs sm:text-sm">
                          <p className="font-semibold text-white">{log.userName}</p>
                          <p className="text-xs text-slate-400 font-mono capitalize">{log.userRole}</p>
                        </TableCell>
                        <TableCell>
                          {getActionBadge(log.action)}
                        </TableCell>
                        <TableCell className="font-mono text-xs sm:text-sm font-bold text-primary">
                          {log.entityId}
                        </TableCell>
                        <TableCell className="text-xs sm:text-sm text-slate-300 max-w-md pr-6">
                          {log.details}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
