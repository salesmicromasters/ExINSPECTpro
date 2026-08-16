"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Clock, 
  User, 
  Building2, 
  Calendar, 
  ShieldCheck, 
  FileText, 
  Camera, 
  Mic, 
  Printer, 
  Check, 
  PenTool,
  RotateCcw
} from "lucide-react";
import { useLocalStore } from "@/lib/store";
import { useRole } from "@/context/role-context";
import { useToast } from "@/hooks/use-toast";
import type { FacilityChecklistSubmission, SubmissionStatus } from "@/lib/types";

interface SubmissionDetailModalProps {
  submission: FacilityChecklistSubmission | null;
  isOpen: boolean;
  onClose: () => void;
}

export function SubmissionDetailModal({
  submission,
  isOpen,
  onClose,
}: SubmissionDetailModalProps) {
  const { reviewFacilityChecklist } = useLocalStore();
  const { currentRole, currentUser, can } = useRole();
  const { toast } = useToast();

  const [reviewNotes, setReviewNotes] = useState("");
  const [selectedDecision, setSelectedDecision] = useState<SubmissionStatus | null>(null);
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  if (!submission) return null;

  const isReviewer = currentRole === "admin" || currentRole === "fire-safety-manager" || currentRole === "ehs-manager";
  const isAuditor = currentRole === "auditor";

  const handleReview = (status: SubmissionStatus) => {
    setIsSubmittingReview(true);
    try {
      reviewFacilityChecklist(
        submission.id,
        status,
        reviewNotes || (status === "approved" ? "Verified & Approved without remarks." : "Defect flagged for corrective action."),
        currentUser.name,
        currentRole
      );

      toast({
        title: status === "approved" ? "Submission Approved" : status === "flagged_defect" ? "Defect Flagged" : "Submission Updated",
        description: `Checklist ${submission.submissionNumber} has been updated to ${status.replace("_", " ").toUpperCase()}.`,
      });
      onClose();
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Review Error",
        description: "Failed to update checklist submission status.",
      });
    } finally {
      setIsSubmittingReview(false);
    }
  };

  const getStatusBadge = (status: SubmissionStatus) => {
    switch (status) {
      case "approved":
        return (
          <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 gap-1.5 font-semibold">
            <CheckCircle2 className="h-3.5 w-3.5" /> Approved & Verified
          </Badge>
        );
      case "flagged_defect":
        return (
          <Badge className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30 gap-1.5 font-semibold">
            <AlertTriangle className="h-3.5 w-3.5" /> Defect / Action Required
          </Badge>
        );
      case "rejected":
        return (
          <Badge className="bg-destructive/10 text-destructive border-destructive/30 gap-1.5 font-semibold">
            <XCircle className="h-3.5 w-3.5" /> Rejected
          </Badge>
        );
      case "pending_review":
      default:
        return (
          <Badge className="bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30 gap-1.5 font-semibold">
            <Clock className="h-3.5 w-3.5" /> Awaiting Manager Review
          </Badge>
        );
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-4 sm:p-6 space-y-4 sm:space-y-6">
        <DialogHeader className="space-y-2 border-b pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20">
                {submission.submissionNumber}
              </span>
              <Badge variant="outline" className="text-xs capitalize">
                {submission.frequency} Cycle
              </Badge>
            </div>
            {getStatusBadge(submission.status)}
          </div>
          <DialogTitle className="text-xl font-bold text-foreground">
            {submission.subModuleName}
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1">
              <Building2 className="h-3.5 w-3.5" />
              {submission.siteName} • {submission.building} {submission.locationArea ? `(${submission.locationArea})` : ""}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {submission.submittedAt}
            </span>
          </DialogDescription>
        </DialogHeader>

        {/* Submitter & Compliance Meta */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-muted/40 p-3 rounded-lg border text-xs">
          <div>
            <span className="text-muted-foreground block">Submitted By:</span>
            <span className="font-semibold text-foreground flex items-center gap-1.5 mt-0.5">
              <User className="h-3.5 w-3.5 text-primary" />
              {submission.submittedBy} ({submission.submittedByRole})
            </span>
          </div>
          <div>
            <span className="text-muted-foreground block">Module & Category:</span>
            <span className="font-semibold text-foreground mt-0.5 block">
              {submission.moduleName}
            </span>
          </div>
          <div>
            <span className="text-muted-foreground block">Checklist Score:</span>
            <span className="font-semibold text-foreground mt-0.5 flex items-center gap-1.5">
              <span className={`font-mono font-bold ${submission.summary.failedItems > 0 ? "text-amber-500" : "text-emerald-500"}`}>
                {submission.summary.passedItems} / {submission.summary.totalItems} Passed
              </span>
              {submission.summary.hasDefects && (
                <Badge variant="destructive" className="text-[10px] px-1.5 py-0">Defect</Badge>
              )}
            </span>
          </div>
        </div>

        {/* Defect Alert Notice */}
        {submission.summary.hasDefects && (
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-3 text-xs text-amber-700 dark:text-amber-300 flex items-start gap-2.5">
            <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Attention Required</p>
              <p className="text-muted-foreground mt-0.5">
                {submission.summary.defectSummary || "One or more check points failed during the field inspection."}
              </p>
            </div>
          </div>
        )}

        {/* Individual Checklist Items Inspection */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
            <FileText className="h-4 w-4 text-primary" />
            Inspected Parameters & Evidence
          </h4>

          <div className="space-y-2.5">
            {submission.items.map((item, index) => (
              <div
                key={item.id || index}
                className={`p-3.5 rounded-lg border transition-all ${
                  item.checked 
                    ? "bg-card hover:border-emerald-500/30" 
                    : "bg-destructive/5 border-destructive/30"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    {item.checked ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="text-xs font-medium text-foreground">
                        {item.label}
                      </p>
                      {item.value && (
                        <p className="text-xs text-primary font-mono mt-0.5">
                          Measured Value: <span className="font-semibold">{item.value}</span>
                        </p>
                      )}
                      {item.notes && (
                        <p className="text-xs text-muted-foreground mt-1 bg-muted/50 p-1.5 rounded border border-muted">
                          Notes: {item.notes}
                        </p>
                      )}
                    </div>
                  </div>

                  <Badge variant={item.checked ? "outline" : "destructive"} className="text-[10px] shrink-0">
                    {item.checked ? "PASS" : "FAIL / DEFECT"}
                  </Badge>
                </div>

                {/* Photo & Audio Evidence attachments */}
                {(item.photoUrl || item.audioFeedback) && (
                  <div className="mt-2.5 pt-2 border-t flex flex-wrap items-center gap-3 pl-7 text-xs">
                    {item.photoUrl && (
                      <div className="flex items-center gap-1.5">
                        <Camera className="h-3.5 w-3.5 text-primary" />
                        <a 
                          href={item.photoUrl} 
                          target="_blank" 
                          rel="noreferrer"
                          className="text-primary hover:underline font-medium"
                        >
                          View Uploaded Photo
                        </a>
                      </div>
                    )}
                    {item.audioFeedback && (
                      <div className="flex items-center gap-1.5 bg-muted/60 px-2 py-1 rounded">
                        <Mic className="h-3.5 w-3.5 text-amber-500" />
                        <span>Voice Note: &ldquo;{item.audioFeedback.english}&rdquo;</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Digital Signature Section */}
        <div className="border rounded-lg p-3.5 bg-muted/20 space-y-2">
          <h4 className="text-xs font-semibold text-foreground flex items-center gap-1.5">
            <PenTool className="h-3.5 w-3.5 text-primary" />
            Field Operator Sign-off
          </h4>
          <div className="flex items-center justify-between text-xs">
            <div>
              <p className="font-medium text-foreground">{submission.submittedBy}</p>
              <p className="text-muted-foreground text-[11px]">Logged on {submission.submittedAt}</p>
            </div>
            {submission.signature ? (
              <div className="border bg-background px-3 py-1.5 rounded shadow-sm">
                <span className="text-[10px] font-mono text-emerald-600 block">Digitally Signed & Timestamped</span>
              </div>
            ) : (
              <span className="text-xs text-muted-foreground italic">Signature on file</span>
            )}
          </div>
        </div>

        {/* Previous Reviewer Details if already reviewed */}
        {submission.reviewedBy && (
          <div className="border border-emerald-500/20 bg-emerald-500/5 rounded-lg p-3.5 space-y-1.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-foreground flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                Verified By: {submission.reviewedBy} ({submission.reviewedByRole})
              </span>
              <span className="text-muted-foreground text-[11px]">{submission.reviewedAt}</span>
            </div>
            {submission.reviewNotes && (
              <p className="text-muted-foreground text-xs bg-background/80 p-2 rounded border border-emerald-500/20">
                Supervisor Remarks: &ldquo;{submission.reviewNotes}&rdquo;
              </p>
            )}
          </div>
        )}

        {/* Manager / Admin Review Controls */}
        {isReviewer && (
          <div className="border-t pt-4 space-y-3">
            <Label htmlFor="review-notes" className="text-xs font-semibold text-foreground">
              Manager Verification & Audit Notes:
            </Label>
            <Textarea
              id="review-notes"
              placeholder="Add supervisory comments, corrective action instructions, or sign-off remarks..."
              value={reviewNotes}
              onChange={(e) => setReviewNotes(e.target.value)}
              className="h-20 text-xs"
            />

            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
              <Button
                variant="outline"
                size="sm"
                className="text-destructive hover:bg-destructive/10"
                onClick={() => handleReview("rejected")}
                disabled={isSubmittingReview}
              >
                <XCircle className="mr-1.5 h-3.5 w-3.5" />
                Reject
              </Button>

              <Button
                variant="outline"
                size="sm"
                className="text-amber-600 hover:bg-amber-500/10 border-amber-500/30"
                onClick={() => handleReview("flagged_defect")}
                disabled={isSubmittingReview}
              >
                <AlertTriangle className="mr-1.5 h-3.5 w-3.5 text-amber-500" />
                Flag Defect & Assign Work Order
              </Button>

              <Button
                size="sm"
                className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm"
                onClick={() => handleReview("approved")}
                disabled={isSubmittingReview}
              >
                <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />
                Approve & Sign Off
              </Button>
            </div>
          </div>
        )}

        {/* Auditor & Executive View note */}
        {(isAuditor || currentRole === "executive") && (
          <div className="border-t pt-3 flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              Viewing in Certified Read-Only Audit Mode. Record is tamper-evident.
            </span>
            <Button variant="ghost" size="sm" onClick={() => window.print()} className="gap-1 text-xs">
              <Printer className="h-3.5 w-3.5" /> Print Audit Sheet
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
