"use client";

import { useState } from "react";
import { 
  Globe, 
  Building2, 
  Building, 
  Flame, 
  Zap, 
  UserPlus, 
  FileText, 
  ShieldCheck, 
  CheckCircle2, 
  PlusCircle, 
  Sparkles, 
  Layers, 
  QrCode, 
  Trash2, 
  ArrowRight,
  RefreshCw,
  Search,
  Check,
  Lock,
  AlertCircle
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useLocalStore } from "@/lib/store";
import { useRole } from "@/context/role-context";
import { useToast } from "@/hooks/use-toast";
import { DragScrollContainer } from "@/components/ui/drag-scroll-container";
import { GLOBAL_JURISDICTIONS } from "@/lib/jurisdictions";
import type { SiteLocation, JurisdictionRule, Asset } from "@/lib/types";
import type { UserRole } from "@/lib/roles";

type OnboardCategory = 
  | "country" 
  | "facility" 
  | "building" 
  | "asset" 
  | "equipment" 
  | "user" 
  | "checklist" 
  | "ahj";

interface CategoryMeta {
  id: OnboardCategory;
  label: string;
  icon: any;
  color: string;
  badge: string;
}

const CATEGORIES: CategoryMeta[] = [
  { id: "country", label: "Country & Code", icon: Globe, color: "text-blue-400", badge: "Jurisdiction" },
  { id: "facility", label: "Facility / Campus", icon: Building2, color: "text-emerald-400", badge: "Site" },
  { id: "building", label: "Building & Zone", icon: Building, color: "text-amber-400", badge: "Infrastructure" },
  { id: "asset", label: "Fire Safety Asset", icon: Flame, color: "text-red-400", badge: "Asset" },
  { id: "equipment", label: "E&M Equipment", icon: Zap, color: "text-yellow-400", badge: "Utilities" },
  { id: "user", label: "User / Personnel", icon: UserPlus, color: "text-purple-400", badge: "Identity" },
  { id: "checklist", label: "Custom Checklist", icon: FileText, color: "text-cyan-400", badge: "Template" },
  { id: "ahj", label: "AHJ Authority", icon: ShieldCheck, color: "text-rose-400", badge: "Governance" },
];

interface CategoryPermission {
  allowed: boolean;
  requiredRole: string;
  reason?: string;
}

// RBAC Rules Matrix for Onboarding
function getCategoryPermission(category: OnboardCategory, role: UserRole): CategoryPermission {
  if (role === "admin") {
    return { allowed: true, requiredRole: "System Admin" };
  }

  if (role === "auditor" || role === "executive") {
    return {
      allowed: false,
      requiredRole: "System Admin / Safety Manager",
      reason: `Your persona (${role === "auditor" ? "Independent Auditor" : "Executive CRO"}) has read-only audit privileges. Master provisioning actions are strictly restricted.`,
    };
  }

  if (role === "technician") {
    return {
      allowed: false,
      requiredRole: "System Admin / Safety Manager",
      reason: "Field Technicians are authorized for on-site checklist inspection execution. Topology & master data provisioning requires managerial or admin privileges.",
    };
  }

  // Managerial Roles (Fire Safety Manager & EHS Manager)
  if (role === "fire-safety-manager" || role === "ehs-manager") {
    switch (category) {
      case "country":
        return {
          allowed: false,
          requiredRole: "System Admin",
          reason: "Only System Administrators can onboard sovereign nations, states/counties, and statutory fire codes.",
        };
      case "facility":
        return {
          allowed: false,
          requiredRole: "System Admin",
          reason: "Only System Administrators can provision new multi-building campus facilities.",
        };
      case "building":
        return {
          allowed: false,
          requiredRole: "System Admin",
          reason: "Only System Administrators can register new building structures and occupancy classes.",
        };
      case "ahj":
        return {
          allowed: false,
          requiredRole: "System Admin",
          reason: "Only System Administrators can register regulatory AHJ authority profiles.",
        };
      case "asset":
        if (role === "ehs-manager") {
          return {
            allowed: false,
            requiredRole: "Fire Safety Manager / Admin",
            reason: "Fire life safety asset provisioning is restricted to certified Fire Safety Managers (FLS) and Administrators.",
          };
        }
        return { allowed: true, requiredRole: "Fire Safety Manager" };
      case "equipment":
        return { allowed: true, requiredRole: "Managerial Role" };
      case "checklist":
        return { allowed: true, requiredRole: "Managerial Role" };
      case "user":
        return { allowed: true, requiredRole: "Managerial Role (Subordinate field accounts only)" };
    }
  }

  return { allowed: false, requiredRole: "System Admin" };
}

// Hierarchical Role Picker (Managers can only onboard subordinate accounts)
function getAssignableRoles(currentRole: UserRole) {
  if (currentRole === "admin") {
    return [
      { value: "technician", label: "Field Inspection Technician", description: "On-site checklist & asset inspection execution" },
      { value: "fire-safety-manager", label: "Fire Safety Manager (FLS)", description: "Fire asset supervision, approvals, and certificate issuance" },
      { value: "ehs-manager", label: "EHS Compliance Officer", description: "Cross-functional E&M, HVAC, and housekeeping compliance" },
      { value: "auditor", label: "Third-Party Quality Auditor", description: "Read-only statutory verification and export rights" },
      { value: "executive", label: "Executive (CRO / VP)", description: "Strategic Power BI and board-level risk analytics" },
      { value: "admin", label: "System Administrator", description: "Full enterprise super-user permissions" },
    ];
  }

  if (currentRole === "fire-safety-manager" || currentRole === "ehs-manager") {
    // Only subordinate operational roles
    return [
      { value: "technician", label: "Field Inspection Technician", description: "Authorized for on-site checklist execution under your supervision" }
    ];
  }

  return [];
}

