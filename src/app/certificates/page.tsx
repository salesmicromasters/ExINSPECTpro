"use client";

import { useState } from "react";
import { Award, Printer, Search, Download, Eye, FileText, CheckCircle2, ShieldCheck, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocalStore } from "@/lib/store";
import { CertificateModal } from "@/components/certificates/certificate-modal";
import type { CertificateRecord } from "@/lib/types";

import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";

export default function CertificatesPage() {
  const { certificates, filteredAssets } = useLocalStore();
  const [selectedCert, setSelectedCert] = useState<CertificateRecord | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const displayCerts = certificates.filter(c => 
    c.certificateNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.assetTag.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.assetName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.site.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.complianceStandard.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
                <div className="icon-tile-amber h-10 w-10">
                  <Award className="h-5 w-5" />
                </div>
                PDF Certificates & Compliance Repository
              </h1>
              <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
                Central repository of authorized BIS IS 2190 & PESO compliance certificates with embedded QR verification.
              </p>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-5">
            <Card className="p-5 lg:p-6 bg-card/90 border border-border/80 rounded-2xl shadow-md stat-card-glow">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm text-slate-400 font-bold uppercase tracking-wider">Issued Certificates</span>
                <div className="icon-tile-amber h-10 w-10">
                  <Award className="h-5 w-5" />
                </div>
              </div>
              <p className="text-3xl font-extrabold mt-3 text-yellow-400 font-headline">{certificates.length}</p>
              <span className="text-xs text-slate-400 mt-1 block">All sites combined</span>
            </Card>

            <Card className="p-5 lg:p-6 bg-card/90 border border-border/80 rounded-2xl shadow-md stat-card-glow">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm text-slate-400 font-bold uppercase tracking-wider">BIS IS 2190 Compliance</span>
                <div className="icon-tile-emerald h-10 w-10">
                  <ShieldCheck className="h-5 w-5" />
                </div>
              </div>
              <p className="text-3xl font-extrabold mt-3 text-emerald-400 font-headline">100%</p>
              <span className="text-xs text-emerald-400 mt-1 block">Valid statutory status</span>
            </Card>

            <Card className="p-5 lg:p-6 bg-card/90 border border-border/80 rounded-2xl shadow-md stat-card-glow">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm text-slate-400 font-bold uppercase tracking-wider">Audit Readiness</span>
                <div className="icon-tile-blue h-10 w-10">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
              </div>
              <p className="text-3xl font-extrabold mt-3 text-primary font-headline">Certified</p>
              <span className="text-xs text-slate-400 mt-1 block">Downloadable & printable</span>
            </Card>
          </div>

          {/* Certificates Table */}
          <Card className="overflow-hidden border border-border/80 bg-card/90 rounded-2xl shadow-md">
            <CardHeader className="p-5 border-b border-border/60">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <CardTitle className="text-base font-bold text-white font-headline">Issued Certificate Ledger</CardTitle>
                  <CardDescription className="text-xs sm:text-sm text-slate-400 mt-0.5">Search by certificate number, asset tag, or standard.</CardDescription>
                </div>
                <div className="w-full sm:w-80 relative">
                  <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                  <Input 
                    placeholder="Search certificate #, asset..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-10 text-sm bg-slate-900/60 border-border rounded-xl"
                  />
                </div>
              </div>
            </CardHeader>

            <div className="overflow-x-auto">
              <Table className="min-w-[750px]">
                <TableHeader className="bg-slate-900/80">
                  <TableRow className="border-border/60">
                    <TableHead className="text-xs font-bold uppercase text-slate-400 py-3.5 pl-6">Certificate #</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-slate-400">Extinguisher Asset</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-slate-400">Standard</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-slate-400">Issued By & Approver</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-slate-400">Issue Date</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-slate-400">Validity Expiry</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-slate-400 text-right pr-6">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {displayCerts.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="h-36 text-center text-sm text-slate-400">
                        No certificates found matching your search.
                      </TableCell>
                    </TableRow>
                  ) : (
                    displayCerts.map((cert) => (
                      <TableRow key={cert.id} className="hover:bg-slate-800/40 border-border/60 transition-colors">
                        <TableCell className="py-4 pl-6">
                          <span className="font-mono text-sm font-bold text-yellow-400 bg-yellow-500/10 px-2.5 py-1 rounded-md border border-yellow-500/30">
                            {cert.certificateNumber}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div>
                            <span className="font-mono text-xs text-slate-400 font-bold">[{cert.assetTag}]</span>
                            <p className="text-sm font-semibold text-white">{cert.assetName}</p>
                          </div>
                        </TableCell>
                        <TableCell className="font-mono text-xs sm:text-sm text-slate-300">
                          {cert.complianceStandard}
                        </TableCell>
                        <TableCell className="text-xs sm:text-sm">
                          <p className="font-medium text-white">{cert.issuedBy}</p>
                          <p className="text-xs text-slate-400">Appr: {cert.approvedBy}</p>
                        </TableCell>
                        <TableCell className="font-mono text-xs text-slate-400">
                          {cert.issueDate}
                        </TableCell>
                        <TableCell className="font-mono text-xs font-bold text-emerald-400">
                          {cert.expiryDate}
                        </TableCell>
                        <TableCell className="text-right pr-6">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="h-8 px-3 text-xs font-semibold gap-1.5 rounded-xl bg-white/[0.04] border-white/[0.1] hover:border-primary/50 text-slate-200"
                            onClick={() => setSelectedCert(cert)}
                          >
                            <Eye className="h-3.5 w-3.5" /> View & Print
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </Card>

          {/* Certificate Viewer Modal */}
          <CertificateModal 
            certificate={selectedCert} 
            open={!!selectedCert} 
            onOpenChange={(open) => !open && setSelectedCert(null)} 
          />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
