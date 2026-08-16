"use client";

import { useEffect, useState } from "react";
import type { 
  Asset, 
  Inspection, 
  MaintenanceRecord, 
  HydroTestRecord, 
  CertificateRecord, 
  Alert, 
  AuditLogEntry, 
  SiteLocation, 
  FacilityChecklistSubmission, 
  ChecklistItemResponse, 
  FacilityModuleType, 
  SubmissionStatus,
  JurisdictionRule,
  LiveStandardsSyncResult
} from "@/lib/types";
import type { UserRole } from "@/lib/roles";
import { GLOBAL_JURISDICTIONS, getJurisdictionById, getJurisdictionForSite } from "@/lib/jurisdictions";

export const INITIAL_SITES: SiteLocation[] = [
  { 
    id: "BLR-CAMPUS", 
    name: "Bangalore Tech Campus", 
    code: "BLR-01", 
    country: "India",
    countryCode: "IND",
    stateOrProvince: "Karnataka",
    countyOrDistrict: "Bangalore Urban",
    city: "Bengaluru", 
    state: "Karnataka", 
    jurisdictionId: "IND-KA-BLR",
    ahjName: "Karnataka State Fire & Emergency Services (KSFES)",
    ahjCode: "KSFES-BLR",
    primaryStandard: "IS 2190:2010 (Rev 4) / IS 15683",
    buildings: ["Tower A - Innovation Hub", "Tower B - Engineering Center", "Central Utility Complex"] 
  },
  { 
    id: "MUM-PLANT", 
    name: "Mumbai Manufacturing Plant", 
    code: "MUM-02", 
    country: "India",
    countryCode: "IND",
    stateOrProvince: "Maharashtra",
    countyOrDistrict: "Mumbai Suburban",
    city: "Navi Mumbai", 
    state: "Maharashtra", 
    jurisdictionId: "IND-MH-MUM",
    ahjName: "Mumbai Fire Brigade & Maharashtra Fire Services",
    ahjCode: "MFES-MUM",
    primaryStandard: "Maharashtra Fire Prevention Act 2006 / IS 2190",
    buildings: ["Assembly Bay 1", "Chemical Warehouse", "Admin & Safety HQ"] 
  },
  { 
    id: "SCL-SILICON", 
    name: "Silicon Valley Innovation Campus", 
    code: "SCL-03", 
    country: "United States",
    countryCode: "USA",
    stateOrProvince: "California",
    countyOrDistrict: "Santa Clara County",
    city: "San Jose / Cupertino", 
    state: "California", 
    jurisdictionId: "USA-CA-SCL",
    ahjName: "CAL FIRE / Santa Clara County Fire Department",
    ahjCode: "CALFIRE-SCC",
    primaryStandard: "NFPA 10 (2026 Edition) & Cal Fire Title 19",
    buildings: ["Quantum Lab 1", "Server Core Facility", "North Office Complex"] 
  },
  { 
    id: "LDN-TECH", 
    name: "London City Headquarters", 
    code: "LDN-04", 
    country: "United Kingdom",
    countryCode: "GBR",
    stateOrProvince: "England",
    countyOrDistrict: "Greater London",
    city: "London", 
    state: "Greater London", 
    jurisdictionId: "GBR-ENG-LDN",
    ahjName: "London Fire Brigade (LFB) & HSE",
    ahjCode: "LFB-LDN",
    primaryStandard: "BS 5306-3:2023 / Regulatory Reform FSO 2005",
    buildings: ["FinTech Tower", "Data Center East", "Executive Suite"] 
  },
  { 
    id: "DXB-LOGISTICS", 
    name: "Dubai Global Logistics Hub", 
    code: "DXB-05", 
    country: "United Arab Emirates",
    countryCode: "ARE",
    stateOrProvince: "Dubai Emirate",
    countyOrDistrict: "Dubai Municipality",
    city: "Dubai", 
    state: "Dubai", 
    jurisdictionId: "ARE-DXB",
    ahjName: "General Directorate of Dubai Civil Defense (DCD)",
    ahjCode: "DCD-DXB",
    primaryStandard: "UAE Fire & Life Safety Code 2026 (DCD)",
    buildings: ["Mega Cargo Bay A", "Cold Storage Zone", "Central Admin Terminal"] 
  },
  { 
    id: "SYD-HARBOUR", 
    name: "Sydney Operations Center", 
    code: "SYD-06", 
    country: "Australia",
    countryCode: "AUS",
    stateOrProvince: "New South Wales",
    countyOrDistrict: "Greater Sydney",
    city: "Sydney", 
    state: "New South Wales", 
    jurisdictionId: "AUS-NSW-SYD",
    ahjName: "Fire and Rescue NSW (FRNSW)",
    ahjCode: "FRNSW-SYD",
    primaryStandard: "AS 1851-2012 / AS 2444:2001",
    buildings: ["Harbour Logistics Facility", "Tech Support Center"] 
  }
];

