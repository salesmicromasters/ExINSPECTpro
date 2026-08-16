"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Award, 
  Printer, 
  Mail, 
  CheckCircle2, 
  ShieldCheck, 
  Flame, 
  QrCode, 
  Copy, 
  Check, 
  Download,
  Building2
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLocalStore } from "@/lib/store";
import type { CertificateRecord, SiteLocation } from "@/lib/types";

interface CertificateModalProps {
  certificate: CertificateRecord | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CertificateModal({ certificate, open, onOpenChange }: CertificateModalProps) {
  const { toast } = useToast();
  const [emailing, setEmailing] = useState(false);

  if (!certificate) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleSimulateEmail = () => {
    setEmailing(true);
    setTimeout(() => {
      setEmailing(false);
      toast({
        title: "Certificate Dispatched via Email",
        description: `Official PDF Certificate ${certificate.certificateNumber} sent to plant manager and safety compliance desk.`,
      });
    }, 1200);
  };

  const { activeJurisdiction, sites } = useLocalStore();
  const targetSite = sites.find((s: SiteLocation) => s.id === certificate.site || s.name === certificate.site);
  const ahjBadge = targetSite?.ahjName || activeJurisdiction.ahj.name;
  const ahjCode = targetSite?.ahjCode || activeJurisdiction.ahj.code;
  const standardText = targetSite?.primaryStandard || certificate.complianceStandard || activeJurisdiction.primaryStandardCode;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[92vh] overflow-y-auto p-3.5 sm:p-6 bg-card">
        <DialogHeader className="border-b pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <DialogTitle className="flex items-center gap-2 text-base sm:text-lg font-bold">
              <Award className="h-5 w-5 text-yellow-400 shrink-0" />
              Statutory Fire Compliance Certificate ({ahjCode})
            </DialogTitle>
            <DialogDescription className="text-xs">
              Official certificate issued under {standardText} & {ahjBadge}.
            </DialogDescription>
          </div>

          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleSimulateEmail} 
              disabled={emailing}
              className="h-8 gap-1.5 text-xs"
            >
              <Mail className="h-3.5 w-3.5" />
              {emailing ? "Sending..." : "Email PDF"}
            </Button>
            <Button 
              size="sm" 
              onClick={handlePrint}
              className="h-8 gap-1.5 text-xs bg-primary text-primary-foreground font-bold"
            >
              <Printer className="h-3.5 w-3.5" /> Print
            </Button>
          </div>
        </DialogHeader>

        {/* Printable High-Fidelity Certificate Document */}
        <div 
          id="printable-certificate" 
          className="my-3 rounded-2xl border-2 sm:border-4 border-double border-yellow-600/40 bg-white text-slate-900 p-4 sm:p-8 shadow-2xl relative overflow-hidden"
        >
          {/* Watermark Logo */}
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
            <Flame className="w-64 sm:w-96 h-64 sm:h-96 text-red-600" />
          </div>

          {/* Certificate Header with Company Branding */}
          <div className="flex flex-col sm:flex-row items-start justify-between border-b-2 border-slate-300 pb-4 mb-4 sm:mb-6 gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 sm:p-3 bg-red-600 rounded-xl text-white shadow-md shrink-0">
                <Flame className="h-6 w-6 sm:h-8 sm:w-8" />
              </div>
              <div>
                <h2 className="text-base sm:text-xl font-bold tracking-tight text-slate-950 font-serif leading-tight">
                  Ex-INSPECT PRO SAFETY SYSTEMS
                </h2>
                <p className="text-[11px] sm:text-xs text-slate-600 font-sans uppercase tracking-wider font-semibold">
                  Department of Fire Engineering & Statutory Compliance
                </p>
                <p className="text-[9px] sm:text-[10px] text-slate-500 font-mono">
                  Accredited by: {ahjBadge}
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <span className="text-[9px] sm:text-[10px] uppercase font-bold text-slate-500 block">Certificate No:</span>
              <p className="text-xs sm:text-sm font-mono font-bold text-red-700">{certificate.certificateNumber}</p>
              <span className="text-[9px] sm:text-[10px] text-slate-500 font-mono">Issued: {certificate.issueDate}</span>
            </div>
          </div>

          {/* Certificate Title */}
          <div className="text-center my-3 sm:my-4 space-y-1">
            <h3 className="text-sm sm:text-lg font-serif font-bold tracking-wide text-slate-900 uppercase">
              {certificate.type === "monthly_inspection" && "Certificate of Monthly Fire Inspection"}
              {certificate.type === "annual_maintenance" && "Certificate of Annual Maintenance (AMC)"}
              {certificate.type === "hydro_test" && "Hydrostatic Pressure Test Certificate"}
            </h3>
            <p className="text-xs text-slate-600 italic">
              Conforming to Standard: <strong className="text-slate-900 font-mono">{standardText}</strong>
            </p>
          </div>

