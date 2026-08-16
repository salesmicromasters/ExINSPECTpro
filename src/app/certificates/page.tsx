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
        <main className="p-4 lg:p-6 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-headline tracking-tight text-foreground flex items-center gap-2.5">
            <Award className="h-6 w-6 text-yellow-400" />
            PDF Certificates & Compliance Repository
          </h1>
          <p className="text-xs text-muted-foreground">
            Central repository of authorized BIS IS 2190 & PESO compliance certificates with embedded QR verification.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-medium">Issued Certificates</span>
            <Award className="h-4 w-4 text-yellow-400" />
          </div>
          <p className="text-2xl font-bold mt-1 text-foreground">{certificates.length}</p>
          <span className="text-[10px] text-muted-foreground">All sites combined</span>
        </Card>

        <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-medium">BIS IS 2190 Compliance</span>
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold mt-1 text-emerald-400">100%</p>
          <span className="text-[10px] text-emerald-500/80 font-medium">Valid statutory status</span>
        </Card>

        <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-medium">Audit Readiness</span>
            <CheckCircle2 className="h-4 w-4 text-primary" />
          </div>
          <p className="text-2xl font-bold mt-1 text-primary">Certified</p>
          <span className="text-[10px] text-muted-foreground">Downloadable & printable</span>
        </Card>
      </div>

      {/* Certificates Table */}
      <Card className="overflow-hidden border bg-card/60 shadow-xs">
        <CardHeader className="p-4 border-b">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <CardTitle className="text-sm">Issued Certificate Ledger</CardTitle>
              <CardDescription className="text-xs">Search by certificate number, asset tag, or standard.</CardDescription>
            </div>
            <div className="w-full sm:w-72 relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search certificate #, asset..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-8 text-xs"
              />
            </div>
          </div>
        </CardHeader>

        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="text-xs font-bold">Certificate #</TableHead>
              <TableHead className="text-xs font-bold">Extinguisher Asset</TableHead>
              <TableHead className="text-xs font-bold">Standard</TableHead>
              <TableHead className="text-xs font-bold">Issued By & Approver</TableHead>
              <TableHead className="text-xs font-bold">Issue Date</TableHead>
              <TableHead className="text-xs font-bold">Validity Expiry</TableHead>
              <TableHead className="text-xs font-bold text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayCerts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-32 text-center text-xs text-muted-foreground">
                  No certificates found matching your search.
                </TableCell>
              </TableRow>
            ) : (
              displayCerts.map((cert) => (
                <TableRow key={cert.id} className="hover:bg-muted/30">
                  <TableCell>
                    <span className="font-mono text-xs font-bold text-yellow-400 bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/20">
                      {cert.certificateNumber}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div>
                      <span className="font-mono text-[10px] text-muted-foreground font-bold">[{cert.assetTag}]</span>
                      <p className="text-xs font-semibold">{cert.assetName}</p>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {cert.complianceStandard}
                  </TableCell>
                  <TableCell className="text-xs">
                    <p className="font-medium text-foreground">{cert.issuedBy}</p>
                    <p className="text-[10px] text-muted-foreground">Appr: {cert.approvedBy}</p>
                  </TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {cert.issueDate}
                  </TableCell>
                  <TableCell className="font-mono text-xs font-bold text-emerald-400">
                    {cert.expiryDate}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="h-7 px-2 text-xs gap-1"
                      onClick={() => setSelectedCert(cert)}
                    >
                      <Eye className="h-3.5 w-3.5" /> View / Print PDF
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      {/* Certificate Modal */}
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