export const INITIAL_ASSETS: Asset[] = [
  {
    id: "asset-1",
    uniqueAssetId: "EX-BLR-01-FE-001",
    assetTag: "TAG-BLR-001",
    serialNumber: "SN-2023-ABC-9912",
    name: "Server Room ABC Powder Extinguisher",
    type: "abc_powder",
    capacity: "6kg",
    manufacturer: "Ceasefire Industries Ltd",
    modelNumber: "CF-ABC-6KG-PRO",
    dateOfManufacture: "2023-03-15",
    installationDate: "2023-04-01",
    expiryDate: "2028-03-14",
    replacementDate: "2033-03-14",
    status: "active",
    location: {
      country: "India",
      city: "Bengaluru",
      facility: "Main Campus",
      siteId: "BLR-CAMPUS",
      siteName: "Bangalore Tech Campus",
      building: "Tower A - Innovation Hub",
      floor: "Floor 3",
      zone: "Server Room 302",
      room: "Server Room 302",
      gpsCoordinates: { latitude: 12.9716, longitude: 77.5946 },
      mapPosition: { x: 32, y: 44 }
    },
    qrCodeData: "EXINSPECT://asset/EX-BLR-01-FE-001",
    pressureRating: "15 bar",
    testPressure: "30 bar",
    lastInspectedAt: "2026-08-10",
    nextInspectionDue: "2026-09-10",
    lastMaintenanceAt: "2026-03-15",
    nextMaintenanceDue: "2027-03-15",
    lastHydroTestAt: "2023-03-15",
    nextHydroTestDue: "2028-03-15",
    lifecycle: [
      {
        id: "lc-1",
        timestamp: "2023-04-01 10:00",
        type: "commissioned",
        title: "Asset Commissioned & Tagged",
        description: "Installed in Server Room 302 with BIS stamp IS 15683.",
        performedBy: "Kenji Tanaka",
        performedByRole: "Technician"
      },
      {
        id: "lc-2",
        timestamp: "2026-03-15 14:30",
        type: "maintenance",
        title: "Annual Maintenance Completed",
        description: "Pressure verified, O-ring checked, discharge nozzle cleaned.",
        performedBy: "Kenji Tanaka",
        performedByRole: "Technician",
        referenceId: "WO-2026-001"
      },
      {
        id: "lc-3",
        timestamp: "2026-08-10 09:15",
        type: "inspected",
        title: "Monthly Visual Inspection Passed",
        description: "11-point inspection verified. Pressure in green zone.",
        performedBy: "Kenji Tanaka",
        performedByRole: "Technician",
        referenceId: "INS-2026-0042"
      }
    ],
    photos: [
      {
        id: "p-1",
        url: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=600&auto=format&fit=crop&q=80",
        category: "nameplate",
        caption: "Extinguisher Nameplate & BIS Mark",
        uploadedAt: "2026-08-10 09:15",
        uploadedBy: "Kenji Tanaka"
      },
      {
        id: "p-2",
        url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop&q=80",
        category: "gauge",
        caption: "Pressure gauge in operating green zone",
        uploadedAt: "2026-08-10 09:16",
        uploadedBy: "Kenji Tanaka"
      }
    ]
  },
  {
    id: "asset-2",
    uniqueAssetId: "EX-BLR-01-FE-002",
    assetTag: "TAG-BLR-002",
    serialNumber: "SN-2022-CO2-4410",
    name: "Electrical Substation CO2 Extinguisher",
    type: "co2",
    capacity: "4.5kg",
    manufacturer: "Minimax Fire Systems",
    modelNumber: "MX-CO2-4.5K",
    dateOfManufacture: "2022-01-10",
    installationDate: "2022-02-01",
    expiryDate: "2027-01-09",
    replacementDate: "2032-01-09",
    status: "active",
    location: {
      country: "India",
      city: "Bengaluru",
      facility: "Main Campus",
      siteId: "BLR-CAMPUS",
      siteName: "Bangalore Tech Campus",
      building: "Central Utility Complex",
      floor: "Ground Floor",
      zone: "HV Substation Room",
      room: "Substation Bay 1",
      gpsCoordinates: { latitude: 12.9718, longitude: 77.5950 },
      mapPosition: { x: 55, y: 62 }
    },
    qrCodeData: "EXINSPECT://asset/EX-BLR-01-FE-002",
    pressureRating: "60 bar",
    testPressure: "250 bar",
    lastInspectedAt: "2026-08-08",
    nextInspectionDue: "2026-09-08",
    lastMaintenanceAt: "2026-02-10",
    nextMaintenanceDue: "2027-02-10",
    lastHydroTestAt: "2022-01-10",
    nextHydroTestDue: "2027-01-10",
    lifecycle: [
      {
        id: "lc-4",
        timestamp: "2022-02-01 11:00",
        type: "commissioned",
        title: "Asset Commissioned",
        description: "Installed in High Voltage Substation Room.",
        performedBy: "Kenji Tanaka",
        performedByRole: "Technician"
      }
    ],
    photos: [
      {
        id: "p-3",
        url: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=600&auto=format&fit=crop&q=80",
        category: "general",
        caption: "CO2 Extinguisher Horn & Safety Pin",
        uploadedAt: "2026-08-08 11:20",
        uploadedBy: "Kenji Tanaka"
      }
    ]
  },
  {
    id: "asset-3",
    uniqueAssetId: "EX-MUM-02-FE-003",
    assetTag: "TAG-MUM-003",
    serialNumber: "SN-2021-FOAM-1082",
    name: "Chemical Warehouse AFFF Foam Unit",
    type: "foam",
    capacity: "9L",
    manufacturer: "SafePro Fire Services",
    modelNumber: "SP-FOAM-9L",
    dateOfManufacture: "2021-08-20",
    installationDate: "2021-09-01",
    expiryDate: "2026-08-19",
    replacementDate: "2031-08-19",
    status: "needs_inspection",
    location: {
      country: "India",
      city: "Navi Mumbai",
      facility: "Manufacturing Plant",
      siteId: "MUM-PLANT",
      siteName: "Mumbai Manufacturing Plant",
      building: "Chemical Warehouse",
      floor: "Ground Floor",
      zone: "Flammable Liquid Storage Zone B",
      room: "Zone B-14",
      gpsCoordinates: { latitude: 19.0330, longitude: 73.0297 },
      mapPosition: { x: 70, y: 35 }
    },
    qrCodeData: "EXINSPECT://asset/EX-MUM-02-FE-003",
    pressureRating: "15 bar",
    testPressure: "30 bar",
    lastInspectedAt: "2026-07-05",
    nextInspectionDue: "2026-08-05", // Overdue inspection
    lastMaintenanceAt: "2025-08-20",
    nextMaintenanceDue: "2026-08-20",
    lastHydroTestAt: "2021-08-20",
    nextHydroTestDue: "2026-08-20", // Hydro test due now!
    lifecycle: [
      {
        id: "lc-5",
        timestamp: "2021-09-01 10:00",
        type: "commissioned",
        title: "Commissioned at Chemical Warehouse",
        description: "AFFF Foam unit for class B liquid hazards.",
        performedBy: "Suresh Rao",
        performedByRole: "Technician"
      }
    ],
    photos: []
  },
  {
    id: "asset-4",
    uniqueAssetId: "EX-DEL-03-FE-004",
    assetTag: "TAG-DEL-004",
    serialNumber: "SN-2024-WET-3021",
    name: "Cafeteria Kitchen Wet Chemical Unit",
    type: "wet_chemical",
    capacity: "6L",
    manufacturer: "Ceasefire Industries Ltd",
    modelNumber: "CF-WETCHEM-K-6L",
    dateOfManufacture: "2024-02-12",
    installationDate: "2024-03-01",
    expiryDate: "2029-02-11",
    replacementDate: "2034-02-11",
    status: "active",
    location: {
      country: "India",
      city: "Gurugram",
      facility: "Logistics Hub",
      siteId: "DEL-DC",
      siteName: "Delhi Logistics Center",
      building: "Main Fulfillment Hub",
      floor: "Floor 1",
      zone: "Commercial Kitchen / Pantry",
      room: "Cooking Range Station",
      gpsCoordinates: { latitude: 28.4595, longitude: 77.0266 },
      mapPosition: { x: 45, y: 78 }
    },
    qrCodeData: "EXINSPECT://asset/EX-DEL-03-FE-004",
    pressureRating: "15 bar",
    testPressure: "30 bar",
    lastInspectedAt: "2026-08-12",
    nextInspectionDue: "2026-09-12",
    lastMaintenanceAt: "2026-03-01",
    nextMaintenanceDue: "2027-03-01",
    lastHydroTestAt: "2024-02-12",
    nextHydroTestDue: "2029-02-12",
    lifecycle: [
      {
        id: "lc-6",
        timestamp: "2024-03-01 09:00",
        type: "commissioned",
        title: "Kitchen Class K Unit Commissioned",
        description: "Installed near fryers and cooking range.",
        performedBy: "Vikram Sharma",
        performedByRole: "Admin"
      }
    ],
    photos: []
  },
  {
    id: "asset-5",
    uniqueAssetId: "EX-HYD-04-FE-005",
    assetTag: "TAG-HYD-005",
    serialNumber: "SN-2020-CLN-9901",
    name: "Clean Agent FE-36 Clean Room Unit",
    type: "clean_agent",
    capacity: "4kg",
    manufacturer: "Kanex Fire Safeguards",
    modelNumber: "KX-CLEAN-4KG",
    dateOfManufacture: "2020-05-18",
    installationDate: "2020-06-01",
    expiryDate: "2025-05-17", // Expired
    replacementDate: "2030-05-17",
    status: "under_maintenance",
    location: {
      country: "India",
      city: "Hyderabad",
      facility: "R&D Facility",
      siteId: "HYD-RD",
      siteName: "Hyderabad R&D Center",
      building: "Bio-Tech Labs",
      floor: "Floor 2",
      zone: "Clean Room Lab 4",
      room: "Lab 204",
      gpsCoordinates: { latitude: 17.3850, longitude: 78.4867 },
      mapPosition: { x: 22, y: 30 }
    },
    qrCodeData: "EXINSPECT://asset/EX-HYD-04-FE-005",
    pressureRating: "15 bar",
    testPressure: "30 bar",
    lastInspectedAt: "2026-08-01",
    nextInspectionDue: "2026-09-01",
    lastMaintenanceAt: "2026-08-02",
    nextMaintenanceDue: "2027-08-02",
    lastHydroTestAt: "2020-05-18",
    nextHydroTestDue: "2025-05-18", // Overdue hydro test
    lifecycle: [
      {
        id: "lc-7",
        timestamp: "2020-06-01 10:00",
        type: "commissioned",
        title: "Clean Agent Unit Installed",
        description: "Placed in Bio-Tech Lab cleanroom.",
        performedBy: "Ananya Iyer",
        performedByRole: "EHS Manager"
      },
      {
        id: "lc-8",
        timestamp: "2026-08-02 11:30",
        type: "maintenance",
        title: "Work Order Initiated",
        description: "Scheduled for hydrostatic re-test and nozzle replacement.",
        performedBy: "Kenji Tanaka",
        performedByRole: "Technician",
        referenceId: "WO-2026-003"
      }
    ],
    photos: []
  }
];

