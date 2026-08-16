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
    <div className="space-y-6">
      {/* Top Header & Action Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-headline tracking-tight text-foreground flex items-center gap-2.5">
            <Building2 className="h-6 w-6 text-primary" />
            Fire Extinguisher Asset Register
          </h1>
          <p className="text-xs text-muted-foreground">
            Complete BIS IS 2190 master registry with unique QR tagging, technical specifications, and lifecycle traceability.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setBulkQrOpen(true)}
            className="h-9 gap-1.5 text-xs bg-card"
          >
            <Printer className="h-4 w-4 text-primary" /> Bulk QR Labels
          </Button>

          {can("edit:assets") && (
            <Button 
              size="sm" 
              onClick={() => setAddModalOpen(true)}
              className="h-9 gap-1.5 text-xs bg-primary text-primary-foreground font-semibold"
            >
              <PlusCircle className="h-4 w-4" /> Register New Asset
            </Button>
          )}
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-medium">Total Extinguishers</span>
            <Flame className="h-4 w-4 text-primary" />
          </div>
          <p className="text-2xl font-bold mt-1 text-foreground">{stats.total}</p>
          <span className="text-[10px] text-muted-foreground">Across all site buildings</span>
        </Card>

        <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-medium">Active & Compliant</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold mt-1 text-emerald-400">{stats.active}</p>
          <span className="text-[10px] text-emerald-500/80 font-medium">Ready for emergencies</span>
        </Card>

        <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-medium">Monthly Inspection Due</span>
            <AlertTriangle className="h-4 w-4 text-amber-500" />
          </div>
          <p className="text-2xl font-bold mt-1 text-amber-400">{stats.needsInspection}</p>
          <span className="text-[10px] text-amber-500/80 font-medium">Needs field technician check</span>
        </Card>

        <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-medium">Under Maintenance</span>
            <Building2 className="h-4 w-4 text-blue-500" />
          </div>
          <p className="text-2xl font-bold mt-1 text-blue-400">{stats.underMaintenance}</p>
          <span className="text-[10px] text-blue-400/80 font-medium">Service order in progress</span>
        </Card>
      </div>

      {/* Filter & Search Bar */}
      <Card className="p-3 bg-card/40">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
          <div className="sm:col-span-5 relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search Tag, Unique ID, Serial #, Building, Zone..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-xs"
            />
          </div>

          <div className="sm:col-span-3">
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="h-9 text-xs">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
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
              <SelectTrigger className="h-9 text-xs">
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent>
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
              variant="ghost" 
              size="sm" 
              onClick={() => {
                setSearchQuery("");
                setTypeFilter("ALL");
                setStatusFilter("ALL");
              }}
              className="h-9 w-full sm:w-auto text-xs text-muted-foreground hover:text-foreground"
              title="Reset Filters"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </Card>

      {/* Asset Table */}
      <Card className="overflow-hidden border bg-card/60 shadow-xs">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="text-xs font-bold">Asset Tag & ID</TableHead>
                <TableHead className="text-xs font-bold">Name & Specs</TableHead>
                <TableHead className="text-xs font-bold">Type & Capacity</TableHead>
                <TableHead className="text-xs font-bold">Site & Location</TableHead>
                <TableHead className="text-xs font-bold">Next Inspection</TableHead>
                <TableHead className="text-xs font-bold">Status</TableHead>
                <TableHead className="text-xs font-bold text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {displayAssets.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="h-32 text-center text-xs text-muted-foreground">
                    No fire extinguishers found matching your filters.
                  </TableCell>
                </TableRow>
              ) : (
                displayAssets.map((asset) => (
                  <TableRow key={asset.id} className="hover:bg-muted/30 transition-colors">
                    {/* Tag & Unique ID */}
                    <TableCell>
                      <div className="space-y-0.5">
                        <span className="font-mono text-xs font-bold text-primary px-2 py-0.5 rounded bg-primary/10 border border-primary/20">
                          {asset.assetTag}
                        </span>
                        <p className="font-mono text-[10px] text-muted-foreground">{asset.uniqueAssetId}</p>
                      </div>
                    </TableCell>

                    {/* Name & Serial */}
                    <TableCell>
                      <div className="space-y-0.5">
                        <p className="text-xs font-semibold text-foreground hover:text-primary cursor-pointer" onClick={() => handleOpenDetail(asset)}>
                          {asset.name}
                        </p>
                        <p className="text-[10px] text-muted-foreground font-mono">SN: {asset.serialNumber}</p>
                      </div>
                    </TableCell>

                    {/* Type & Capacity */}
                    <TableCell>
                      <div className="space-y-1">
                        {getTypeBadge(asset.type)}
                        <p className="text-[11px] font-medium text-foreground">{asset.capacity}</p>
                      </div>
                    </TableCell>

                    {/* Location */}
                    <TableCell>
                      <div className="space-y-0.5 text-xs">
                        <p className="font-medium text-foreground">{asset.location.building}</p>
                        <p className="text-[10px] text-muted-foreground">{asset.location.floor} • {asset.location.zone}</p>
                      </div>
                    </TableCell>

                    {/* Next Inspection */}
                    <TableCell>
                      <div className="space-y-0.5">
                        <p className={`font-mono text-xs font-semibold ${
                          new Date(asset.nextInspectionDue || "") < new Date() ? "text-red-400" : "text-emerald-400"
                        }`}>
                          {asset.nextInspectionDue || "2026-09-10"}
                        </p>
                        <span className="text-[10px] text-muted-foreground">
                          {new Date(asset.nextInspectionDue || "") < new Date() ? "Overdue" : "Scheduled"}
                        </span>
                      </div>
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      {getStatusBadge(asset.status)}
                    </TableCell>

                    {/* Action Buttons */}
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-7 w-7 text-primary hover:bg-primary/10"
                          onClick={() => setQrModalAsset(asset)}
                          title="Generate QR Label"
                        >
                          <QrCode className="h-4 w-4" />
                        </Button>

                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="h-7 px-2 text-xs gap-1"
                          onClick={() => handleOpenDetail(asset)}
                        >
                          <Eye className="h-3.5 w-3.5" /> Details
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </Card>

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