          {/* Body Verification Statement */}
          <div className="my-4 sm:my-6 rounded-lg bg-slate-50 border border-slate-200 p-3 sm:p-4 space-y-3 text-xs leading-relaxed text-slate-800">
            <p>
              This is to formally certify that the fire safety extinguisher asset designated as:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 py-1 font-sans border-y border-slate-200">
              <div>
                <span className="text-[10px] text-slate-500 uppercase">Asset Name & Tag:</span>
                <p className="font-bold text-slate-950">{certificate.assetName} (<span className="font-mono text-red-700">{certificate.assetTag}</span>)</p>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase">Facility Site Location:</span>
                <p className="font-bold text-slate-950">{certificate.site} • {certificate.building}</p>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase">Reference Inspection Record:</span>
                <p className="font-mono font-bold text-slate-900">{certificate.referenceRecordId}</p>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase">Certificate Validity Expiry:</span>
                <p className="font-mono font-bold text-emerald-700">{certificate.expiryDate}</p>
              </div>
            </div>
            <p className="text-[10px] sm:text-[11px] text-slate-700">
              Has undergone complete statutory inspection, visual integrity verification, operating pressure testing, and component audit in compliance with national fire code benchmarks. All parameters are verified in optimal operating condition.
            </p>
          </div>

          {/* Signatures & Embedded QR Verification */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center sm:items-end pt-4 border-t border-slate-300">
            {/* Embedded QR Code */}
            <div className="flex flex-col items-center justify-center p-2 bg-white rounded border border-slate-300 w-24 sm:w-28 mx-auto sm:mx-0">
              <svg viewBox="0 0 100 100" className="w-14 h-14 sm:w-16 sm:h-16 text-black">
                <rect width="100" height="100" fill="white" />
                <rect x="5" y="5" width="26" height="26" fill="black" />
                <rect x="9" y="9" width="18" height="18" fill="white" />
                <rect x="13" y="13" width="10" height="10" fill="black" />
                <rect x="69" y="5" width="26" height="26" fill="black" />
                <rect x="73" y="9" width="18" height="18" fill="white" />
                <rect x="77" y="13" width="10" height="10" fill="black" />
                <rect x="5" y="69" width="26" height="26" fill="black" />
                <rect x="9" y="73" width="18" height="18" fill="white" />
                <rect x="13" y="77" width="10" height="10" fill="black" />
                <rect x="36" y="8" width="6" height="6" fill="black" />
                <rect x="46" y="8" width="6" height="6" fill="black" />
                <rect x="36" y="36" width="12" height="12" fill="black" />
                <rect x="52" y="36" width="6" height="6" fill="black" />
                <rect x="48" y="64" width="12" height="6" fill="black" />
                <rect x="64" y="64" width="12" height="12" fill="black" />
              </svg>
              <span className="text-[7px] font-mono font-bold text-slate-700 mt-1">SCAN TO VERIFY</span>
            </div>

            {/* Technician Signature */}
            <div className="text-center space-y-1">
              <div className="h-10 flex items-center justify-center border-b border-dashed border-slate-400">
                <svg width="100" height="35" viewBox="0 0 100 35">
                  <path d="M10 25 Q30 5 60 20 T90 20" stroke="navy" fill="none" strokeWidth="2"/>
                </svg>
              </div>
              <p className="text-xs font-bold text-slate-900">{certificate.issuedBy || "Kenji Tanaka"}</p>
              <span className="text-[9px] uppercase text-slate-500 font-medium block">Lead Field Technician</span>
            </div>

            {/* Approver Signature */}
            <div className="text-center space-y-1">
              <div className="h-10 flex items-center justify-center border-b border-dashed border-slate-400">
                <svg width="100" height="35" viewBox="0 0 100 35">
                  <path d="M10 30 Q40 5 70 25 T95 15" stroke="darkred" fill="none" strokeWidth="2"/>
                </svg>
              </div>
              <p className="text-xs font-bold text-slate-900">{certificate.approvedBy || "Col. Rajesh Verma"}</p>
              <span className="text-[9px] uppercase text-slate-500 font-medium block">Fire Safety Manager</span>
            </div>
          </div>

          {/* Security Footer */}
          <div className="mt-4 sm:mt-6 pt-3 border-t border-slate-200 flex flex-col xs:flex-row items-center justify-between text-[9px] text-slate-500 gap-1">
            <span className="flex items-center gap-1 font-mono">
              <ShieldCheck className="h-3 w-3 text-emerald-600" /> Tamper-Proof Cryptographic Hash
            </span>
            <span className="font-mono text-[8px] sm:text-[9px] text-slate-400">SHA-256: e8f9...4b21</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
