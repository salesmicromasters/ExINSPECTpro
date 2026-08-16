"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { 
  Building2, 
  PlusCircle, 
  QrCode, 
  Search, 
  Filter, 
  Download, 
  Flame, 
  MapPin, 
  CheckCircle2, 
  AlertTriangle, 
  Eye, 
  Printer,
  FileSpreadsheet,
  SlidersHorizontal,
  RefreshCw
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocalStore } from "@/lib/store";
import { useRole } from "@/context/role-context";
import { AssetDetailDrawer } from "@/components/assets/asset-detail-drawer";
import { AddAssetModal } from "@/components/assets/add-asset-modal";
import { QRGeneratorModal } from "@/components/qr/qr-generator-modal";
import { BulkQRModal } from "@/components/qr/bulk-qr-modal";
import { DragScrollContainer } from "@/components/ui/drag-scroll-container";
import type { Asset } from "@/lib/types";
import { useRouter } from "next/navigation";

export function AssetPage() {
  const { filteredAssets, selectedSite } = useLocalStore();
  const { can, currentRole } = useRole();
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedParam = searchParams.get("selected");

  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");

  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(() => {
    if (selectedParam) {
      return filteredAssets.find(a => a.uniqueAssetId === selectedParam || a.id === selectedParam) || null;
    }
    return null;
  });
  const [detailOpen, setDetailOpen] = useState(!!selectedParam);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [qrModalAsset, setQrModalAsset] = useState<Asset | null>(null);
  const [bulkQrOpen, setBulkQrOpen] = useState(false);

  // Filtered Assets
  const displayAssets = useMemo(() => {
    return filteredAssets.filter((asset) => {
      const matchesSearch = 
        asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.uniqueAssetId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.assetTag.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.serialNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.location.building.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.location.zone.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesType = typeFilter === "ALL" || asset.type === typeFilter;
      const matchesStatus = statusFilter === "ALL" || asset.status === statusFilter;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [filteredAssets, searchQuery, typeFilter, statusFilter]);

  // Statistics
  const stats = useMemo(() => {
    return {
      total: filteredAssets.length,
      active: filteredAssets.filter(a => a.status === "active").length,
      needsInspection: filteredAssets.filter(a => a.status === "needs_inspection").length,
      underMaintenance: filteredAssets.filter(a => a.status === "under_maintenance").length,
    };
  }, [filteredAssets]);

  const handleOpenDetail = (asset: Asset) => {
    setSelectedAsset(asset);
    setDetailOpen(true);
  };

  const handleStartInspection = (asset: Asset) => {
    router.push(`/inspections?newFor=${asset.id}`);
  };

  const getStatusBadge = (status: Asset["status"]) => {
    switch (status) {
      case "active":
        return <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-[11px]">Active</Badge>;
      case "needs_inspection":
        return <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30 text-[11px] animate-pulse">Insp Due</Badge>;
      case "under_maintenance":
        return <Badge className="bg-blue-500/15 text-blue-400 border-blue-500/30 text-[11px]">Maintenance</Badge>;
      case "condemned":
        return <Badge className="bg-red-500/15 text-red-400 border-red-500/30 text-[11px]">Condemned</Badge>;
      default:
        return <Badge variant="secondary" className="text-[11px]">{status}</Badge>;
    }
  };

  const getTypeBadge = (type: string) => {
    const map: Record<string, { label: string; color: string }> = {
      abc_powder: { label: "ABC Powder", color: "bg-blue-500/10 text-blue-400 border-blue-500/20" },
      co2: { label: "CO2", color: "bg-purple-500/10 text-purple-400 border-purple-500/20" },
      water: { label: "Water", color: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20" },
      foam: { label: "Foam", color: "bg-amber-500/10 text-amber-400 border-amber-500/20" },
      clean_agent: { label: "Clean Agent", color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" },
      wet_chemical: { label: "Wet Chemical", color: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20" },
    };
    const t = map[type] || { label: type, color: "bg-muted text-muted-foreground border-border" };
    return <Badge variant="outline" className={`text-[10px] uppercase font-mono ${t.color}`}>{t.label}</Badge>;
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Top Header & Action Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-border/60">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold font-headline tracking-tight text-white flex items-center gap-3">
            <div className="icon-tile-orange h-10 w-10">
              <Building2 className="h-5 w-5" />
            </div>
            Fire Extinguisher Asset Register
          </h1>
          <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
            Complete BIS IS 2190 master registry with unique QR tagging, technical specifications, and lifecycle traceability.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setBulkQrOpen(true)}
            className="h-10 px-3.5 gap-2 text-xs sm:text-sm font-semibold bg-card border-border rounded-xl shadow-xs"
          >
            <Printer className="h-4 w-4 text-primary" /> Bulk QR Labels
          </Button>

          {can("edit:assets") && (
            <Button 
              size="sm" 
              onClick={() => setAddModalOpen(true)}
              className="h-10 px-4 gap-2 text-xs sm:text-sm bg-primary text-white font-bold rounded-xl shadow-md hover:bg-primary/90"
            >
              <PlusCircle className="h-4 w-4" /> Register New Asset
            </Button>
          )}
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="stat-card-glow p-6 rounded-3xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Extinguishers</span>
            <div className="icon-tile-orange h-10 w-10">
              <Flame className="h-5 w-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold mt-3 text-white font-headline tabular-nums">{stats.total}</p>
          <span className="text-xs text-slate-400 mt-1 block">Across all multi-site buildings</span>
        </div>

        <div className="stat-card-glow p-6 rounded-3xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active & Compliant</span>
            <div className="icon-tile-emerald h-10 w-10">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold mt-3 text-emerald-400 font-headline tabular-nums">{stats.active}</p>
          <span className="text-xs text-emerald-400 mt-1 block font-medium">Ready for emergencies</span>
        </div>

        <div className="stat-card-glow p-6 rounded-3xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Monthly Inspection Due</span>
            <div className="icon-tile-amber h-10 w-10">
              <AlertTriangle className="h-5 w-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold mt-3 text-amber-400 font-headline tabular-nums">{stats.needsInspection}</p>
          <span className="text-xs text-amber-300/80 mt-1 block">Needs field technician check</span>
        </div>

        <div className="stat-card-glow p-6 rounded-3xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Under Maintenance</span>
            <div className="icon-tile-blue h-10 w-10">
              <Building2 className="h-5 w-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold mt-3 text-blue-400 font-headline tabular-nums">{stats.underMaintenance}</p>
          <span className="text-xs text-blue-300/80 mt-1 block">Service order in progress</span>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="apple-card p-4 sm:p-5 rounded-2xl sm:rounded-3xl">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
          <div className="sm:col-span-5 relative">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <Input 
              placeholder="Search Tag, Serial #, Building, Zone..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-10 text-xs sm:text-sm bg-white/[0.03] border-white/[0.08] rounded-xl hover:border-white/20"
            />
          </div>

          <div className="sm:col-span-3">
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="h-10 text-xs sm:text-sm bg-white/[0.03] border-white/[0.08] rounded-xl hover:border-white/20">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent className="text-xs sm:text-sm bg-[#0B0E17] border-white/[0.1]">
                <SelectItem value="ALL">All Extinguisher Types</SelectItem>
                <SelectItem value="abc_powder">ABC Dry Chemical</SelectItem>
                <SelectItem value="co2">CO2 Carbon Dioxide</SelectItem>
                <SelectItem value="foam">AFFF Foam</SelectItem>
                <SelectItem value="wet_chemical">Wet Chemical (Class K)</SelectItem>
                <SelectItem value="clean_agent">Clean Agent FE-36</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="sm:col-span-3">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="h-10 text-xs sm:text-sm bg-white/[0.03] border-white/[0.08] rounded-xl hover:border-white/20">
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent className="text-xs sm:text-sm bg-[#0B0E17] border-white/[0.1]">
                <SelectItem value="ALL">All Statuses</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="needs_inspection">Inspection Due</SelectItem>
                <SelectItem value="under_maintenance">Under Maintenance</SelectItem>
                <SelectItem value="condemned">Condemned</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="sm:col-span-1 flex justify-end">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => {
                setSearchQuery("");
                setTypeFilter("ALL");
                setStatusFilter("ALL");
              }}
              className="h-10 w-full sm:w-10 rounded-xl bg-white/[0.03] border-white/[0.08] text-slate-400 hover:text-white"
              title="Reset Filters"
            >
              <RefreshCw className="h-4 w-4" />
              <span className="sm:hidden ml-2 text-xs font-semibold">Reset</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Card List (Visible on mobile screens) */}
      <div className="block md:hidden space-y-3">
        {displayAssets.length === 0 ? (
          <div className="apple-card p-6 text-center text-sm text-slate-400 rounded-2xl">
            No fire extinguishers found matching your filters.
          </div>
        ) : (
          displayAssets.map((asset) => (
            <div key={asset.id} className="apple-card p-4 rounded-2xl space-y-3 border border-white/[0.08]">
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-primary px-2.5 py-0.5 rounded-md bg-primary/10 border border-primary/30">
                      {asset.assetTag}
                    </span>
                    {getStatusBadge(asset.status)}
                  </div>
                  <h3 
                    className="text-sm font-bold text-white hover:text-primary cursor-pointer transition-colors"
                    onClick={() => handleOpenDetail(asset)}
                  >
                    {asset.name}
                  </h3>
                </div>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="h-8 w-8 text-primary border-white/[0.1] bg-white/[0.03] hover:bg-primary/10 rounded-xl shrink-0"
                  onClick={() => setQrModalAsset(asset)}
                  title="Generate QR Label"
                >
                  <QrCode className="h-4 w-4" />
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs pt-1 border-t border-white/[0.06]">
                <div>
                  <span className="text-slate-400 block text-[11px]">Type & Capacity:</span>
                  <div className="mt-1 flex items-center gap-1.5">
                    {getTypeBadge(asset.type)}
                    <span className="text-slate-200 font-semibold">{asset.capacity}</span>
                  </div>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Location:</span>
                  <span className="text-white font-medium block mt-1 truncate">
                    {asset.location.building} ({asset.location.floor})
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] text-xs">
                <div>
                  <span className="text-slate-400 text-[11px] block">Next Inspection:</span>
                  <span className={`font-mono font-bold text-xs ${
                    new Date(asset.nextInspectionDue || "") < new Date() ? "text-red-400" : "text-emerald-400"
                  }`}>
                    {asset.nextInspectionDue || "2026-09-10"}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="h-8 px-3 text-xs font-semibold gap-1.5 rounded-xl bg-white/[0.04] border-white/[0.1] hover:border-primary/50 text-slate-200"
                    onClick={() => handleOpenDetail(asset)}
                  >
                    <Eye className="h-3.5 w-3.5 text-primary" /> View Details
                  </Button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Desktop / Tablet Asset Table (Hidden on mobile) with Mouse Drag Scroll */}
      <div className="hidden md:block apple-card rounded-3xl overflow-hidden">
        <DragScrollContainer>
          <Table>
            <TableHeader className="bg-white/[0.02]">
              <TableRow className="border-white/[0.06]">
                <TableHead className="text-xs font-bold uppercase text-slate-400 py-4 pl-6">Asset Tag & ID</TableHead>
                <TableHead className="text-xs font-bold uppercase text-slate-400">Name & Specs</TableHead>
                <TableHead className="text-xs font-bold uppercase text-slate-400">Type & Capacity</TableHead>
                <TableHead className="text-xs font-bold uppercase text-slate-400">Site & Location</TableHead>
                <TableHead className="text-xs font-bold uppercase text-slate-400">Next Inspection</TableHead>
                <TableHead className="text-xs font-bold uppercase text-slate-400">Status</TableHead>
                <TableHead className="text-xs font-bold uppercase text-slate-400 text-right pr-6">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {displayAssets.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="h-36 text-center text-sm text-slate-400">
                    No fire extinguishers found matching your filters.
                  </TableCell>
                </TableRow>
              ) : (
                displayAssets.map((asset) => (
                  <TableRow key={asset.id} className="hover:bg-white/[0.03] border-white/[0.06] transition-colors">
                    {/* Tag & Unique ID */}
                    <TableCell className="py-4 pl-6">
                      <div className="space-y-0.5">
                        <span className="font-mono text-xs font-bold text-primary px-2.5 py-1 rounded-md bg-primary/10 border border-primary/30">
                          {asset.assetTag}
                        </span>
                        <p className="font-mono text-xs text-slate-400 mt-1">{asset.uniqueAssetId}</p>
                      </div>
                    </TableCell>

                    {/* Name & Serial */}
                    <TableCell>
                      <div className="space-y-0.5">
                        <p className="text-sm font-semibold text-white hover:text-primary cursor-pointer transition-colors" onClick={() => handleOpenDetail(asset)}>
                          {asset.name}
                        </p>
                        <p className="text-xs text-slate-400 font-mono">SN: {asset.serialNumber}</p>
                      </div>
                    </TableCell>

                    {/* Type & Capacity */}
                    <TableCell>
                      <div className="space-y-1">
                        {getTypeBadge(asset.type)}
                        <p className="text-xs font-semibold text-slate-200">{asset.capacity}</p>
                      </div>
                    </TableCell>

                    {/* Site & Location */}
                    <TableCell>
                      <div className="space-y-0.5">
                        <p className="text-sm text-white font-medium">{asset.location.siteName}</p>
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-slate-400" />
                          {asset.location.building}, {asset.location.floor} ({asset.location.zone})
                        </span>
                      </div>
                    </TableCell>

                    {/* Next Inspection */}
                    <TableCell>
                      <div className="space-y-0.5">
                        <p className={`text-xs font-mono font-bold ${
                          new Date(asset.nextInspectionDue || "") < new Date() ? "text-red-400" : "text-emerald-400"
                        }`}>
                          {asset.nextInspectionDue || "2026-09-10"}
                        </p>
                        <span className="text-xs text-slate-400">
                          {new Date(asset.nextInspectionDue || "") < new Date() ? "Overdue" : "Scheduled"}
                        </span>
                      </div>
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      {getStatusBadge(asset.status)}
                    </TableCell>

                    {/* Action Buttons */}
                    <TableCell className="text-right pr-6">
                      <div className="flex items-center justify-end gap-2">
                        <Button 
                          variant="outline" 
                          size="icon" 
                          className="h-8 w-8 text-primary border-white/[0.1] bg-white/[0.03] hover:bg-primary/10 rounded-xl"
                          onClick={() => setQrModalAsset(asset)}
                          title="Generate QR Label"
                        >
                          <QrCode className="h-4 w-4" />
                        </Button>

                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="h-8 px-3 text-xs font-semibold gap-1.5 rounded-xl bg-white/[0.04] border-white/[0.1] hover:border-primary/50 text-slate-200"
                          onClick={() => handleOpenDetail(asset)}
                        >
                          <Eye className="h-3.5 w-3.5 text-primary" /> Details
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </DragScrollContainer>
      </div>

      {/* Asset Detail Drawer */}
      <AssetDetailDrawer 
        asset={selectedAsset} 
        open={detailOpen} 
        onOpenChange={setDetailOpen} 
        onStartInspection={handleStartInspection}
      />

      {/* Add Asset Modal */}
      <AddAssetModal 
        open={addModalOpen} 
        onOpenChange={setAddModalOpen} 
      />

      {/* Single QR Generator Modal */}
      <QRGeneratorModal 
        asset={qrModalAsset} 
        open={!!qrModalAsset} 
        onOpenChange={(open) => !open && setQrModalAsset(null)} 
      />

      {/* Bulk QR Sticker Sheet Modal */}
      <BulkQRModal 
        open={bulkQrOpen} 
        onOpenChange={setBulkQrOpen} 
      />
    </div>
  );
}