export const INITIAL_INSPECTIONS: Inspection[] = [
  {
    id: "ins-1",
    inspectionNumber: "INS-2026-0042",
    assetId: "asset-1",
    assetTag: "TAG-BLR-001",
    assetName: "Server Room ABC Powder Extinguisher",
    site: "BLR-CAMPUS",
    building: "Tower A - Innovation Hub",
    floor: "Floor 3",
    zone: "Server Room 302",
    checklist: {
      assetPresence: true,
      accessibility: true,
      pressureGauge: true,
      pressureValue: 15.2,
      safetyPin: true,
      tamperSeal: true,
      physicalDamage: false,
      corrosion: false,
      hoseInspection: true,
      labelInspection: true,
      mountingCondition: true,
      observationNotes: "All 11 inspection points passed without defect. Pressure gauge steady in green band."
    },
    status: "approved",
    result: "pass",
    performedBy: "Kenji Tanaka",
    technicianName: "Kenji Tanaka",
    technicianSignature: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='40'><path d='M10 25 Q30 5 60 20 T110 25' stroke='navy' fill='none' stroke-width='2'/></svg>",
    technicianSignedAt: "2026-08-10 09:20",
    supervisorName: "Raj Patel",
    supervisorSignature: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='40'><path d='M15 30 Q45 10 75 25 T105 15' stroke='blue' fill='none' stroke-width='2'/></svg>",
    supervisorSignedAt: "2026-08-10 11:00",
    managerName: "Col. Rajesh Verma",
    managerSignature: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='40'><path d='M10 35 Q50 5 80 30 T115 20' stroke='darkred' fill='none' stroke-width='2'/></svg>",
    managerSignedAt: "2026-08-10 16:45",
    managerNotes: "Approved. Certified compliant with IS 2190 monthly inspection guidelines.",
    photos: [
      {
        id: "p-1",
        url: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=600&auto=format&fit=crop&q=80",
        category: "nameplate",
        caption: "Extinguisher Nameplate & BIS Mark",
        uploadedAt: "2026-08-10 09:15",
        uploadedBy: "Kenji Tanaka"
      }
    ],
    createdAt: "2026-08-10 09:15",
    completedAt: "2026-08-10 09:20",
    submittedAt: "2026-08-10 09:22",
    approvedAt: "2026-08-10 16:45",
    certificateGenerated: true
  },
  {
    id: "ins-2",
    inspectionNumber: "INS-2026-0043",
    assetId: "asset-2",
    assetTag: "TAG-BLR-002",
    assetName: "Electrical Substation CO2 Extinguisher",
    site: "BLR-CAMPUS",
    building: "Central Utility Complex",
    floor: "Ground Floor",
    zone: "HV Substation Room",
    checklist: {
      assetPresence: true,
      accessibility: true,
      pressureGauge: true,
      pressureValue: 58.5,
      safetyPin: true,
      tamperSeal: true,
      physicalDamage: false,
      corrosion: false,
      hoseInspection: true,
      labelInspection: true,
      mountingCondition: true,
      observationNotes: "Discharge horn intact. No leakage found."
    },
    status: "submitted",
    result: "pass",
    performedBy: "Kenji Tanaka",
    technicianName: "Kenji Tanaka",
    technicianSignature: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='40'><path d='M10 25 Q30 5 60 20 T110 25' stroke='navy' fill='none' stroke-width='2'/></svg>",
    technicianSignedAt: "2026-08-14 14:15",
    photos: [],
    createdAt: "2026-08-14 14:10",
    completedAt: "2026-08-14 14:15",
    submittedAt: "2026-08-14 14:16"
  }
];

export const INITIAL_MAINTENANCE: MaintenanceRecord[] = [
  {
    id: "maint-1",
    workOrderNumber: "WO-2026-001",
    assetId: "asset-1",
    assetTag: "TAG-BLR-001",
    assetName: "Server Room ABC Powder Extinguisher",
    site: "BLR-CAMPUS",
    serviceType: "annual_maintenance",
    workflowStage: "closed",
    vendorName: "Ceasefire Services & Engineering",
    vendorContact: "+91 98450 11223 (support@ceasefire.in)",
    technicianAssigned: "Kenji Tanaka",
    serviceCost: 1850,
    requestedDate: "2026-03-01",
    scheduledDate: "2026-03-15",
    completionDate: "2026-03-15",
    nextServiceDueDate: "2027-03-15",
    findings: "Minor dust accumulation on safety ring. Valve operating torque within normal limits.",
    actionsTaken: "Replaced O-ring seal, lubricated spindle, verified gross weight 9.4kg against 9.5kg target.",
    partsReplaced: ["Nitride Rubber O-Ring Seal", "Plastic Tamper Lock"],
    beforePhotos: [],
    afterPhotos: [],
    technicianSignature: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='40'><path d='M10 25 Q30 5 60 20 T110 25' stroke='navy' fill='none' stroke-width='2'/></svg>",
    managerApprovalSignature: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='40'><path d='M10 35 Q50 5 80 30 T115 20' stroke='darkred' fill='none' stroke-width='2'/></svg>",
    approvalNotes: "Annual AMC routine service closed. Certificate issued.",
    closedAt: "2026-03-16 10:00"
  },
  {
    id: "maint-2",
    workOrderNumber: "WO-2026-003",
    assetId: "asset-5",
    assetTag: "TAG-HYD-005",
    assetName: "Clean Agent FE-36 Clean Room Unit",
    site: "HYD-RD",
    serviceType: "recharge",
    workflowStage: "in_progress",
    vendorName: "Kanex Safeguard Systems",
    vendorContact: "+91 91234 56789 (service@kanexfire.com)",
    technicianAssigned: "Kenji Tanaka",
    serviceCost: 4500,
    requestedDate: "2026-08-02",
    scheduledDate: "2026-08-18",
    nextServiceDueDate: "2027-08-02",
    findings: "Hydraulic test interval reached. Scheduled for hydrostatic testing & gas weight check.",
    actionsTaken: "Cylinder depressurized for hydro test in specialized chamber.",
    partsReplaced: ["Bursting Disc", "Safety Valve Seal"],
    beforePhotos: [],
    afterPhotos: []
  }
];

export const INITIAL_HYDRO_TESTS: HydroTestRecord[] = [
  {
    id: "hydro-1",
    testId: "HT-2023-0012",
    assetId: "asset-1",
    assetTag: "TAG-BLR-001",
    site: "BLR-CAMPUS",
    scheduledDate: "2023-03-15",
    testDate: "2023-03-15",
    testPressureBar: 30,
    holdingDurationMinutes: 2.5,
    result: "pass",
    cylinderCondition: "excellent",
    testedByVendor: "Ceasefire Certified Hydro Facility",
    certifiedInspector: "Er. Ramesh Kulkarni (PESO Reg #HY-8812)",
    certificateNumber: "HC-BIS-2023-9901",
    nextHydroDue: "2028-03-15",
    notes: "Total volumetric expansion 1.2%, permanent expansion 0.0%, within permissible IS 2190 limit of 10%."
  },
  {
    id: "hydro-2",
    testId: "HT-2022-0004",
    assetId: "asset-2",
    assetTag: "TAG-BLR-002",
    site: "BLR-CAMPUS",
    scheduledDate: "2022-01-10",
    testDate: "2022-01-10",
    testPressureBar: 250,
    holdingDurationMinutes: 3.0,
    result: "pass",
    cylinderCondition: "excellent",
    testedByVendor: "Minimax PESO Authorized Test Station",
    certifiedInspector: "Er. N. Sundaram (PESO Reg #CO2-412)",
    certificateNumber: "HC-PESO-2022-4410",
    nextHydroDue: "2027-01-10",
    notes: "High pressure CO2 seamless cylinder passed hydrostatic stretch test."
  }
];

export const INITIAL_CERTIFICATES: CertificateRecord[] = [
  {
    id: "cert-1",
    certificateNumber: "CERT-BIS-2026-8831",
    type: "monthly_inspection",
    assetId: "asset-1",
    assetTag: "TAG-BLR-001",
    assetName: "Server Room ABC Powder Extinguisher",
    site: "Bangalore Tech Campus",
    building: "Tower A - Innovation Hub (Floor 3)",
    issueDate: "2026-08-10",
    expiryDate: "2026-09-10",
    referenceRecordId: "INS-2026-0042",
    qrVerificationUrl: "https://exinspect.pro/verify/CERT-BIS-2026-8831",
    issuedBy: "Kenji Tanaka (Lead Field Technician)",
    approvedBy: "Col. Rajesh Verma (Fire Safety Manager)",
    companyName: "Ex-INSPECT Pro Global Safety Systems",
    complianceStandard: "BIS IS 2190:2010 / IS 15683"
  },
  {
    id: "cert-2",
    certificateNumber: "CERT-AMC-2026-1102",
    type: "annual_maintenance",
    assetId: "asset-1",
    assetTag: "TAG-BLR-001",
    assetName: "Server Room ABC Powder Extinguisher",
    site: "Bangalore Tech Campus",
    building: "Tower A - Innovation Hub (Floor 3)",
    issueDate: "2026-03-15",
    expiryDate: "2027-03-15",
    referenceRecordId: "WO-2026-001",
    qrVerificationUrl: "https://exinspect.pro/verify/CERT-AMC-2026-1102",
    issuedBy: "Ceasefire Certified Service Center",
    approvedBy: "Col. Rajesh Verma (Fire Safety Manager)",
    companyName: "Ex-INSPECT Pro Global Safety Systems",
    complianceStandard: "BIS IS 2190:2010 (Annual Overhaul & Maintenance)"
  }
];