export function EnterpriseOnboardingHub() {
  const { 
    sites, 
    addSite, 
    addJurisdiction, 
    addBuilding, 
    addAsset, 
    filteredAssets, 
    jurisdictions,
    setActiveJurisdictionId,
    activeJurisdiction
  } = useLocalStore();
  const { currentUser, currentRole, roleConfig } = useRole();
  const { toast } = useToast();

  const [activeCategory, setActiveCategory] = useState<OnboardCategory>("country");

  // 1. Country / Jurisdiction Form State
  const [countryData, setCountryData] = useState({
    country: "Singapore",
    countryCode: "SGP",
    flagEmoji: "🇸🇬",
    provinceOrState: "Central Region",
    countyOrDistrict: "Downtown Core",
    primaryStandardCode: "SS 578:2019 / SS CP 52",
    primaryStandardName: "Singapore Standard SS 578 - Code of Practice for Fire Extinguishers",
    ahjName: "Singapore Civil Defence Force (SCDF)",
    ahjCode: "SCDF-HQ",
    chiefOfficer: "Commissioner Eric Yap",
    filingRequirement: "Annual Fire Safety Certificate (FSC) Renewal & SCDF Inspection",
    hydroIntervalYears: 5,
    hydroTestPressureBar: 30.0,
    voltageStandard: "400V 50Hz (Singapore Power SP Group)",
  });

  // 2. Facility Form State
  const [facilityData, setFacilityData] = useState({
    name: "Marina Bay Innovation Complex",
    code: "SGP-07",
    country: "Singapore",
    countryCode: "SGP",
    stateOrProvince: "Central Region",
    countyOrDistrict: "Downtown Core",
    city: "Singapore",
    jurisdictionId: "SGP-CR-DWT",
    ahjName: "Singapore Civil Defence Force (SCDF)",
    ahjCode: "SCDF-HQ",
    primaryStandard: "SS 578:2019 / SS CP 52",
    buildings: "Tower 1 - Financial Core, Tower 2 - Technology Labs, Central Energy Plant",
  });

  // 3. Building Form State
  const [buildingData, setBuildingData] = useState({
    siteId: sites[0]?.id || "BLR-CAMPUS",
    buildingName: "Tower C - Research & Innovation Hub",
    totalFloors: "18",
    basements: "3",
    occupancyType: "High-Rise Business & Mixed-Use",
    evacuationPoint: "North Plaza Lawn Area 1",
  });

  // 4. Fire Asset Form State
  const [assetData, setAssetData] = useState({
    name: "ABC Dry Chemical Powder 6kg Extinguisher",
    assetTag: "EX-NEW-001",
    uniqueAssetId: "EXT-2026-N78",
    type: "abc_powder" as Asset["type"],
    capacity: "6kg",
    siteId: sites[0]?.id || "BLR-CAMPUS",
    building: sites[0]?.buildings[0] || "Main Building",
    floor: "Floor 2",
    zone: "Electrical Switchgear Room",
    serialNumber: "SN-2026-ABC-9921",
    manufacturer: "Ceasefire Industries",
    pressureRating: "15 bar",
    testPressure: "30 bar",
  });

  // 5. Equipment Form State
  const [equipmentData, setEquipmentData] = useState({
    name: "1500 kVA Standby Diesel Generator Set #3",
    tag: "DG-SET-1500-03",
    category: "Electrical Incomer & DG",
    siteId: sites[0]?.id || "BLR-CAMPUS",
    building: "Utility Complex",
    rating: "1500 kVA / 1200 kW",
    voltage: "415V / 50Hz 3-Phase",
    criticality: "High",
  });

  // 6. User Form State
  const [userData, setUserData] = useState({
    name: "Rashid Al-Mansoor",
    email: "rashid.mansoor@safetypro.corp",
    role: "technician",
    title: "Lead Statutory Inspection Specialist",
    department: "Field Engineering & Fire Compliance",
    certId: "NFPA-CERT-2026-9901",
  });

  // 7. Custom Checklist Form State
  const [checklistData, setChecklistData] = useState({
    title: "Cleanroom & Server Hall Daily Fire Safety SOP",
    module: "fire",
    frequency: "daily",
    standardCode: "ISO 14644-1 / NFPA 75",
    question1: "Verify VESDA laser air sampling smoke detector is green and zero airflow faults.",
    question2: "Confirm FM-200 clean agent discharge cylinder pressure needle is in nominal green arc.",
    question3: "Audit raised floor cavity moisture and thermal sensors.",
  });

  // 8. AHJ Form State
  const [ahjData, setAhjData] = useState({
    name: "National Fire Protection Agency - Region 9",
    code: "NFPA-REG-9",
    region: "North American West Division",
    officer: "Chief Marshal Dennis Miller",
    filingCycle: "Semi-Annual Joint Life Safety Statement",
    penalties: "Class A Stop-Work Order & $15,000/day non-compliance citation per OSHA 1910.",
    portalUrl: "https://portal.firesafety.gov/region9",
  });

  const activeCategoryPermission = getCategoryPermission(activeCategory, currentRole);
  const assignableRoles = getAssignableRoles(currentRole);

  // Submission Handlers with RBAC Guards
  const handleOnboardCountry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCategoryPermission.allowed) {
      toast({
        variant: "destructive",
        title: "RBAC Permission Denied",
        description: activeCategoryPermission.reason || "You are not authorized to onboard countries.",
      });
      return;
    }

    const newJurisdictionId = `${countryData.countryCode.toUpperCase()}-STD-${Date.now().toString().slice(-4)}`;
    const newRule: JurisdictionRule = {
      id: newJurisdictionId,
      name: `${countryData.country} (${countryData.provinceOrState || countryData.country})`,
      country: countryData.country,
      countryCode: countryData.countryCode.toUpperCase(),
      region: countryData.provinceOrState,
      provinceOrState: countryData.provinceOrState,
      countyOrDistrict: countryData.countyOrDistrict,
      flagEmoji: countryData.flagEmoji || "🌐",
      primaryStandardCode: countryData.primaryStandardCode,
      primaryStandardTitle: countryData.primaryStandardName,
      currentEdition: "2026 Edition",
      lastAmendedDate: "2026-01-01",
      hydroTestIntervalYears: Number(countryData.hydroIntervalYears) || 5,
      hydroTestPressureBar: Number(countryData.hydroTestPressureBar) || 30.0,
      visualInspectionFrequency: "Monthly (30 Days)",
      annualMaintenanceRequired: true,
      tamperSealRequired: true,
      barcodingMandate: true,
      officialGazetteReference: `GAZETTE-${countryData.countryCode.toUpperCase()}-2026`,
      ahj: {
        id: `ahj-${Date.now()}`,
        code: countryData.ahjCode,
        name: countryData.ahjName,
        jurisdictionLevel: "state",
        country: countryData.country,
        countryCode: countryData.countryCode.toUpperCase(),
        stateOrProvince: countryData.provinceOrState,
        countyOrDistrict: countryData.countyOrDistrict,
        chiefOfficer: countryData.chiefOfficer,
        headquarters: `${countryData.provinceOrState}, ${countryData.country}`,
        officialPortal: "https://scdf.gov.sg",
        emergencyContact: "995 / 112",
        primaryFireCode: countryData.primaryStandardCode,
        codeEdition: "2026 Edition",
        statutoryAuditCycle: "annual",
        filingRequirement: countryData.filingRequirement,
        sealBadgeText: `Accredited by ${countryData.ahjCode} & ${countryData.primaryStandardCode}`,
        penaltyClause: "Statutory stop-work notice and civil penalty per Fire Safety Regulations.",
      },
      clauses: [
        {
          clause: "Sec 12.1",
          title: "Monthly Visual Extinguisher Protocol",
          requirement: "Mandatory 30-day visual inspection cycle.",
          status: "Compliant",
          score: "100%",
          penaltyRisk: "Class 1 Non-Conformity"
        },
        {
          clause: "Sec 15.4",
          title: "Hydrostatic Pressure Test Verification",
          requirement: `Proof of ${countryData.hydroIntervalYears}-year hydrostatic pressure cylinder proofing.`,
          status: "Compliant",
          score: "100%",
          penaltyRisk: "Immediate Condemnation"
        }
      ]
    };

    addJurisdiction(newRule, currentUser.name, currentRole);
    setActiveJurisdictionId(newRule.id);
    toast({
      title: "Jurisdiction & Country Onboarded",
      description: `${countryData.flagEmoji} ${countryData.country} (${countryData.ahjCode}) is now live across the enterprise.`,
    });
  };

  const handleOnboardFacility = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCategoryPermission.allowed) {
      toast({
        variant: "destructive",
        title: "RBAC Permission Denied",
        description: activeCategoryPermission.reason || "You are not authorized to onboard facilities.",
      });
      return;
    }

    const buildingList = facilityData.buildings.split(",").map(b => b.trim()).filter(Boolean);
    const newSite: SiteLocation = {
      id: `site-${Date.now()}`,
      name: facilityData.name,
      code: facilityData.code,
      country: facilityData.country,
      countryCode: facilityData.countryCode,
      stateOrProvince: facilityData.stateOrProvince,
      countyOrDistrict: facilityData.countyOrDistrict,
      city: facilityData.city,
      state: facilityData.stateOrProvince,
      jurisdictionId: facilityData.jurisdictionId || "IND-KA-BLR",
      ahjName: facilityData.ahjName,
      ahjCode: facilityData.ahjCode,
      primaryStandard: facilityData.primaryStandard,
      buildings: buildingList.length > 0 ? buildingList : ["Main Innovation Building", "Central Utility Block"],
    };

    addSite(newSite, currentUser.name, currentRole);
    toast({
      title: "Facility Campus Onboarded",
      description: `🏢 ${newSite.name} (${newSite.code}) with ${newSite.buildings.length} buildings registered successfully.`,
    });
  };

  const handleOnboardBuilding = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCategoryPermission.allowed) {
      toast({
        variant: "destructive",
        title: "RBAC Permission Denied",
        description: activeCategoryPermission.reason || "You are not authorized to onboard buildings.",
      });
      return;
    }

    addBuilding(buildingData.siteId, buildingData.buildingName, currentUser.name, currentRole);
    toast({
      title: "Building & Zone Added",
      description: `🏗️ ${buildingData.buildingName} attached to target facility.`,
    });
  };

  const handleOnboardAsset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCategoryPermission.allowed) {
      toast({
        variant: "destructive",
        title: "RBAC Permission Denied",
        description: activeCategoryPermission.reason || "You are not authorized to onboard assets.",
      });
      return;
    }

    const siteObj = sites.find(s => s.id === assetData.siteId) || sites[0];
    const now = new Date().toISOString().split("T")[0];
    const nextInsp = new Date();
    nextInsp.setMonth(nextInsp.getMonth() + 1);
    const nextHydro = new Date();
    nextHydro.setFullYear(nextHydro.getFullYear() + 5);

    addAsset({
      name: assetData.name,
      assetTag: assetData.assetTag,
      uniqueAssetId: assetData.uniqueAssetId,
      serialNumber: assetData.serialNumber,
      type: assetData.type,
      capacity: assetData.capacity,
      manufacturer: assetData.manufacturer,
      modelNumber: `PRO-${assetData.capacity.toUpperCase()}`,
      dateOfManufacture: "2024-01-15",
      installationDate: now,
      expiryDate: "2029-01-14",
      replacementDate: "2034-01-14",
      status: "active",
      location: {
        country: siteObj?.country || "India",
        city: siteObj?.city || "Bengaluru",
        facility: siteObj?.name || "Main Campus",
        siteId: siteObj?.id || "BLR-CAMPUS",
        siteName: siteObj?.name || "Bangalore Tech Campus",
        building: assetData.building,
        floor: assetData.floor,
        zone: assetData.zone,
        room: assetData.zone,
        gpsCoordinates: { latitude: 12.9716, longitude: 77.5946 },
        mapPosition: { x: 45, y: 55 }
      },
      qrCodeData: `EXINSPECT://asset/${assetData.assetTag}`,
      pressureRating: assetData.pressureRating,
      testPressure: assetData.testPressure,
      lastInspectedAt: now,
      nextInspectionDue: nextInsp.toISOString().split("T")[0],
      lastMaintenanceAt: now,
      nextMaintenanceDue: "2027-01-15",
      lastHydroTestAt: now,
      nextHydroTestDue: nextHydro.toISOString().split("T")[0],
    }, currentUser.name, currentRole);

    toast({
      title: "Fire Extinguisher Registered",
      description: `🏷️ ${assetData.assetTag} registered with digital QR code and commissioned.`,
    });
  };

  const handleOnboardGeneric = (categoryName: string) => {
    if (!activeCategoryPermission.allowed) {
      toast({
        variant: "destructive",
        title: "RBAC Permission Denied",
        description: activeCategoryPermission.reason || `You cannot provision ${categoryName}.`,
      });
      return;
    }

    toast({
      title: `${categoryName} Onboarded`,
      description: `Entity successfully registered and added to enterprise governance ledger.`,
    });
  };

  return (
    <div className="space-y-6 lg:space-y-8 w-full min-w-0 max-w-full overflow-x-hidden">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-white/[0.07] via-white/[0.02] to-transparent border border-white/[0.08] p-5 sm:p-7 lg:p-9 backdrop-blur-2xl shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="apple-pill bg-blue-500/10 border-blue-500/30 text-blue-300 text-xs">
                <Sparkles className="h-3.5 w-3.5 mr-1 text-blue-400 animate-pulse" />
                Enterprise Asset & Topology Provisioning
              </span>
              <span className="apple-pill text-slate-300 text-xs">
                Active Standards: <strong className="text-white ml-1">{activeJurisdiction.flagEmoji} {activeJurisdiction.country}</strong>
              </span>
              <span className="apple-pill bg-purple-500/10 text-purple-300 border-purple-500/30 text-xs font-mono">
                Persona: <strong className="text-white ml-1">{roleConfig.badge}</strong>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black font-headline tracking-tight text-white leading-tight">
              Enterprise Onboarding & Provisioning Center
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-body">
              Role-governed provisioning for national regulatory jurisdictions, facility campuses, buildings, life safety hardware, E&M infrastructure, and personnel credentials.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Badge className="bg-emerald-500/10 text-emerald-300 border-emerald-500/30 px-3 py-1 text-xs font-mono">
              🛡️ RBAC Enforced
            </Badge>
          </div>
        </div>
      </div>

      {/* Category Navigation Pills with Mouse Click & Drag Scrolling */}
      <DragScrollContainer className="pb-1.5 -mx-1 px-1">
        <div className="flex gap-2 min-w-max p-1.5 bg-white/[0.03] border border-white/[0.08] rounded-2xl backdrop-blur-xl">
          {CATEGORIES.map(cat => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            const perm = getCategoryPermission(cat.id, currentRole);

            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  isActive 
                    ? "bg-white/[0.12] text-white shadow-md border border-white/20" 
                    : perm.allowed
                    ? "text-slate-400 hover:text-white hover:bg-white/[0.04]"
                    : "text-slate-500 hover:text-slate-300 bg-white/[0.01]"
                }`}
              >
                <Icon className={`h-4 w-4 ${perm.allowed ? cat.color : "text-slate-500"}`} />
                <span>{cat.label}</span>
                {!perm.allowed && (
                  <Lock className="h-3 w-3 text-amber-400 ml-0.5 shrink-0" />
                )}
                <span className="text-[10px] font-mono opacity-60 ml-0.5">({cat.badge})</span>
              </button>
            );
          })}
        </div>
      </DragScrollContainer>

      {/* Dynamic Category Onboarding Forms or RBAC Lock */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Form Builder or Permission Denied View */}
        <div className="lg:col-span-8 space-y-6">
          {!activeCategoryPermission.allowed ? (
            <Card className="apple-card border-amber-500/30 p-6 sm:p-8 rounded-3xl space-y-5">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                  <Lock className="h-6 w-6" />
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/40 text-xs font-mono">
                      🔒 RBAC Privilege Restriction
                    </Badge>
                    <span className="text-xs text-slate-400 font-mono">Tier: {activeCategory.toUpperCase()}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white font-headline">
                    Provisioning Locked for {roleConfig.badge}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed font-body">
                    {activeCategoryPermission.reason}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="space-y-0.5">
                  <span className="text-slate-400 block">Required Authorization Level:</span>
                  <span className="font-mono font-bold text-amber-400 text-sm">
                    {activeCategoryPermission.requiredRole}
                  </span>
                </div>
                <span className="apple-pill bg-white/[0.04] text-slate-300">
                  Current: <strong className="text-white ml-1">{roleConfig.title}</strong>
                </span>
              </div>
            </Card>
          ) : (
            <>
              {/* 1. Country & Regulatory Jurisdiction */}
              {activeCategory === "country" && (
                <Card className="apple-card border-white/[0.08] p-5 sm:p-7 rounded-3xl">
                  <CardHeader className="px-0 pt-0 pb-5 border-b border-white/[0.08]">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-400">
                        <Globe className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg sm:text-xl font-bold text-white font-headline">
                          Onboard New Country & Regulatory Code
                        </CardTitle>
                        <CardDescription className="text-xs text-slate-300">
                          Configure national/state fire safety laws, Chief Fire Officer authority, and test frequencies.
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <form onSubmit={handleOnboardCountry} className="space-y-4 pt-5">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Country Name:</Label>
                        <Input 
                          value={countryData.country}
                          onChange={e => setCountryData(p => ({ ...p, country: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl"
                          placeholder="e.g. Singapore / Germany"
                          required
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">ISO Country Code (3-Letter):</Label>
                        <Input 
                          value={countryData.countryCode}
                          onChange={e => setCountryData(p => ({ ...p, countryCode: e.target.value.toUpperCase() }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl font-mono uppercase"
                          placeholder="e.g. SGP / DEU"
                          required
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Flag Emoji:</Label>
                        <Input 
                          value={countryData.flagEmoji}
                          onChange={e => setCountryData(p => ({ ...p, flagEmoji: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl text-center text-base"
                          placeholder="e.g. 🇸🇬"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">State / Province / Region:</Label>
                        <Input 
                          value={countryData.provinceOrState}
                          onChange={e => setCountryData(p => ({ ...p, provinceOrState: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl"
                          placeholder="e.g. Central Region / Bavaria"
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">County / District / Municipality:</Label>
                        <Input 
                          value={countryData.countyOrDistrict}
                          onChange={e => setCountryData(p => ({ ...p, countyOrDistrict: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl"
                          placeholder="e.g. Downtown Core / Munich"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Authority Having Jurisdiction (AHJ):</Label>
                        <Input 
                          value={countryData.ahjName}
                          onChange={e => setCountryData(p => ({ ...p, ahjName: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl"
                          placeholder="e.g. Singapore Civil Defence Force (SCDF)"
                          required
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">AHJ Authority Code:</Label>
                        <Input 
                          value={countryData.ahjCode}
                          onChange={e => setCountryData(p => ({ ...p, ahjCode: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl font-mono"
                          placeholder="e.g. SCDF-HQ / FDNY"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Primary Statutory Standard Code:</Label>
                        <Input 
                          value={countryData.primaryStandardCode}
                          onChange={e => setCountryData(p => ({ ...p, primaryStandardCode: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl font-mono font-bold text-emerald-400"
                          placeholder="e.g. SS 578:2019 / DIN 14406"
                          required
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Voltage & Frequency Standard:</Label>
                        <Input 
                          value={countryData.voltageStandard}
                          onChange={e => setCountryData(p => ({ ...p, voltageStandard: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl font-mono"
                          placeholder="e.g. 400V 50Hz (3-Phase)"
                        />
                      </div>
                    </div>

                    <div className="pt-3">
                      <Button type="submit" className="w-full sm:w-auto h-11 px-6 font-bold text-sm bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl shadow-md gap-2">
                        <PlusCircle className="h-4 w-4" />
                        Deploy Country & Regulatory Code
                      </Button>
                    </div>
                  </form>
                </Card>
              )}

              {/* 2. Facility / Campus / Site */}
              {activeCategory === "facility" && (
                <Card className="apple-card border-white/[0.08] p-5 sm:p-7 rounded-3xl">
                  <CardHeader className="px-0 pt-0 pb-5 border-b border-white/[0.08]">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                        <Building2 className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg sm:text-xl font-bold text-white font-headline">
                          Onboard New Facility / Campus Site
                        </CardTitle>
                        <CardDescription className="text-xs text-slate-300">
                          Register a new multi-building facility campus and attach regulatory AHJ governance.
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <form onSubmit={handleOnboardFacility} className="space-y-4 pt-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Campus / Facility Name:</Label>
                        <Input 
                          value={facilityData.name}
                          onChange={e => setFacilityData(p => ({ ...p, name: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl"
                          placeholder="e.g. Marina Bay Innovation Complex"
                          required
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Site Identifier Code:</Label>
                        <Input 
                          value={facilityData.code}
                          onChange={e => setFacilityData(p => ({ ...p, code: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl font-mono uppercase"
                          placeholder="e.g. SGP-07 / BER-08"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Country:</Label>
                        <Input 
                          value={facilityData.country}
                          onChange={e => setFacilityData(p => ({ ...p, country: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl"
                          required
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">City / Metro:</Label>
                        <Input 
                          value={facilityData.city}
                          onChange={e => setFacilityData(p => ({ ...p, city: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl"
                          required
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">AHJ Authority Code:</Label>
                        <Input 
                          value={facilityData.ahjCode}
                          onChange={e => setFacilityData(p => ({ ...p, ahjCode: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl font-mono"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Initial Buildings List (comma-separated):</Label>
                      <Input 
                        value={facilityData.buildings}
                        onChange={e => setFacilityData(p => ({ ...p, buildings: e.target.value }))}
                        className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl"
                        placeholder="Tower A, Tower B, Central Utility Block"
                        required
                      />
                    </div>

                    <div className="pt-3">
                      <Button type="submit" className="w-full sm:w-auto h-11 px-6 font-bold text-sm bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl shadow-md gap-2">
                        <PlusCircle className="h-4 w-4" />
                        Register Facility Campus
                      </Button>
                    </div>
                  </form>
                </Card>
              )}

              {/* 3. Building & Zone */}
              {activeCategory === "building" && (
                <Card className="apple-card border-white/[0.08] p-5 sm:p-7 rounded-3xl">
                  <CardHeader className="px-0 pt-0 pb-5 border-b border-white/[0.08]">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400">
                        <Building className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg sm:text-xl font-bold text-white font-headline">
                          Onboard Building, Floor & Zone
                        </CardTitle>
                        <CardDescription className="text-xs text-slate-300">
                          Expand campus infrastructure with new building blocks, evacuation points, and occupancy classes.
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <form onSubmit={handleOnboardBuilding} className="space-y-4 pt-5">
                    <div>
                      <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Select Parent Facility Site:</Label>
                      <Select value={buildingData.siteId} onValueChange={v => setBuildingData(p => ({ ...p, siteId: v }))}>
                        <SelectTrigger className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-[#0B0E17] border-white/[0.1]">
                          {sites.map(s => (
                            <SelectItem key={s.id} value={s.id} className="text-xs">
                              🏢 {s.name} ({s.code}) - {s.country}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Building Name & Block ID:</Label>
                        <Input 
                          value={buildingData.buildingName}
                          onChange={e => setBuildingData(p => ({ ...p, buildingName: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl"
                          placeholder="e.g. Tower C - Research & Innovation Hub"
                          required
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Occupancy Classification:</Label>
                        <Input 
                          value={buildingData.occupancyType}
                          onChange={e => setBuildingData(p => ({ ...p, occupancyType: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl"
                          placeholder="e.g. High-Rise Business / Data Center"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Total Above-Ground Floors:</Label>
                        <Input 
                          value={buildingData.totalFloors}
                          onChange={e => setBuildingData(p => ({ ...p, totalFloors: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl"
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Evacuation Assembly Point:</Label>
                        <Input 
                          value={buildingData.evacuationPoint}
                          onChange={e => setBuildingData(p => ({ ...p, evacuationPoint: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl"
                        />
                      </div>
                    </div>

                    <div className="pt-3">
                      <Button type="submit" className="w-full sm:w-auto h-11 px-6 font-bold text-sm bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white rounded-xl shadow-md gap-2">
                        <PlusCircle className="h-4 w-4" />
                        Add Building to Facility
                      </Button>
                    </div>
                  </form>
                </Card>
              )}

              {/* 4. Fire Extinguisher / Life Safety Asset */}
              {activeCategory === "asset" && (
                <Card className="apple-card border-white/[0.08] p-5 sm:p-7 rounded-3xl">
                  <CardHeader className="px-0 pt-0 pb-5 border-b border-white/[0.08]">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-red-500/10 border border-red-500/25 flex items-center justify-center text-red-400">
                        <Flame className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg sm:text-xl font-bold text-white font-headline">
                          Onboard Fire Safety Asset & Unique QR
                        </CardTitle>
                        <CardDescription className="text-xs text-slate-300">
                          Register portable extinguisher or fire equipment with cryptographic QR identifier.
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <form onSubmit={handleOnboardAsset} className="space-y-4 pt-5">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Asset Tag (Printed on Shell):</Label>
                        <Input 
                          value={assetData.assetTag}
                          onChange={e => setAssetData(p => ({ ...p, assetTag: e.target.value.toUpperCase() }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl font-mono uppercase font-bold text-red-400"
                          placeholder="e.g. EX-BLR-01-FE-009"
                          required
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Unique System UID:</Label>
                        <Input 
                          value={assetData.uniqueAssetId}
                          onChange={e => setAssetData(p => ({ ...p, uniqueAssetId: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl font-mono"
                          placeholder="e.g. EXT-2026-N78"
                          required
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Extinguisher Type:</Label>
                        <Select value={assetData.type} onValueChange={v => setAssetData(p => ({ ...p, type: v as any }))}>
                          <SelectTrigger className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-[#0B0E17] border-white/[0.1]">
                            <SelectItem value="abc_powder">ABC Dry Chemical Powder</SelectItem>
                            <SelectItem value="co2">CO2 Carbon Dioxide</SelectItem>
                            <SelectItem value="foam">AFFF Aqueous Film Foam</SelectItem>
                            <SelectItem value="water">Pressurized Water Spray</SelectItem>
                            <SelectItem value="clean_agent">Clean Agent Gas (FE-36 / Novec)</SelectItem>
                            <SelectItem value="wet_chemical">Wet Chemical (Class K / F)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Capacity / Weight:</Label>
                        <Input 
                          value={assetData.capacity}
                          onChange={e => setAssetData(p => ({ ...p, capacity: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl"
                          placeholder="e.g. 6kg / 9L / 4.5kg"
                          required
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Operating Pressure:</Label>
                        <Input 
                          value={assetData.pressureRating}
                          onChange={e => setAssetData(p => ({ ...p, pressureRating: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl font-mono"
                          placeholder="e.g. 15 bar"
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Hydro Test Pressure:</Label>
                        <Input 
                          value={assetData.testPressure}
                          onChange={e => setAssetData(p => ({ ...p, testPressure: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl font-mono text-emerald-400"
                          placeholder="e.g. 30 bar"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Assigned Building:</Label>
                        <Input 
                          value={assetData.building}
                          onChange={e => setAssetData(p => ({ ...p, building: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl"
                          required
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Floor Level:</Label>
                        <Input 
                          value={assetData.floor}
                          onChange={e => setAssetData(p => ({ ...p, floor: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl"
                          placeholder="e.g. Floor 2 / Basement 1"
                          required
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Zone / Specific Location:</Label>
                        <Input 
                          value={assetData.zone}
                          onChange={e => setAssetData(p => ({ ...p, zone: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl"
                          placeholder="e.g. Server Room 302"
                          required
                        />
                      </div>
                    </div>

                    <div className="pt-3">
                      <Button type="submit" className="w-full sm:w-auto h-11 px-6 font-bold text-sm bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white rounded-xl shadow-md gap-2">
                        <PlusCircle className="h-4 w-4" />
                        Register Fire Asset & Generate QR
                      </Button>
                    </div>
                  </form>
                </Card>
              )}

              {/* 5. E&M Infrastructure Equipment */}
              {activeCategory === "equipment" && (
                <Card className="apple-card border-white/[0.08] p-5 sm:p-7 rounded-3xl">
                  <CardHeader className="px-0 pt-0 pb-5 border-b border-white/[0.08]">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-yellow-500/10 border border-yellow-500/25 flex items-center justify-center text-yellow-400">
                        <Zap className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg sm:text-xl font-bold text-white font-headline">
                          Onboard E&M Infrastructure Equipment
                        </CardTitle>
                        <CardDescription className="text-xs text-slate-300">
                          Provision electrical switchgear, diesel generators, transformers, chillers, and fire pumps.
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <form onSubmit={(e) => { e.preventDefault(); handleOnboardGeneric("E&M Equipment"); }} className="space-y-4 pt-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Equipment Name & Subsystem:</Label>
                        <Input 
                          value={equipmentData.name}
                          onChange={e => setEquipmentData(p => ({ ...p, name: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl"
                          placeholder="e.g. 1500 kVA Diesel Generator Set"
                          required
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Equipment Engineering Tag:</Label>
                        <Input 
                          value={equipmentData.tag}
                          onChange={e => setEquipmentData(p => ({ ...p, tag: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl font-mono text-yellow-400 font-bold"
                          placeholder="e.g. DG-SET-1500-03"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Power / Capacity Rating:</Label>
                        <Input 
                          value={equipmentData.rating}
                          onChange={e => setEquipmentData(p => ({ ...p, rating: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl font-mono"
                          placeholder="e.g. 1500 kVA / 1200 kW"
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Operating Voltage & Phase:</Label>
                        <Input 
                          value={equipmentData.voltage}
                          onChange={e => setEquipmentData(p => ({ ...p, voltage: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl font-mono"
                          placeholder="e.g. 415V / 50Hz 3-Phase"
                        />
                      </div>
                    </div>

                    <div className="pt-3">
                      <Button type="submit" className="w-full sm:w-auto h-11 px-6 font-bold text-sm bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-500 hover:to-amber-500 text-white rounded-xl shadow-md gap-2">
                        <PlusCircle className="h-4 w-4" />
                        Provision Infrastructure Equipment
                      </Button>
                    </div>
                  </form>
                </Card>
              )}

              {/* 6. User / Personnel with Subordinate Hierarchy Enforcement */}
              {activeCategory === "user" && (
                <Card className="apple-card border-white/[0.08] p-5 sm:p-7 rounded-3xl">
                  <CardHeader className="px-0 pt-0 pb-5 border-b border-white/[0.08]">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-purple-500/10 border border-purple-500/25 flex items-center justify-center text-purple-400">
                        <UserPlus className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg sm:text-xl font-bold text-white font-headline">
                          Onboard User, Technician & Safety Officer
                        </CardTitle>
                        <CardDescription className="text-xs text-slate-300">
                          {currentRole === "admin" 
                            ? "Provision all enterprise roles with cryptographic signing credentials." 
                            : "Provision certified field technicians under your direct supervisory authority."}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <form onSubmit={(e) => { e.preventDefault(); handleOnboardGeneric("User Credentials"); }} className="space-y-4 pt-5">
                    {currentRole !== "admin" && (
                      <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-blue-300 flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-blue-400 shrink-0" />
                        <span>
                          Managerial Guard: You can only onboard operational <strong>Field Technicians</strong> reporting to your department.
                        </span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Full Name:</Label>
                        <Input 
                          value={userData.name}
                          onChange={e => setUserData(p => ({ ...p, name: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl"
                          placeholder="e.g. Rashid Al-Mansoor"
                          required
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Official Corporate Email:</Label>
                        <Input 
                          type="email"
                          value={userData.email}
                          onChange={e => setUserData(p => ({ ...p, email: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl"
                          placeholder="rashid.mansoor@safetypro.corp"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Assigned Role Persona:</Label>
                        <Select value={userData.role} onValueChange={v => setUserData(p => ({ ...p, role: v }))}>
                          <SelectTrigger className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-[#0B0E17] border-white/[0.1]">
                            {assignableRoles.map(r => (
                              <SelectItem key={r.value} value={r.value}>
                                {r.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Statutory Certification #:</Label>
                        <Input 
                          value={userData.certId}
                          onChange={e => setUserData(p => ({ ...p, certId: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl font-mono text-purple-400"
                          placeholder="e.g. NFPA-CERT-2026-9901"
                        />
                      </div>
                    </div>

                    <div className="pt-3">
                      <Button type="submit" className="w-full sm:w-auto h-11 px-6 font-bold text-sm bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl shadow-md gap-2">
                        <PlusCircle className="h-4 w-4" />
                        Provision User Credentials
                      </Button>
                    </div>
                  </form>
                </Card>
              )}

              {/* 7. Custom Checklist Template */}
              {activeCategory === "checklist" && (
                <Card className="apple-card border-white/[0.08] p-5 sm:p-7 rounded-3xl">
                  <CardHeader className="px-0 pt-0 pb-5 border-b border-white/[0.08]">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg sm:text-xl font-bold text-white font-headline">
                          Create Custom SOP Checklist Template
                        </CardTitle>
                        <CardDescription className="text-xs text-slate-300">
                          Design dynamic inspection routines with custom questions, intervals, and statutory citations.
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <form onSubmit={(e) => { e.preventDefault(); handleOnboardGeneric("Checklist Template"); }} className="space-y-4 pt-5">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="sm:col-span-2">
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Checklist Title:</Label>
                        <Input 
                          value={checklistData.title}
                          onChange={e => setChecklistData(p => ({ ...p, title: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl"
                          placeholder="e.g. Cleanroom Daily Fire Safety Routine"
                          required
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Frequency:</Label>
                        <Select value={checklistData.frequency} onValueChange={v => setChecklistData(p => ({ ...p, frequency: v }))}>
                          <SelectTrigger className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-[#0B0E17] border-white/[0.1]">
                            <SelectItem value="daily">Daily Execution</SelectItem>
                            <SelectItem value="weekly">Weekly Routine</SelectItem>
                            <SelectItem value="monthly">Monthly Statutory</SelectItem>
                            <SelectItem value="quarterly">Quarterly Audit</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-3 pt-2">
                      <Label className="text-xs font-semibold text-slate-300 block">Configured Questions & Verification Checks:</Label>
                      <div className="space-y-2">
                        <Input 
                          value={checklistData.question1}
                          onChange={e => setChecklistData(p => ({ ...p, question1: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-9 rounded-xl"
                          placeholder="Question 1..."
                        />
                        <Input 
                          value={checklistData.question2}
                          onChange={e => setChecklistData(p => ({ ...p, question2: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-9 rounded-xl"
                          placeholder="Question 2..."
                        />
                        <Input 
                          value={checklistData.question3}
                          onChange={e => setChecklistData(p => ({ ...p, question3: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-9 rounded-xl"
                          placeholder="Question 3..."
                        />
                      </div>
                    </div>

                    <div className="pt-3">
                      <Button type="submit" className="w-full sm:w-auto h-11 px-6 font-bold text-sm bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl shadow-md gap-2">
                        <PlusCircle className="h-4 w-4" />
                        Publish Checklist Template
                      </Button>
                    </div>
                  </form>
                </Card>
              )}

              {/* 8. AHJ Authority */}
              {activeCategory === "ahj" && (
                <Card className="apple-card border-white/[0.08] p-5 sm:p-7 rounded-3xl">
                  <CardHeader className="px-0 pt-0 pb-5 border-b border-white/[0.08]">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-rose-500/10 border border-rose-500/25 flex items-center justify-center text-rose-400">
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg sm:text-xl font-bold text-white font-headline">
                          Onboard Authority Having Jurisdiction (AHJ) Profile
                        </CardTitle>
                        <CardDescription className="text-xs text-slate-300">
                          Configure local fire marshal requirements, legal penalty clauses, and emergency response desks.
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <form onSubmit={(e) => { e.preventDefault(); handleOnboardGeneric("AHJ Profile"); }} className="space-y-4 pt-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">AHJ Name:</Label>
                        <Input 
                          value={ahjData.name}
                          onChange={e => setAhjData(p => ({ ...p, name: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl"
                          required
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Authority Code:</Label>
                        <Input 
                          value={ahjData.code}
                          onChange={e => setAhjData(p => ({ ...p, code: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl font-mono text-rose-400"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Chief Fire Officer / Marshal:</Label>
                        <Input 
                          value={ahjData.officer}
                          onChange={e => setAhjData(p => ({ ...p, officer: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl"
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Official Portal URL:</Label>
                        <Input 
                          value={ahjData.portalUrl}
                          onChange={e => setAhjData(p => ({ ...p, portalUrl: e.target.value }))}
                          className="bg-white/[0.03] border-white/[0.08] text-xs h-10 rounded-xl font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <Label className="text-xs font-semibold text-slate-300 mb-1.5 block">Legal Penalty Clause for Non-Compliance:</Label>
                      <Textarea 
                        value={ahjData.penalties}
                        onChange={e => setAhjData(p => ({ ...p, penalties: e.target.value }))}
                        className="bg-white/[0.03] border-white/[0.08] text-xs h-20 rounded-xl"
                      />
                    </div>

                    <div className="pt-3">
                      <Button type="submit" className="w-full sm:w-auto h-11 px-6 font-bold text-sm bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white rounded-xl shadow-md gap-2">
                        <PlusCircle className="h-4 w-4" />
                        Register AHJ Authority
                      </Button>
                    </div>
                  </form>
                </Card>
              )}
            </>
          )}
        </div>

        {/* Right Column: Live Enterprise Ledger & Status Card */}
        <div className="lg:col-span-4 space-y-6">
          {/* Active Enterprise Topology Summary */}
          <Card className="apple-card border-white/[0.08] p-5 rounded-3xl space-y-4">
            <h3 className="text-sm font-bold text-white font-headline flex items-center justify-between">
              <span>Enterprise Topology Ledger</span>
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            </h3>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <span className="text-slate-300 flex items-center gap-2">
                  <Globe className="h-3.5 w-3.5 text-blue-400" /> Jurisdictions / Nations
                </span>
                <strong className="font-mono text-white text-sm">
                  {jurisdictions ? jurisdictions.length : GLOBAL_JURISDICTIONS.length}
                </strong>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <span className="text-slate-300 flex items-center gap-2">
                  <Building2 className="h-3.5 w-3.5 text-emerald-400" /> Active Facility Campuses
                </span>
                <strong className="font-mono text-white text-sm">{sites.length}</strong>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <span className="text-slate-300 flex items-center gap-2">
                  <Building className="h-3.5 w-3.5 text-amber-400" /> Multi-Story Buildings
                </span>
                <strong className="font-mono text-white text-sm">
                  {sites.reduce((sum, s) => sum + s.buildings.length, 0)}
                </strong>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <span className="text-slate-300 flex items-center gap-2">
                  <Flame className="h-3.5 w-3.5 text-red-400" /> Registered Extinguishers
                </span>
                <strong className="font-mono text-white text-sm">{filteredAssets.length}</strong>
              </div>
            </div>
          </Card>

          {/* Live Sites Snapshot */}
          <Card className="apple-card border-white/[0.08] p-5 rounded-3xl space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Active Enterprise Campuses ({sites.length})
            </h4>

            <div className="space-y-2">
              {sites.map(s => {
                const flag = s.countryCode === 'USA' ? '🇺🇸' : s.countryCode === 'GBR' ? '🇬🇧' : s.countryCode === 'ARE' ? '🇦🇪' : s.countryCode === 'AUS' ? '🇦🇺' : '🇮🇳';
                return (
                  <div key={s.id} className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-white flex items-center gap-1.5 truncate">
                        <span>{flag}</span>
                        <span>{s.name}</span>
                      </span>
                      <span className="font-mono text-[10px] text-blue-400 font-bold bg-blue-500/10 px-1.5 py-0.5 rounded">
                        {s.code}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 truncate">
                      📍 {s.city}, {s.country} • {s.buildings.length} Buildings
                    </p>
                    <span className="text-[10px] text-emerald-400 font-mono block">
                      AHJ: {s.ahjCode || "Local Fire Marshal"}
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
