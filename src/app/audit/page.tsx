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
        <main className="p-4 lg:p-6 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-headline tracking-tight text-foreground flex items-center gap-2.5">
            <History className="h-6 w-6 text-purple-400" />
            Audit Trail & Traceability Ledger
          </h1>
          <p className="text-xs text-muted-foreground">
            Immutable user activity ledger, record versioning, and electronic signature sign-off histories.
          </p>
        </div>

        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => window.print()}
          className="h-9 gap-1.5 text-xs"
        >
          <FileText className="h-4 w-4 text-primary" /> Export Audit Log
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
          <span className="text-xs text-muted-foreground font-medium">Logged Activities</span>
          <p className="text-2xl font-bold text-foreground mt-1">{auditLogs.length}</p>
          <span className="text-[10px] text-muted-foreground">Traceable events</span>
        </Card>

        <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
          <span className="text-xs text-muted-foreground font-medium">Tamper Verification</span>
          <p className="text-2xl font-bold text-emerald-400 mt-1 font-mono">100% OK</p>
          <span className="text-[10px] text-emerald-500/80 font-medium">Zero record tampering</span>
        </Card>

        <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
          <span className="text-xs text-muted-foreground font-medium">Unique Actors</span>
          <p className="text-2xl font-bold text-blue-400 mt-1 font-mono">6 Personas</p>
          <span className="text-[10px] text-muted-foreground">Role-based accountability</span>
        </Card>

        <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
          <span className="text-xs text-muted-foreground font-medium">Retention Standard</span>
          <p className="text-2xl font-bold text-yellow-400 mt-1 font-mono">7 Years</p>
          <span className="text-[10px] text-muted-foreground">Statutory archival compliance</span>
        </Card>
      </div>

      {/* Filter & Search Bar */}
      <Card className="p-3 bg-card/40">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
          <div className="sm:col-span-8 relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search by action, user name, record ID, or event details..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-xs"
            />
          </div>

          <div className="sm:col-span-4">
            <Select value={entityFilter} onValueChange={setEntityFilter}>
              <SelectTrigger className="h-9 text-xs">
                <SelectValue placeholder="All Entity Types" />
              </SelectTrigger>
              <SelectContent>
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
      <Card className="overflow-hidden border bg-card/60 shadow-xs">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="text-xs font-bold">Timestamp</TableHead>
              <TableHead className="text-xs font-bold">User & Persona</TableHead>
              <TableHead className="text-xs font-bold">Action Event</TableHead>
              <TableHead className="text-xs font-bold">Target Entity ID</TableHead>
              <TableHead className="text-xs font-bold">Event Details & Audit Notes</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayLogs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-32 text-center text-xs text-muted-foreground">
                  No audit logs found matching criteria.
                </TableCell>
              </TableRow>
            ) : (
              displayLogs.map((log) => (
                <TableRow key={log.id} className="hover:bg-muted/30">
                  <TableCell className="font-mono text-xs text-muted-foreground whitespace-nowrap">
                    {log.timestamp}
                  </TableCell>
                  <TableCell>
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-foreground">{log.userName}</p>
                      <span className="text-[10px] text-muted-foreground font-mono">{log.userRole}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {getActionBadge(log.action)}
                  </TableCell>
                  <TableCell>
                    <span className="font-mono text-xs font-bold text-primary px-2 py-0.5 rounded bg-primary/10 border border-primary/20">
                      {log.entityId}
                    </span>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground max-w-md">
                    {log.details}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