export const INITIAL_NOTIFICATIONS: Alert[] = [
  {
    id: "notif-1",
    title: "Inspection Overdue",
    message: "AFFF Foam Unit (TAG-MUM-003) in Chemical Warehouse is overdue for monthly inspection since Aug 5, 2026.",
    severity: "critical",
    assetCode: "TAG-MUM-003",
    status: "open",
    type: "inspection_due",
    link: "/inspections",
    timestamp: "2026-08-16 08:30",
    read: false
  },
  {
    id: "notif-2",
    title: "Hydrostatic Test Due Soon",
    message: "Clean Agent Unit (TAG-HYD-005) is overdue for 5-Year PESO/BIS Hydrostatic Pressure Re-test.",
    severity: "high",
    assetCode: "TAG-HYD-005",
    status: "open",
    type: "hydro_due",
    link: "/hydro-test",
    timestamp: "2026-08-15 14:20",
    read: false
  },
  {
    id: "notif-3",
    title: "Approval Required",
    message: "Inspection INS-2026-0043 submitted by Kenji Tanaka is awaiting Fire Safety Manager approval.",
    severity: "medium",
    assetCode: "TAG-BLR-002",
    status: "open",
    type: "approval_required",
    link: "/inspections",
    timestamp: "2026-08-14 14:16",
    read: false
  }
];

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: "aud-1",
    timestamp: "2026-08-10 16:45",
    userName: "Col. Rajesh Verma",
    userRole: "Fire Safety Manager",
    action: "APPROVE_INSPECTION",
    entityType: "inspection",
    entityId: "INS-2026-0042",
    details: "Approved monthly 11-point inspection for TAG-BLR-001. Generated Certificate CERT-BIS-2026-8831."
  },
  {
    id: "aud-2",
    timestamp: "2026-08-10 09:22",
    userName: "Kenji Tanaka",
    userRole: "Lead Technician",
    action: "SUBMIT_INSPECTION",
    entityType: "inspection",
    entityId: "INS-2026-0042",
    details: "Submitted 11-point inspection with digital signature and 2 photo attachments."
  },
  {
    id: "aud-3",
    timestamp: "2026-03-16 10:00",
    userName: "Col. Rajesh Verma",
    userRole: "Fire Safety Manager",
    action: "CLOSE_MAINTENANCE_ORDER",
    entityType: "maintenance",
    entityId: "WO-2026-001",
    details: "Verified Ceasefire AMC service report and authorized closure of Work Order #WO-2026-001."
  }
];

export const INITIAL_FACILITY_SUBMISSIONS: FacilityChecklistSubmission[] = [
  {
    id: "sub-1",
    submissionNumber: "CHK-2026-EM-0101",
    module: "eandm",
    moduleName: "E & M (Electrical & Mechanical)",
    subModuleId: "dgSet",
    subModuleName: "DG Set & Power Generation",
    frequency: "daily",
    siteId: "BLR-CAMPUS",
    siteName: "Bangalore Tech Campus",
    building: "Central Utility Complex",
    locationArea: "DG Yard Bay 1",
    submittedBy: "Kenji Tanaka",
    submittedByRole: "technician",
    submittedAt: "2026-08-16 08:30",
    status: "approved",
    reviewedBy: "Vikram Sharma",
    reviewedByRole: "admin",
    reviewedAt: "2026-08-16 09:15",
    reviewNotes: "All electrical load parameters nominal. Battery voltage within BIS IS 13364 specifications.",
    signature: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='40'><path d='M10 20 Q 30 5 50 20 T 90 20' stroke='black' fill='transparent'/></svg>",
    items: [
      { id: "dg_fuel_level", label: "Check diesel fuel level (> 75% capacity)", checked: true, value: "85%", notes: "Day tank filled" },
      { id: "dg_battery_voltage", label: "Inspect battery terminal voltage & charger status", checked: true, value: "26.4 V", notes: "Terminals cleaned" },
      { id: "dg_coolant_level", label: "Verify engine coolant level and radiator cleanliness", checked: true, notes: "Coolant level optimum" },
      { id: "dg_oil_pressure", label: "Lube oil pressure and filter condition", checked: true, value: "4.2 bar", notes: "No oil leaks detected" },
      { id: "dg_exhaust_temp", label: "Exhaust temperature and smoke emissions check", checked: true, notes: "Clear exhaust observed on 15-min trial run" }
    ],
    summary: {
      totalItems: 5,
      passedItems: 5,
      failedItems: 0,
      hasDefects: false
    }
  },
  {
    id: "sub-2",
    submissionNumber: "CHK-2026-FP-0204",
    module: "fire",
    moduleName: "Fire Protection Systems",
    subModuleId: "hydrants",
    subModuleName: "Fire Hydrants & Standpipes",
    frequency: "daily",
    siteId: "BLR-CAMPUS",
    siteName: "Bangalore Tech Campus",
    building: "Tower A - Innovation Hub",
    locationArea: "Perimeter Hydrant Ring H-04",
    submittedBy: "Kenji Tanaka",
    submittedByRole: "technician",
    submittedAt: "2026-08-16 09:15",
    status: "approved",
    reviewedBy: "Col. Rajesh Verma",
    reviewedByRole: "fire-safety-manager",
    reviewedAt: "2026-08-16 10:00",
    reviewNotes: "Hydrant static and running pressure verified per NBC Part 4 / IS 3844. Approved.",
    signature: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='40'><path d='M10 20 Q 30 5 50 20 T 90 20' stroke='black' fill='transparent'/></svg>",
    items: [
      { id: "hydrant_physical_condition", label: "Check physical condition of fire hydrant post and valve", checked: true, notes: "No physical obstructions" },
      { id: "hydrant_water_pressure", label: "Verify static water pressure (min 3.5 bar)", checked: true, value: "5.8 bar", notes: "Pressure gauge verified" },
      { id: "hydrant_hose_box", label: "Check hose box, standard canvas hoses (2x15m), and branch pipe", checked: true, notes: "Hoses dry, rolled properly" },
      { id: "hydrant_valve_operation", label: "Check wheel valve lubrication and free rotation", checked: true, notes: "Turned 3 full cycles smoothly" }
    ],
    summary: {
      totalItems: 4,
      passedItems: 4,
      failedItems: 0,
      hasDefects: false
    }
  },
  {
    id: "sub-3",
    submissionNumber: "CHK-2026-HV-0301",
    module: "hvac",
    moduleName: "HVAC Systems",
    subModuleId: "chillers",
    subModuleName: "Chillers & Refrigeration Compressors",
    frequency: "daily",
    siteId: "BLR-CAMPUS",
    siteName: "Bangalore Tech Campus",
    building: "Central Utility Complex",
    locationArea: "Chiller Plant Room - Plant #2",
    submittedBy: "Kenji Tanaka",
    submittedByRole: "technician",
    submittedAt: "2026-08-16 10:45",
    status: "pending_review",
    signature: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='40'><path d='M10 20 Q 30 5 50 20 T 90 20' stroke='black' fill='transparent'/></svg>",
    items: [
      { id: "chiller_chilled_water_temp", label: "Chilled water supply & return temperature", checked: true, value: "7.2 C / 12.1 C", notes: "Delta T within design envelope" },
      { id: "chiller_condenser_water_temp", label: "Condenser water entering & leaving temperature", checked: true, value: "30.5 C / 35.0 C", notes: "Cooling tower operational" },
      { id: "chiller_compressor_oil_level", label: "Refrigerant compressor oil level & sight glass", checked: true, notes: "Level at 65% mark" },
      { id: "chiller_vibration_noise", label: "Check for unusual compressor vibration or cavitation noise", checked: true, notes: "Normal acoustic levels" }
    ],
    summary: {
      totalItems: 4,
      passedItems: 4,
      failedItems: 0,
      hasDefects: false
    }
  },
  {
    id: "sub-4",
    submissionNumber: "CHK-2026-SC-0402",
    module: "security",
    moduleName: "Security & Surveillance",
    subModuleId: "accessControl",
    subModuleName: "Access Control & Perimeter Checks",
    frequency: "daily",
    siteId: "MUM-PLANT",
    siteName: "Mumbai Manufacturing Plant",
    building: "Admin & Safety HQ",
    locationArea: "Main Entry Gate 3 & Chemical Bay",
    submittedBy: "Kenji Tanaka",
    submittedByRole: "technician",
    submittedAt: "2026-08-15 17:20",
    status: "flagged_defect",
    reviewedBy: "Ananya Iyer",
    reviewedByRole: "ehs-manager",
    reviewedAt: "2026-08-15 18:30",
    reviewNotes: "Defect logged for Gate 3 boom barrier optical sensor. Work order assigned to security vendor.",
    signature: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='40'><path d='M10 20 Q 30 5 50 20 T 90 20' stroke='black' fill='transparent'/></svg>",
    items: [
      { id: "sec_turnstiles", label: "RFID Boom barrier and pedestrian turnstiles functionality", checked: false, notes: "Gate 3 boom barrier sensor intermittent" },
      { id: "sec_cctv_feeds", label: "Verify all perimeter CCTV cameras live on NVR console", checked: true, notes: "32/32 cameras streaming" },
      { id: "sec_emergency_doors", label: "Check emergency panic bars and magnetic door release interlocks", checked: true, notes: "Tested successfully" },
      { id: "sec_visitor_log", label: "Verify visitor badge printing and vehicle registration compliance", checked: true, notes: "All visitors accounted for" }
    ],
    summary: {
      totalItems: 4,
      passedItems: 3,
      failedItems: 1,
      hasDefects: true,
      defectSummary: "Gate 3 boom barrier optical sensor failure"
    }
  },
  {
    id: "sub-5",
    submissionNumber: "CHK-2026-HK-0501",
    module: "housekeeping",
    moduleName: "Housekeeping & Facility Hygiene",
    subModuleId: "washrooms",
    subModuleName: "Washroom Hygiene & Sanitization",
    frequency: "daily",
    siteId: "BLR-CAMPUS",
    siteName: "Bangalore Tech Campus",
    building: "Tower A - Innovation Hub",
    locationArea: "Floors 1 to 4 Restrooms",
    submittedBy: "Kenji Tanaka",
    submittedByRole: "technician",
    submittedAt: "2026-08-16 07:45",
    status: "approved",
    reviewedBy: "Ananya Iyer",
    reviewedByRole: "ehs-manager",
    reviewedAt: "2026-08-16 08:30",
    reviewNotes: "Sanitization completed with hospital-grade disinfectant. Air fresheners and consumables restocked.",
    signature: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='40'><path d='M10 20 Q 30 5 50 20 T 90 20' stroke='black' fill='transparent'/></svg>",
    items: [
      { id: "hk_cleaning_sanitizing", label: "Deep cleaning and disinfecting of sanitary fittings and surfaces", checked: true, notes: "All 8 washrooms sanitized" },
      { id: "hk_consumables_replenish", label: "Check hand soap, paper towels, and tissue dispensers", checked: true, notes: "100% replenished" },
      { id: "hk_exhaust_ventilation", label: "Verify exhaust fan operation and ambient odor control", checked: true, notes: "Exhaust fans working" },
      { id: "hk_drainage_plumbing", label: "Check for floor drain clogs or water tap dripping", checked: true, notes: "No leaks found" }
    ],
    summary: {
      totalItems: 4,
      passedItems: 4,
      failedItems: 0,
      hasDefects: false
    }
  },
  {
    id: "sub-6",
    submissionNumber: "CHK-2026-UT-0601",
    module: "utilities",
    moduleName: "Utilities & Parking",
    subModuleId: "waterTanks",
    subModuleName: "Domestic & Fire Water Storage Tanks",
    frequency: "daily",
    siteId: "BLR-CAMPUS",
    siteName: "Bangalore Tech Campus",
    building: "Central Utility Complex",
    locationArea: "Underground Reservoir & Overhead Tanks",
    submittedBy: "Kenji Tanaka",
    submittedByRole: "technician",
    submittedAt: "2026-08-16 09:40",
    status: "approved",
    reviewedBy: "Vikram Sharma",
    reviewedByRole: "admin",
    reviewedAt: "2026-08-16 10:15",
    reviewNotes: "Water storage reserves at 92%. Chlorination and TDS levels verified within potable limits.",
    signature: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='40'><path d='M10 20 Q 30 5 50 20 T 90 20' stroke='black' fill='transparent'/></svg>",
    items: [
      { id: "ut_raw_water_level", label: "Check Raw water storage reservoir level (> 80%)", checked: true, value: "92%", notes: "Level healthy" },
      { id: "ut_treated_water_tds", label: "Inspect Treated water TDS and residual chlorine", checked: true, value: "140 ppm / 0.5 ppm", notes: "Within WHO/BIS limits" },
      { id: "ut_hydro_pneumatic_pumps", label: "Hydro-pneumatic booster pump auto-sequencing test", checked: true, notes: "Lead and lag pumps operational" },
      { id: "ut_tank_lids_security", label: "Inspect manhole covers, air vents, and rodent mesh", checked: true, notes: "All seals intact" }
    ],
    summary: {
      totalItems: 4,
      passedItems: 4,
      failedItems: 0,
      hasDefects: false
    }
  },
  {
    id: "sub-7",
    submissionNumber: "CHK-2026-AD-0701",
    module: "admin",
    moduleName: "General Administration",
    subModuleId: "visitor",
    subModuleName: "Visitor Management & Lobby Audit",
    frequency: "daily",
    siteId: "BLR-CAMPUS",
    siteName: "Bangalore Tech Campus",
    building: "Tower A - Innovation Hub",
    locationArea: "Main Reception Lobby",
    submittedBy: "Kenji Tanaka",
    submittedByRole: "technician",
    submittedAt: "2026-08-16 08:00",
    status: "approved",
    reviewedBy: "Vikram Sharma",
    reviewedByRole: "admin",
    reviewedAt: "2026-08-16 08:45",
    reviewNotes: "Digital sign-in iPad kiosks calibrated. Visitor badges stock verified.",
    signature: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='40'><path d='M10 20 Q 30 5 50 20 T 90 20' stroke='black' fill='transparent'/></svg>",
    items: [
      { id: "adm_visitor_kiosk", label: "Check digital visitor kiosk and badge printer supplies", checked: true, notes: "Printer ribbon replaced" },
      { id: "adm_nda_agreement", label: "Verify visitor NDA / Safety briefing acceptance logs", checked: true, notes: "100% compliance" },
      { id: "adm_escort_compliance", label: "Audit host escort sign-offs for restricted server room visits", checked: true, notes: "All escorts logged" }
    ],
    summary: {
      totalItems: 3,
      passedItems: 3,
      failedItems: 0,
      hasDefects: false
    }
  }
];

const LOCAL_STORAGE_KEY = "exinspectpro_local_store_v2";

interface StoreState {
  assets: Asset[];
  inspections: Inspection[];
  maintenance: MaintenanceRecord[];
  hydroTests: HydroTestRecord[];
  certificates: CertificateRecord[];
  facilitySubmissions: FacilityChecklistSubmission[];
  notifications: Alert[];
  auditLogs: AuditLogEntry[];
  sites: SiteLocation[];
  selectedSite: string;
  activeJurisdictionId?: string;
  jurisdictions?: JurisdictionRule[];
  liveStandardsSync?: LiveStandardsSyncResult | null;
  isOffline: boolean;
  offlineQueueCount: number;
}

const getInitialStore = (): StoreState => {
  if (typeof window === "undefined") {
    return {
      assets: INITIAL_ASSETS,
      inspections: INITIAL_INSPECTIONS,
      maintenance: INITIAL_MAINTENANCE,
      hydroTests: INITIAL_HYDRO_TESTS,
      certificates: INITIAL_CERTIFICATES,
      facilitySubmissions: INITIAL_FACILITY_SUBMISSIONS,
      notifications: INITIAL_NOTIFICATIONS,
      auditLogs: INITIAL_AUDIT_LOGS,
      sites: INITIAL_SITES,
      selectedSite: "ALL",
      activeJurisdictionId: "IND-KA-BLR",
      jurisdictions: GLOBAL_JURISDICTIONS,
      liveStandardsSync: null,
      isOffline: false,
      offlineQueueCount: 0
    };
  }

  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...parsed,
        sites: INITIAL_SITES,
        activeJurisdictionId: parsed.activeJurisdictionId || "IND-KA-BLR",
        jurisdictions: GLOBAL_JURISDICTIONS,
        facilitySubmissions: (parsed.facilitySubmissions && parsed.facilitySubmissions.length > 0) 
          ? parsed.facilitySubmissions 
          : INITIAL_FACILITY_SUBMISSIONS
      };
    }
  } catch (e) {
    console.error("Failed to load local store:", e);
  }

  return {
    assets: INITIAL_ASSETS,
    inspections: INITIAL_INSPECTIONS,
    maintenance: INITIAL_MAINTENANCE,
    hydroTests: INITIAL_HYDRO_TESTS,
    certificates: INITIAL_CERTIFICATES,
    facilitySubmissions: INITIAL_FACILITY_SUBMISSIONS,
    notifications: INITIAL_NOTIFICATIONS,
    auditLogs: INITIAL_AUDIT_LOGS,
    sites: INITIAL_SITES,
    selectedSite: "ALL",
    activeJurisdictionId: "IND-KA-BLR",
    jurisdictions: GLOBAL_JURISDICTIONS,
    liveStandardsSync: null,
    isOffline: false,
    offlineQueueCount: 0
  };
};

let storeListeners: Array<() => void> = [];
let globalStoreState: StoreState = getInitialStore();

function notifyListeners() {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(globalStoreState));
    } catch (e) {
      console.error("Failed to save local store to localStorage:", e);
    }
  }
  storeListeners.forEach(listener => listener());
}

export function useLocalStore() {
  const [state, setState] = useState<StoreState>(globalStoreState);

  useEffect(() => {
    const listener = () => setState({ ...globalStoreState });
    storeListeners.push(listener);
    return () => {
      storeListeners = storeListeners.filter(l => l !== listener);
    };
  }, []);

  // --- CRUD ACTIONS ---

  const addAsset = (asset: Omit<Asset, "id" | "lifecycle" | "photos"> & { photos?: any[] }, currentUser: string = "Vikram Sharma", currentRole: string = "Admin") => {
    const id = `asset-${Date.now()}`;
    const newAsset: Asset = {
      ...asset,
      id,
      lifecycle: [
        {
          id: `lc-${Date.now()}`,
          timestamp: new Date().toISOString().replace("T", " ").substring(0, 16),
          type: "commissioned",
          title: "Asset Registered in System",
          description: `Commissioned at ${asset.location.siteName}, ${asset.location.building}`,
          performedBy: currentUser,
          performedByRole: currentRole
        }
      ],
      photos: asset.photos || []
    };

    const auditEntry: AuditLogEntry = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString().replace("T", " ").substring(0, 16),
      userName: currentUser,
      userRole: currentRole,
      action: "CREATE_ASSET",
      entityType: "asset",
      entityId: newAsset.uniqueAssetId || id,
      details: `Created new fire extinguisher ${newAsset.name} (${newAsset.assetTag})`
    };

    globalStoreState = {
      ...globalStoreState,
      assets: [newAsset, ...globalStoreState.assets],
      auditLogs: [auditEntry, ...globalStoreState.auditLogs]
    };
    notifyListeners();
    return newAsset;
  };

  const updateAsset = (id: string, updates: Partial<Asset>, currentUser: string = "Vikram Sharma", currentRole: string = "Admin") => {
    globalStoreState = {
      ...globalStoreState,
      assets: globalStoreState.assets.map(a => a.id === id ? { ...a, ...updates } : a),
      auditLogs: [
        {
          id: `aud-${Date.now()}`,
          timestamp: new Date().toISOString().replace("T", " ").substring(0, 16),
          userName: currentUser,
          userRole: currentRole,
          action: "UPDATE_ASSET",
          entityType: "asset",
          entityId: id,
          details: `Updated asset specifications and status.`
        },
        ...globalStoreState.auditLogs
      ]
    };
    notifyListeners();
  };

  const addInspection = (inspection: Omit<Inspection, "id" | "inspectionNumber" | "createdAt">, currentUser: string = "Kenji Tanaka", currentRole: string = "Technician") => {
    const id = `ins-${Date.now()}`;
    const inspectionNumber = `INS-2026-${String(globalStoreState.inspections.length + 1).padStart(4, "0")}`;
    const now = new Date().toISOString().replace("T", " ").substring(0, 16);

    const newInspection: Inspection = {
      ...inspection,
      id,
      inspectionNumber,
      createdAt: now,
      completedAt: now,
      submittedAt: inspection.status === "submitted" ? now : undefined,
    };

    // Also update asset lastInspectedAt and nextInspectionDue
    const nextDue = new Date();
    nextDue.setMonth(nextDue.getMonth() + 1);
    const nextDueStr = nextDue.toISOString().split("T")[0];

    const updatedAssets = globalStoreState.assets.map(a => {
      if (a.id === inspection.assetId) {
        return {
          ...a,
          lastInspectedAt: now.split(" ")[0],
          nextInspectionDue: nextDueStr,
          status: (inspection.result === "pass" ? "active" : "needs_inspection") as any,
          lifecycle: [
            {
              id: `lc-${Date.now()}`,
              timestamp: now,
              type: "inspected" as const,
              title: `Inspection ${inspectionNumber} (${inspection.result.toUpperCase()})`,
              description: inspection.checklist.observationNotes || "11-point inspection completed.",
              performedBy: currentUser,
              performedByRole: currentRole,
              referenceId: inspectionNumber
            },
            ...a.lifecycle
          ]
        };
      }
      return a;
    });

    const newAudit: AuditLogEntry = {
      id: `aud-${Date.now()}`,
      timestamp: now,
      userName: currentUser,
      userRole: currentRole,
      action: inspection.status === "submitted" ? "SUBMIT_INSPECTION" : "SAVE_DRAFT_INSPECTION",
      entityType: "inspection",
      entityId: inspectionNumber,
      details: `${inspection.status === "submitted" ? "Submitted" : "Saved draft"} monthly inspection for ${inspection.assetTag}`
    };

    // If submitted, notify fire safety manager
    let newNotifications = globalStoreState.notifications;
    if (inspection.status === "submitted") {
      newNotifications = [
        {
          id: `notif-${Date.now()}`,
          title: "New Inspection Approval Needed",
          message: `Inspection ${inspectionNumber} for ${inspection.assetTag} submitted by ${currentUser}.`,
          severity: inspection.result === "pass" ? "medium" : "critical",
          assetCode: inspection.assetTag,
          status: "open",
          type: "approval_required",
          link: "/inspections",
          timestamp: now,
          read: false
        },
        ...newNotifications
      ];
    }

    globalStoreState = {
      ...globalStoreState,
      inspections: [newInspection, ...globalStoreState.inspections],
      assets: updatedAssets,
      auditLogs: [newAudit, ...globalStoreState.auditLogs],
      notifications: newNotifications
    };
    notifyListeners();
    return newInspection;
  };

  const approveInspection = (
    inspectionId: string, 
    managerName: string = "Col. Rajesh Verma", 
    managerSignature: string = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='40'><path d='M10 35 Q50 5 80 30 T115 20' stroke='darkred' fill='none' stroke-width='2'/></svg>",
    managerNotes: string = "Approved. Complies with BIS IS 2190 standards."
  ) => {
    const now = new Date().toISOString().replace("T", " ").substring(0, 16);
    let targetInspection: Inspection | undefined;

    const updatedInspections = globalStoreState.inspections.map(ins => {
      if (ins.id === inspectionId) {
        targetInspection = {
          ...ins,
          status: "approved" as const,
          approvedAt: now,
          managerName,
          managerSignature,
          managerSignedAt: now,
          managerNotes,
          certificateGenerated: true
        };
        return targetInspection;
      }
      return ins;
    });

    if (!targetInspection) return;

    // Create Certificate automatically
    const certNumber = `CERT-BIS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const nextExp = new Date();
    nextExp.setMonth(nextExp.getMonth() + 1);

    const newCert: CertificateRecord = {
      id: `cert-${Date.now()}`,
      certificateNumber: certNumber,
      type: "monthly_inspection",
      assetId: targetInspection.assetId,
      assetTag: targetInspection.assetTag,
      assetName: targetInspection.assetName,
      site: targetInspection.site,
      building: targetInspection.building,
      issueDate: now.split(" ")[0],
      expiryDate: nextExp.toISOString().split("T")[0],
      referenceRecordId: targetInspection.inspectionNumber,
      qrVerificationUrl: `https://exinspect.pro/verify/${certNumber}`,
      issuedBy: targetInspection.technicianName,
      approvedBy: managerName,
      companyName: "Ex-INSPECT Pro Global Safety Systems",
      complianceStandard: "BIS IS 2190:2010 / IS 15683",
      technicianSignature: targetInspection.technicianSignature,
      managerSignature
    };

    const newAudit: AuditLogEntry = {
      id: `aud-${Date.now()}`,
      timestamp: now,
      userName: managerName,
      userRole: "Fire Safety Manager",
      action: "APPROVE_INSPECTION",
      entityType: "inspection",
      entityId: targetInspection.inspectionNumber,
      details: `Approved inspection ${targetInspection.inspectionNumber}. Issued Certificate ${certNumber}.`
    };

    globalStoreState = {
      ...globalStoreState,
      inspections: updatedInspections,
      certificates: [newCert, ...globalStoreState.certificates],
      auditLogs: [newAudit, ...globalStoreState.auditLogs]
    };
    notifyListeners();
  };

  const addMaintenance = (record: Omit<MaintenanceRecord, "id" | "workOrderNumber">, currentUser: string = "Col. Rajesh Verma", currentRole: string = "Fire Safety Manager") => {
    const id = `maint-${Date.now()}`;
    const workOrderNumber = `WO-2026-${String(globalStoreState.maintenance.length + 1).padStart(3, "0")}`;
    const now = new Date().toISOString().replace("T", " ").substring(0, 16);

    const newRecord: MaintenanceRecord = {
      ...record,
      id,
      workOrderNumber
    };

    const newAudit: AuditLogEntry = {
      id: `aud-${Date.now()}`,
      timestamp: now,
      userName: currentUser,
      userRole: currentRole,
      action: "CREATE_MAINTENANCE_ORDER",
      entityType: "maintenance",
      entityId: workOrderNumber,
      details: `Created maintenance order ${workOrderNumber} (${record.serviceType}) for ${record.assetTag}`
    };

    // Update asset status to under_maintenance
    const updatedAssets = globalStoreState.assets.map(a => {
      if (a.id === record.assetId) {
        return {
          ...a,
          status: "under_maintenance" as const,
          lifecycle: [
            {
              id: `lc-${Date.now()}`,
              timestamp: now,
              type: "maintenance" as const,
              title: `Maintenance Initiated (${workOrderNumber})`,
              description: `Assigned to ${record.vendorName} (${record.technicianAssigned})`,
              performedBy: currentUser,
              performedByRole: currentRole,
              referenceId: workOrderNumber
            },
            ...a.lifecycle
          ]
        };
      }
      return a;
    });

    globalStoreState = {
      ...globalStoreState,
      maintenance: [newRecord, ...globalStoreState.maintenance],
      assets: updatedAssets,
      auditLogs: [newAudit, ...globalStoreState.auditLogs]
    };
    notifyListeners();
    return newRecord;
  };

  const updateMaintenanceStage = (
    orderId: string, 
    stage: MaintenanceRecord["workflowStage"],
    updates?: Partial<MaintenanceRecord>,
    currentUser: string = "Col. Rajesh Verma",
    currentRole: string = "Fire Safety Manager"
  ) => {
    const now = new Date().toISOString().replace("T", " ").substring(0, 16);
    let targetWO: MaintenanceRecord | undefined;

    const updatedMaint = globalStoreState.maintenance.map(m => {
      if (m.id === orderId) {
        targetWO = {
          ...m,
          ...updates,
          workflowStage: stage,
          closedAt: stage === "closed" ? now : m.closedAt,
          completionDate: stage === "completed" ? now.split(" ")[0] : m.completionDate
        };
        return targetWO;
      }
      return m;
    });

    if (!targetWO) return;

    let updatedAssets = globalStoreState.assets;
    if (stage === "closed" || stage === "approved") {
      const nextDue = new Date();
      nextDue.setFullYear(nextDue.getFullYear() + 1);

      updatedAssets = globalStoreState.assets.map(a => {
        if (a.id === targetWO?.assetId) {
          return {
            ...a,
            status: "active" as const,
            lastMaintenanceAt: now.split(" ")[0],
            nextMaintenanceDue: nextDue.toISOString().split("T")[0]
          };
        }
        return a;
      });
    }

    const newAudit: AuditLogEntry = {
      id: `aud-${Date.now()}`,
      timestamp: now,
      userName: currentUser,
      userRole: currentRole,
      action: `MAINTENANCE_${stage.toUpperCase()}`,
      entityType: "maintenance",
      entityId: targetWO.workOrderNumber,
      details: `Advanced Work Order ${targetWO.workOrderNumber} to stage "${stage}".`
    };

    globalStoreState = {
      ...globalStoreState,
      maintenance: updatedMaint,
      assets: updatedAssets,
      auditLogs: [newAudit, ...globalStoreState.auditLogs]
    };
    notifyListeners();
  };

  const addHydroTest = (record: Omit<HydroTestRecord, "id" | "testId">, currentUser: string = "Kenji Tanaka", currentRole: string = "Technician") => {
    const id = `hydro-${Date.now()}`;
    const testId = `HT-2026-${String(globalStoreState.hydroTests.length + 1).padStart(4, "0")}`;
    const now = new Date().toISOString().replace("T", " ").substring(0, 16);

    const newTest: HydroTestRecord = {
      ...record,
      id,
      testId
    };

    const updatedAssets = globalStoreState.assets.map(a => {
      if (a.id === record.assetId) {
        return {
          ...a,
          lastHydroTestAt: record.testDate,
          nextHydroTestDue: record.nextHydroDue,
          status: (record.result === "pass" ? "active" : "condemned") as any,
          lifecycle: [
            {
              id: `lc-${Date.now()}`,
              timestamp: now,
              type: "hydro_tested" as const,
              title: `Hydrostatic Test ${testId} (${record.result.toUpperCase()})`,
              description: `Tested at ${record.testPressureBar} bar. Inspector: ${record.certifiedInspector}`,
              performedBy: currentUser,
              performedByRole: currentRole,
              referenceId: testId
            },
            ...a.lifecycle
          ]
        };
      }
      return a;
    });

    const newAudit: AuditLogEntry = {
      id: `aud-${Date.now()}`,
      timestamp: now,
      userName: currentUser,
      userRole: currentRole,
      action: "LOG_HYDRO_TEST",
      entityType: "hydro_test",
      entityId: testId,
      details: `Logged hydrostatic test ${testId} for ${record.assetTag} (${record.result.toUpperCase()})`
    };

    globalStoreState = {
      ...globalStoreState,
      hydroTests: [newTest, ...globalStoreState.hydroTests],
      assets: updatedAssets,
      auditLogs: [newAudit, ...globalStoreState.auditLogs]
    };
    notifyListeners();
    return newTest;
  };

  const submitFacilityChecklist = (
    submission: Omit<FacilityChecklistSubmission, "id" | "submissionNumber" | "submittedAt" | "status"> & {
      status?: SubmissionStatus;
    },
    currentUser: string = "Kenji Tanaka",
    currentRole: string = "technician"
  ): FacilityChecklistSubmission => {
    const id = `sub-${Date.now()}`;
    const seq = Math.floor(1000 + Math.random() * 9000);
    const modCode = submission.module.substring(0, 2).toUpperCase();
    const submissionNumber = `CHK-2026-${modCode}-${seq}`;
    const timestamp = new Date().toISOString().replace("T", " ").substring(0, 16);

    const newSubmission: FacilityChecklistSubmission = {
      ...submission,
      id,
      submissionNumber,
      submittedAt: timestamp,
      submittedBy: submission.submittedBy || currentUser,
      submittedByRole: submission.submittedByRole || currentRole,
      status: submission.status || (submission.summary.hasDefects ? "flagged_defect" : "pending_review")
    };

    const newAudit: AuditLogEntry = {
      id: `aud-${Date.now()}`,
      timestamp,
      userName: currentUser,
      userRole: currentRole,
      action: "SUBMIT_FACILITY_CHECKLIST",
      entityType: "inspection",
      entityId: submissionNumber,
      details: `Submitted ${newSubmission.subModuleName} (${newSubmission.frequency.toUpperCase()}) with ${newSubmission.summary.passedItems}/${newSubmission.summary.totalItems} items passed.`
    };

    // If defect flagged, also add a high-priority notification
    const newNotifications = [...globalStoreState.notifications];
    if (newSubmission.summary.hasDefects) {
      newNotifications.unshift({
        id: `notif-${Date.now()}`,
        title: `Facility Defect Logged: ${newSubmission.subModuleName}`,
        message: `${newSubmission.submittedBy} logged a defect during ${newSubmission.frequency} inspection at ${newSubmission.building}: ${newSubmission.summary.defectSummary || 'Checklist failed item'}`,
        severity: "high",
        assetCode: newSubmission.submissionNumber,
        status: "open",
        type: "critical_finding",
        link: `/?tab=${newSubmission.module}`,
        timestamp,
        read: false
      });
    }

    globalStoreState = {
      ...globalStoreState,
      facilitySubmissions: [newSubmission, ...globalStoreState.facilitySubmissions],
      notifications: newNotifications,
      auditLogs: [newAudit, ...globalStoreState.auditLogs]
    };
    notifyListeners();
    return newSubmission;
  };

  const reviewFacilityChecklist = (
    submissionId: string,
    status: SubmissionStatus,
    reviewNotes: string = "",
    reviewerName: string = "Vikram Sharma",
    reviewerRole: string = "admin"
  ) => {
    const timestamp = new Date().toISOString().replace("T", " ").substring(0, 16);
    
    let targetSub: FacilityChecklistSubmission | undefined;
    const updatedSubmissions = globalStoreState.facilitySubmissions.map(sub => {
      if (sub.id === submissionId) {
        targetSub = sub;
        return {
          ...sub,
          status,
          reviewNotes: reviewNotes || sub.reviewNotes,
          reviewedBy: reviewerName,
          reviewedByRole: reviewerRole,
          reviewedAt: timestamp
        };
      }
      return sub;
    });

    const newAudit: AuditLogEntry = {
      id: `aud-${Date.now()}`,
      timestamp,
      userName: reviewerName,
      userRole: reviewerRole,
      action: status === "approved" ? "APPROVE_FACILITY_CHECKLIST" : "REVIEW_FACILITY_CHECKLIST",
      entityType: "inspection",
      entityId: targetSub?.submissionNumber || submissionId,
      details: `${reviewerName} (${reviewerRole}) marked submission ${targetSub?.submissionNumber} as ${status.toUpperCase()}. Notes: ${reviewNotes || 'N/A'}`
    };

    globalStoreState = {
      ...globalStoreState,
      facilitySubmissions: updatedSubmissions,
      auditLogs: [newAudit, ...globalStoreState.auditLogs]
    };
    notifyListeners();
  };

  const deleteFacilityChecklist = (submissionId: string, currentUser: string = "Vikram Sharma", currentRole: string = "admin") => {
    const timestamp = new Date().toISOString().replace("T", " ").substring(0, 16);
    const subToDelete = globalStoreState.facilitySubmissions.find(s => s.id === submissionId);
    
    const newAudit: AuditLogEntry = {
      id: `aud-${Date.now()}`,
      timestamp,
      userName: currentUser,
      userRole: currentRole,
      action: "DELETE_FACILITY_SUBMISSION",
      entityType: "inspection",
      entityId: subToDelete?.submissionNumber || submissionId,
      details: `Removed checklist record ${subToDelete?.submissionNumber}`
    };

    globalStoreState = {
      ...globalStoreState,
      facilitySubmissions: globalStoreState.facilitySubmissions.filter(s => s.id !== submissionId),
      auditLogs: [newAudit, ...globalStoreState.auditLogs]
    };
    notifyListeners();
  };

  const setSelectedSite = (siteId: string) => {
    let newJurisdictionId = globalStoreState.activeJurisdictionId;
    if (siteId !== "ALL") {
      const targetSite = globalStoreState.sites.find(s => s.id === siteId);
      if (targetSite && targetSite.jurisdictionId) {
        newJurisdictionId = targetSite.jurisdictionId;
      }
    }
    globalStoreState = {
      ...globalStoreState,
      selectedSite: siteId,
      activeJurisdictionId: newJurisdictionId
    };
    notifyListeners();
  };

  const setActiveJurisdictionId = (jurisdictionId: string) => {
    globalStoreState = {
      ...globalStoreState,
      activeJurisdictionId: jurisdictionId
    };
    notifyListeners();
  };

  const syncLiveStandards = (jurisdictionId?: string): LiveStandardsSyncResult => {
    const targetId = jurisdictionId || globalStoreState.activeJurisdictionId || "IND-KA-BLR";
    const jRule = getJurisdictionById(targetId);
    const timestamp = new Date().toISOString().replace("T", " ").substring(0, 19);

    const result: LiveStandardsSyncResult = {
      jurisdictionId: targetId,
      jurisdictionName: jRule.name,
      countryCode: jRule.countryCode,
      syncedAt: timestamp,
      latestEdition: jRule.currentEdition,
      amendmentNumber: `Amdt-${new Date().getFullYear()}.${Math.floor(1 + Math.random() * 4)}`,
      regulatoryBulletin: `Official Standards Intelligence Feed verified against ${jRule.ahj.name} Gazette & ${jRule.primaryStandardCode}. All mandatory retrofits and inspection frequencies synchronized.`,
      rulesAppliedCount: jRule.clauses.length,
      complianceDeltaPercent: 100,
      status: "synced"
    };

    const newAudit: AuditLogEntry = {
      id: `aud-${Date.now()}`,
      timestamp,
      userName: "System Compliance Engine",
      userRole: "system",
      action: "SYNC_LIVE_STANDARDS",
      entityType: "settings",
      entityId: targetId,
      details: `Fetched live standard directives for ${jRule.name} (${jRule.primaryStandardCode}). Applied ${jRule.clauses.length} statutory clauses.`
    };

    globalStoreState = {
      ...globalStoreState,
      liveStandardsSync: result,
      auditLogs: [newAudit, ...globalStoreState.auditLogs]
    };
    notifyListeners();
    return result;
  };

  const toggleOfflineMode = () => {
    globalStoreState = {
      ...globalStoreState,
      isOffline: !globalStoreState.isOffline,
      offlineQueueCount: !globalStoreState.isOffline ? 2 : 0
    };
    notifyListeners();
  };

  const markNotificationRead = (notifId: string) => {
    globalStoreState = {
      ...globalStoreState,
      notifications: globalStoreState.notifications.map(n => n.id === notifId ? { ...n, read: true } : n)
    };
    notifyListeners();
  };

  const resetToDemoDefaults = () => {
    globalStoreState = {
      assets: INITIAL_ASSETS,
      inspections: INITIAL_INSPECTIONS,
      maintenance: INITIAL_MAINTENANCE,
      hydroTests: INITIAL_HYDRO_TESTS,
      certificates: INITIAL_CERTIFICATES,
      facilitySubmissions: INITIAL_FACILITY_SUBMISSIONS,
      notifications: INITIAL_NOTIFICATIONS,
      auditLogs: INITIAL_AUDIT_LOGS,
      sites: INITIAL_SITES,
      selectedSite: "ALL",
      activeJurisdictionId: "IND-KA-BLR",
      jurisdictions: GLOBAL_JURISDICTIONS,
      liveStandardsSync: null,
      isOffline: false,
      offlineQueueCount: 0
    };
    notifyListeners();
  };

  // Filtered lists based on selectedSite
  const filteredAssets = state.selectedSite === "ALL" 
    ? state.assets 
    : state.assets.filter(a => a.location.siteId === state.selectedSite);

  const filteredInspections = state.selectedSite === "ALL" 
    ? state.inspections 
    : state.inspections.filter(i => i.site === state.selectedSite);

  const filteredMaintenance = state.selectedSite === "ALL" 
    ? state.maintenance 
    : state.maintenance.filter(m => m.site === state.selectedSite);

  const filteredHydroTests = state.selectedSite === "ALL" 
    ? state.hydroTests 
    : state.hydroTests.filter(h => h.site === state.selectedSite);

  const filteredFacilitySubmissions = state.selectedSite === "ALL"
    ? state.facilitySubmissions
    : state.facilitySubmissions.filter(s => s.siteId === state.selectedSite);

  // Active Jurisdiction Rule
  const activeJurisdiction: JurisdictionRule = getJurisdictionById(
    state.activeJurisdictionId || "IND-KA-BLR"
  );

  const addJurisdiction = (newJ: JurisdictionRule, currentUser: string = "Vikram Sharma", currentRole: string = "Admin") => {
    const list = globalStoreState.jurisdictions || GLOBAL_JURISDICTIONS;
    const updated = [...list.filter(j => j.id !== newJ.id), newJ];
    const auditEntry: AuditLogEntry = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString().replace("T", " ").substring(0, 16),
      userName: currentUser,
      userRole: currentRole,
      action: "CREATE_ASSET",
      entityType: "settings",
      entityId: newJ.id,
      details: `Onboarded new country/jurisdiction ${newJ.country} (${newJ.provinceOrState}) under AHJ ${newJ.ahj.code}.`
    };
    globalStoreState = {
      ...globalStoreState,
      jurisdictions: updated,
      auditLogs: [auditEntry, ...globalStoreState.auditLogs]
    };
    notifyListeners();
    return newJ;
  };

  const addSite = (newSite: SiteLocation, currentUser: string = "Vikram Sharma", currentRole: string = "Admin") => {
    const updated = [...globalStoreState.sites.filter(s => s.id !== newSite.id), newSite];
    const auditEntry: AuditLogEntry = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString().replace("T", " ").substring(0, 16),
      userName: currentUser,
      userRole: currentRole,
      action: "CREATE_ASSET",
      entityType: "settings",
      entityId: newSite.id,
      details: `Onboarded new facility site ${newSite.name} (${newSite.code}) in ${newSite.city}, ${newSite.country}.`
    };
    globalStoreState = {
      ...globalStoreState,
      sites: updated,
      auditLogs: [auditEntry, ...globalStoreState.auditLogs]
    };
    notifyListeners();
    return newSite;
  };

  const addBuilding = (siteId: string, buildingName: string, currentUser: string = "Vikram Sharma", currentRole: string = "Admin") => {
    const updatedSites = globalStoreState.sites.map(s => {
      if (s.id === siteId && !s.buildings.includes(buildingName)) {
        return { ...s, buildings: [...s.buildings, buildingName] };
      }
      return s;
    });
    const auditEntry: AuditLogEntry = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString().replace("T", " ").substring(0, 16),
      userName: currentUser,
      userRole: currentRole,
      action: "CREATE_ASSET",
      entityType: "settings",
      entityId: siteId,
      details: `Added new building ${buildingName} to site ${siteId}.`
    };
    globalStoreState = {
      ...globalStoreState,
      sites: updatedSites,
      auditLogs: [auditEntry, ...globalStoreState.auditLogs]
    };
    notifyListeners();
  };

  return {
    ...state,
    jurisdictions: globalStoreState.jurisdictions || GLOBAL_JURISDICTIONS,
    activeJurisdiction,
    filteredAssets,
    filteredInspections,
    filteredMaintenance,
    filteredHydroTests,
    filteredFacilitySubmissions,
    addAsset,
    updateAsset,
    addInspection,
    approveInspection,
    addMaintenance,
    updateMaintenanceStage,
    addHydroTest,
    submitFacilityChecklist,
    reviewFacilityChecklist,
    deleteFacilityChecklist,
    setSelectedSite,
    setActiveJurisdictionId,
    setActiveJurisdiction: setActiveJurisdictionId,
    addJurisdiction,
    addSite,
    addBuilding,
    syncLiveStandards,
    toggleOfflineMode,
    markNotificationRead,
    resetToDemoDefaults
  };
}

