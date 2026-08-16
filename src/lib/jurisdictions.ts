import type { JurisdictionRule, AHJProfile, ComplianceClause, LiveStandardsSyncResult } from './types';

export const GLOBAL_JURISDICTIONS: JurisdictionRule[] = [
  // 1. INDIA - KARNATAKA / BANGALORE URBAN
  {
    id: "IND-KA-BLR",
    name: "India • Karnataka (Bangalore Urban)",
    country: "India",
    countryCode: "IND",
    region: "South Asia",
    provinceOrState: "Karnataka",
    countyOrDistrict: "Bangalore Urban District",
    flagEmoji: "🇮🇳",
    primaryStandardCode: "IS 2190:2010 (Rev 4)",
    primaryStandardTitle: "Selection, Installation & Maintenance of First-Aid Fire Extinguishers - Code of Practice",
    currentEdition: "IS 2190:2010 / IS 15683:2018 (Amdt 3)",
    lastAmendedDate: "2025-11-14",
    hydroTestIntervalYears: 5,
    hydroTestPressureBar: 30,
    visualInspectionFrequency: "Monthly (30 Days)",
    annualMaintenanceRequired: true,
    tamperSealRequired: true,
    barcodingMandate: true,
    officialGazetteReference: "Karnataka Fire Force Act 1964 / NBC 2016 Part 4 Cl 5.1",
    ahj: {
      id: "ahj-ksfes",
      code: "KSFES-BLR",
      name: "Karnataka State Fire & Emergency Services (KSFES)",
      jurisdictionLevel: "state",
      country: "India",
      countryCode: "IND",
      stateOrProvince: "Karnataka",
      countyOrDistrict: "Bangalore Urban",
      city: "Bengaluru",
      chiefOfficer: "Director General of Fire & Emergency Services",
      headquarters: "No. 1, Annaswamy Mudaliar Road, Bengaluru 560042",
      officialPortal: "https://ksfes.karnataka.gov.in",
      emergencyContact: "101 / 112 / +91-80-22971500",
      primaryFireCode: "KSFES Fire Safety Directive 2024 & NBC 2016",
      codeEdition: "2024.1",
      statutoryAuditCycle: "annual",
      filingRequirement: "Form-A / Form-B Fire Clearance Certificate (FCC) Annual Renewal",
      penaltyClause: "₹50,000 fine & sealing of premises under Sec 13 of KFF Act for non-compliant fire apparatus.",
      mandatoryRetrofits: [
        "BIS IS 15683 ISI marked extinguisher bodies with dual-language instructions.",
        "Color-coded monthly tamper seals with recorded serial numbers.",
        "Barcoded cylinder hydro-test date stamp recorded in Form 5 register."
      ],
      sealBadgeText: "KSFES STATUTORY ACCREDITED • BIS COMPLIANT"
    },
    clauses: [
      {
        clause: "IS 2190: Cl 12.1",
        title: "Monthly Visual Inspection Protocol",
        requirement: "Verification of accessibility, pressure gauge in green sector, tamper seal intactness, and clear nozzle.",
        status: "Compliant",
        score: "100%",
        penaltyRisk: "Low Risk",
        lastAuditedDate: "2026-08-10"
      },
      {
        clause: "IS 2190: Cl 12.2",
        title: "Annual Maintenance & Overhaul (AMC)",
        requirement: "Thorough discharge examination, internal gas cartridge check, weighing, and O-ring replacement.",
        status: "Compliant",
        score: "98%",
        penaltyRisk: "Low Risk",
        lastAuditedDate: "2026-03-15"
      },
      {
        clause: "IS 2190: Cl 12.3",
        title: "5-Year Hydrostatic Stretch Testing",
        requirement: "Pressure testing of cylinder shell at 30 bar for 2.5 minutes with water jacket permanent expansion check.",
        status: "Attention Needed",
        score: "88%",
        penaltyRisk: "Medium Risk (Schedule Pending)",
        lastAuditedDate: "2023-03-15"
      },
      {
        clause: "IS 15683: Cl 8.4",
        title: "BIS ISI Stamping & Label Legibility",
        requirement: "Permanent laser or stamped ISI certification mark, operating instructions in English and Kannada.",
        status: "Compliant",
        score: "100%",
        penaltyRisk: "Low Risk",
        lastAuditedDate: "2026-08-01"
      },
      {
        clause: "NBC 2016: Part 4 Cl 5.1",
        title: "Travel Distance & Mounting Height",
        requirement: "Max 15m travel distance to nearest extinguisher; top handle mounted at 1.0m to 1.5m from finished floor.",
        status: "Compliant",
        score: "97%",
        penaltyRisk: "Low Risk",
        lastAuditedDate: "2026-07-20"
      }
    ]
  },

  // 2. INDIA - MAHARASHTRA / MUMBAI SUBURBAN
  {
    id: "IND-MH-MUM",
    name: "India • Maharashtra (Mumbai Suburban)",
    country: "India",
    countryCode: "IND",
    region: "South Asia",
    provinceOrState: "Maharashtra",
    countyOrDistrict: "Mumbai Suburban District",
    flagEmoji: "🇮🇳",
    primaryStandardCode: "Maharashtra Fire Prevention Act 2006 / IS 2190",
    primaryStandardTitle: "Maharashtra Fire Prevention and Life Safety Measures Act & Rules",
    currentEdition: "MFP&LSM Act 2006 (Amended 2023)",
    lastAmendedDate: "2025-08-20",
    hydroTestIntervalYears: 5,
    hydroTestPressureBar: 30,
    visualInspectionFrequency: "Bi-Weekly (15 Days)",
    annualMaintenanceRequired: true,
    tamperSealRequired: true,
    barcodingMandate: true,
    officialGazetteReference: "Govt of Maharashtra Gazette No. 14 / MCGM Fire Bylaws",
    ahj: {
      id: "ahj-mfes",
      code: "MFES-MUM",
      name: "Mumbai Fire Brigade & Maharashtra Fire Services",
      jurisdictionLevel: "municipal",
      country: "India",
      countryCode: "IND",
      stateOrProvince: "Maharashtra",
      countyOrDistrict: "Mumbai Suburban",
      city: "Mumbai",
      chiefOfficer: "Chief Fire Officer, Mumbai Fire Brigade",
      headquarters: "Byculla Fire Station, Bapu Khote Marg, Mumbai 400008",
      officialPortal: "https://mahafireservice.gov.in",
      emergencyContact: "101 / +91-22-23076111",
      primaryFireCode: "Maharashtra Fire Act 2006 Form B Mandate",
      codeEdition: "2023.2",
      statutoryAuditCycle: "bi-annual",
      filingRequirement: "Mandatory Bi-Annual 'Form B' Submission by Licensed Fire Agency (Jan & July)",
      penaltyClause: "Disconnection of municipal water/power and criminal prosecution under Sec 8(2) of Maharashtra Fire Act.",
      mandatoryRetrofits: [
        "Bi-annual Form B compliance certificate by licensed fire agency.",
        "QR tagged location mapping on MCGM Building Fire Safety portal.",
        "Monthly weighing record of CO2 cartridges with max 10% tolerance."
      ],
      sealBadgeText: "MAHARASHTRA FIRE SERVICES • FORM-B AUDITED"
    },
    clauses: [
      {
        clause: "MFP Act: Sec 3(1)",
        title: "Bi-Annual Form B Certificate Verification",
        requirement: "Licensed agency audit of all active fire protection apparatus twice yearly (January & July cycles).",
        status: "Compliant",
        score: "100%",
        penaltyRisk: "Low Risk",
        lastAuditedDate: "2026-07-05"
      },
      {
        clause: "IS 2190: Cl 12.1",
        title: "Pressure & Pin Tamper Verification",
        requirement: "Check pressure indicator in operable green sector (13.5 - 17.5 bar) and metal pull pin lead-sealed.",
        status: "Compliant",
        score: "99%",
        penaltyRisk: "Low Risk",
        lastAuditedDate: "2026-08-05"
      },
      {
        clause: "IS 2190: Cl 12.3",
        title: "Hydrostatic Shell Proof Testing",
        requirement: "5-year hydrostatic test stamped on cylinder body by PESO-approved test station.",
        status: "Compliant",
        score: "95%",
        penaltyRisk: "Low Risk",
        lastAuditedDate: "2024-04-12"
      }
    ]
  },

  // 3. UNITED STATES - CALIFORNIA / SANTA CLARA COUNTY
  {
    id: "USA-CA-SCL",
    name: "United States • California (Santa Clara County / Silicon Valley)",
    country: "United States",
    countryCode: "USA",
    region: "North America",
    provinceOrState: "California",
    countyOrDistrict: "Santa Clara County",
    flagEmoji: "🇺🇸",
    primaryStandardCode: "NFPA 10 (2026 Edition) & California Fire Code (CCR Title 19)",
    primaryStandardTitle: "Standard for Portable Fire Extinguishers & Cal Fire Title 19 Public Safety Regulations",
    currentEdition: "NFPA 10:2026 Edition / 2025 California Fire Code",
    lastAmendedDate: "2026-01-01",
    hydroTestIntervalYears: 5,
    hydroTestPressureBar: 27.5,
    visualInspectionFrequency: "Monthly (30 Days)",
    annualMaintenanceRequired: true,
    tamperSealRequired: true,
    barcodingMandate: true,
    officialGazetteReference: "California Code of Regulations Title 19 Public Safety Div 1 Cl 550",
    ahj: {
      id: "ahj-calfire",
      code: "CALFIRE-SCC",
      name: "CAL FIRE / Santa Clara County Fire Department (SCCFD)",
      jurisdictionLevel: "county",
      country: "United States",
      countryCode: "USA",
      stateOrProvince: "California",
      countyOrDistrict: "Santa Clara County",
      city: "San Jose / Cupertino",
      chiefOfficer: "County Fire Marshal & Fire Chief",
      headquarters: "14700 Winchester Blvd, Los Gatos, CA 95032",
      officialPortal: "https://sccfd.org",
      emergencyContact: "911 / (408) 378-4010",
      primaryFireCode: "2025 California Fire Code (CCR Title 24 Part 9) & NFPA 10",
      codeEdition: "2025.1",
      statutoryAuditCycle: "annual",
      filingRequirement: "Annual Cal Fire State Fire Marshal (SFM) Service Tag & Electronic NFIRS filing",
      penaltyClause: "OSHA citation Class 1 Serious ($15,625 per violation) and Cal/OSHA Title 8 Section 6151 stop-work order.",
      mandatoryRetrofits: [
        "Cal Fire SFM certified monthly inspection tag signed and dated.",
        "6-year internal examination and breakdown for stored-pressure dry chemical cylinders.",
        "Electronic verification logging complying with NFPA 10 Cl 7.2.4.4."
      ],
      sealBadgeText: "CAL FIRE STATE MARSHAL CERTIFIED • NFPA 10 COMPLIANT"
    },
    clauses: [
      {
        clause: "NFPA 10: Cl 7.2.1",
        title: "Monthly Inspection Protocol (30-Day Cycle)",
        requirement: "Verify location, visibility, unobstructed access, pressure gauge in operating range, and fullness by hefting.",
        status: "Compliant",
        score: "100%",
        penaltyRisk: "Low Risk",
        lastAuditedDate: "2026-08-12"
      },
      {
        clause: "NFPA 10: Cl 7.3.1",
        title: "Annual Comprehensive Maintenance",
        requirement: "Full annual examination by certified technician with official Cal Fire SFM certification collar tag affixed.",
        status: "Compliant",
        score: "99%",
        penaltyRisk: "Low Risk",
        lastAuditedDate: "2026-02-18"
      },
      {
        clause: "NFPA 10: Cl 7.3.3",
        title: "6-Year Internal Examination Tear-Down",
        requirement: "Dry chemical extinguishers discharged and checked for internal shell corrosion and desiccant viability.",
        status: "Compliant",
        score: "96%",
        penaltyRisk: "Low Risk",
        lastAuditedDate: "2024-05-10"
      },
      {
        clause: "NFPA 10: Cl 8.3",
        title: "5-Year & 12-Year Hydrostatic Proof Test",
        requirement: "Hydrostatic testing of pressure vessels per CGA C-1 standards with metal stamped test date.",
        status: "Compliant",
        score: "94%",
        penaltyRisk: "Low Risk",
        lastAuditedDate: "2023-01-20"
      },
      {
        clause: "OSHA 1910.157",
        title: "Workplace Employee Training & Mounting Clearance",
        requirement: "Employer mandatory annual fire extinguisher training and mounting with max 4-inch projection in corridors.",
        status: "Compliant",
        score: "100%",
        penaltyRisk: "Low Risk",
        lastAuditedDate: "2026-06-15"
      }
    ]
  },

  // 4. UNITED KINGDOM - GREATER LONDON
  {
    id: "GBR-ENG-LDN",
    name: "United Kingdom • Greater London",
    country: "United Kingdom",
    countryCode: "GBR",
    region: "Europe",
    provinceOrState: "England",
    countyOrDistrict: "Greater London",
    flagEmoji: "🇬🇧",
    primaryStandardCode: "BS 5306-3:2023 / BS EN 3",
    primaryStandardTitle: "Fire extinguishing installations and equipment on premises - Commissioning and maintenance of portable fire extinguishers",
    currentEdition: "BS 5306-3:2023 & BS 5306-8:2023",
    lastAmendedDate: "2025-09-30",
    hydroTestIntervalYears: 5,
    hydroTestPressureBar: 25,
    visualInspectionFrequency: "Monthly (30 Days)",
    annualMaintenanceRequired: true,
    tamperSealRequired: true,
    barcodingMandate: true,
    officialGazetteReference: "Regulatory Reform (Fire Safety) Order 2005 (FSO) / Fire Safety Act 2021",
    ahj: {
      id: "ahj-lfb",
      code: "LFB-LDN",
      name: "London Fire Brigade (LFB) & Health and Safety Executive (HSE)",
      jurisdictionLevel: "municipal",
      country: "United Kingdom",
      countryCode: "GBR",
      stateOrProvince: "Greater London",
      countyOrDistrict: "London Borough",
      city: "London",
      chiefOfficer: "London Fire Commissioner",
      headquarters: "169 Union Street, London SE1 0LL",
      officialPortal: "https://www.london-fire.gov.uk",
      emergencyContact: "999 / 112 / +44 20 8555 1200",
      primaryFireCode: "Regulatory Reform (Fire Safety) Order 2005 & BS 5306",
      codeEdition: "2023.3",
      statutoryAuditCycle: "annual",
      filingRequirement: "Annual Fire Risk Assessment (FRA) validation and BAFE SP101 Certificate of Maintenance",
      penaltyClause: "Unlimited corporate fine & up to 2 years custodial sentence for Responsible Person under Article 32 FSO.",
      mandatoryRetrofits: [
        "BAFE SP101 Registered Technician annual inspection and maintenance collar.",
        "BS EN 3 color-coded identification band (Red body with max 10% signal color).",
        "UKCA / CE marked pressure relief valves and discharge horn anti-static grounding."
      ],
      sealBadgeText: "BAFE SP101 CERTIFIED • BS 5306-3 ACCREDITED"
    },
    clauses: [
      {
        clause: "BS 5306-3: Cl 4",
        title: "Monthly Inspection by Responsible Person",
        requirement: "Ensure extinguishers are located correctly, safety pin and indicator tamper seal unbroken, pressure normal.",
        status: "Compliant",
        score: "100%",
        penaltyRisk: "Low Risk",
        lastAuditedDate: "2026-08-08"
      },
      {
        clause: "BS 5306-3: Cl 6",
        title: "Basic Annual Service by Competent Person",
        requirement: "Full functional check, weigh test (zero >5% loss), hose test, and replacement of safety pin shear indicator.",
        status: "Compliant",
        score: "98%",
        penaltyRisk: "Low Risk",
        lastAuditedDate: "2026-04-14"
      },
      {
        clause: "BS 5306-3: Cl 7",
        title: "Extended 5-Year Service & Overhaul",
        requirement: "Discharge test, internal inspection of lining, valve overhaul, and pressure testing of shell.",
        status: "Compliant",
        score: "93%",
        penaltyRisk: "Low Risk",
        lastAuditedDate: "2024-02-10"
      },
      {
        clause: "DSEAR Reg 6",
        title: "Explosive Atmosphere & Flammable Storage Protection",
        requirement: "Dedicated clean agent / foam units installed within 10m of chemical or hazardous storage areas.",
        status: "Compliant",
        score: "100%",
        penaltyRisk: "Low Risk",
        lastAuditedDate: "2026-05-19"
      }
    ]
  },

  // 5. UNITED ARAB EMIRATES - DUBAI
  {
    id: "ARE-DXB",
    name: "United Arab Emirates • Dubai (Dubai Emirate)",
    country: "United Arab Emirates",
    countryCode: "ARE",
    region: "Middle East & GCC",
    provinceOrState: "Dubai Emirate",
    countyOrDistrict: "Dubai Municipality",
    flagEmoji: "🇦🇪",
    primaryStandardCode: "UAE Fire and Life Safety Code of Practice (2026 Edition)",
    primaryStandardTitle: "Civil Defense Fire & Life Safety Directives - Chapter 8 Portable Extinguishers",
    currentEdition: "UAE Fire Safety Code 2026 / DCD Annexure 4",
    lastAmendedDate: "2026-02-01",
    hydroTestIntervalYears: 5,
    hydroTestPressureBar: 30,
    visualInspectionFrequency: "Monthly (30 Days)",
    annualMaintenanceRequired: true,
    tamperSealRequired: true,
    barcodingMandate: true,
    officialGazetteReference: "Cabinet Resolution No. 24 of 2012 / UAE Civil Defense Code 2026",
    ahj: {
      id: "ahj-dcd",
      code: "DCD-DXB",
      name: "General Directorate of Dubai Civil Defense (DCD)",
      jurisdictionLevel: "state",
      country: "United Arab Emirates",
      countryCode: "ARE",
      stateOrProvince: "Dubai",
      countyOrDistrict: "Dubai Municipality",
      city: "Dubai",
      chiefOfficer: "Director General of Dubai Civil Defense",
      headquarters: "Al Manara St, Al Qusais 2, Dubai",
      officialPortal: "https://www.dcd.gov.ae",
      emergencyContact: "997 / 999 / +971-4-7052000",
      primaryFireCode: "UAE Life Safety Code 2026 & DCD Smart 24x7 System",
      codeEdition: "2026.1",
      statutoryAuditCycle: "annual",
      filingRequirement: "Annual DCD Inspection Certificate & Hassantuk 24x7 Direct Telemetry Integration",
      penaltyClause: "AED 50,000 fine and commercial trade license suspension for unverified fire apparatus.",
      mandatoryRetrofits: [
        "Hassantuk / DCD 24x7 Central Monitoring integration.",
        "DCD-approved QR smart tracking tag on every extinguisher shell.",
        "Annual refilling and pressure overhaul by DCD A-Grade certified agency."
      ],
      sealBadgeText: "DUBAI CIVIL DEFENSE APPROVED • DCD 2026 CODE"
    },
    clauses: [
      {
        clause: "UAE Code: Ch 8.1",
        title: "Monthly QR-Scanned Physical Inspection",
        requirement: "Technician must scan DCD smart QR code during monthly inspection to log GPS & pressure timestamp.",
        status: "Compliant",
        score: "100%",
        penaltyRisk: "Low Risk",
        lastAuditedDate: "2026-08-11"
      },
      {
        clause: "UAE Code: Ch 8.3",
        title: "Annual Service by DCD A-Class Approved Agency",
        requirement: "Annual maintenance stamp and tamper seal application by authorized civil defense contractor.",
        status: "Compliant",
        score: "99%",
        penaltyRisk: "Low Risk",
        lastAuditedDate: "2026-01-28"
      },
      {
        clause: "DCD Directives Cl 4",
        title: "5-Year Hydrostatic Stretch Test & Re-Certification",
        requirement: "Cylinder pressure testing at 30 bar conducted in DCD accredited laboratory with digital certificate.",
        status: "Compliant",
        score: "97%",
        penaltyRisk: "Low Risk",
        lastAuditedDate: "2024-03-15"
      }
    ]
  },

  // 6. AUSTRALIA - NEW SOUTH WALES / SYDNEY METRO
  {
    id: "AUS-NSW-SYD",
    name: "Australia • New South Wales (Sydney Metro)",
    country: "Australia",
    countryCode: "AUS",
    region: "Asia-Pacific",
    provinceOrState: "New South Wales",
    countyOrDistrict: "Greater Sydney",
    flagEmoji: "🇦🇺",
    primaryStandardCode: "AS 1851-2012 (Amdt 1) & AS 2444:2001",
    primaryStandardTitle: "Routine service of fire protection systems and equipment - Section 14 Fire Extinguishers",
    currentEdition: "AS 1851-2012 / AS 2444:2001 (R2024)",
    lastAmendedDate: "2024-10-18",
    hydroTestIntervalYears: 5,
    hydroTestPressureBar: 27.5,
    visualInspectionFrequency: "Six-Monthly (6 Months)",
    annualMaintenanceRequired: true,
    tamperSealRequired: true,
    barcodingMandate: true,
    officialGazetteReference: "Environmental Planning and Assessment (Development Certification and Fire Safety) Reg 2021",
    ahj: {
      id: "ahj-frnsw",
      code: "FRNSW-SYD",
      name: "Fire and Rescue NSW (FRNSW) & NSW Fair Trading",
      jurisdictionLevel: "state",
      country: "Australia",
      countryCode: "AUS",
      stateOrProvince: "New South Wales",
      countyOrDistrict: "Greater Sydney",
      city: "Sydney",
      chiefOfficer: "Commissioner, Fire and Rescue NSW",
      headquarters: "1 Amarina Ave, Greenacre NSW 2190",
      officialPortal: "https://www.fire.nsw.gov.au",
      emergencyContact: "000 / +61-2-9265-2999",
      primaryFireCode: "NSW Fire Safety Regulation 2021 & AS 1851",
      codeEdition: "2024.1",
      statutoryAuditCycle: "annual",
      filingRequirement: "Annual Fire Safety Statement (AFSS) signed by Accredited Fire Safety Practitioner (FPAA)",
      penaltyClause: "Fines up to $110,000 for corporations and $22,000 for individuals under EPA Act for fraudulent AFSS.",
      mandatoryRetrofits: [
        "FPAA accredited practitioner certification tag with 6-monthly stamp punches.",
        "Yellow maintenance record tag securely fastened to cylinder neck per AS 1851.",
        "AS 2444 signage with correct viewing distance mounted 2.0m above floor level."
      ],
      sealBadgeText: "FRNSW ACCREDITED • AS 1851-2012 COMPLIANT"
    },
    clauses: [
      {
        clause: "AS 1851: Sec 14.2",
        title: "6-Monthly Service & Gauge Verification",
        requirement: "Check location, visibility, gauge pressure, discharge nozzle, anti-tamper tie, and punch service tag.",
        status: "Compliant",
        score: "100%",
        penaltyRisk: "Low Risk",
        lastAuditedDate: "2026-07-15"
      },
      {
        clause: "AS 1851: Sec 14.4",
        title: "5-Year Hydrostatic Pressure Proof Test",
        requirement: "Pressure test cylinder to test pressure in accordance with AS 2030 and AS 2337 standards.",
        status: "Compliant",
        score: "95%",
        penaltyRisk: "Low Risk",
        lastAuditedDate: "2023-06-20"
      },
      {
        clause: "NSW Reg: Cl 89",
        title: "Annual Fire Safety Statement (AFSS) Sign-off",
        requirement: "Annual endorsement and submission of AFSS to Local Council and Fire and Rescue NSW Commissioner.",
        status: "Compliant",
        score: "99%",
        penaltyRisk: "Low Risk",
        lastAuditedDate: "2026-03-30"
      }
    ]
  }
];

/**
 * Resolves the active jurisdiction rule based on jurisdictionId, siteId, or country/province.
 */
export function getJurisdictionById(id: string): JurisdictionRule {
  const match = GLOBAL_JURISDICTIONS.find(j => j.id === id);
  return match || GLOBAL_JURISDICTIONS[0];
}

export function getJurisdictionForSite(countryCode?: string, stateOrProvince?: string): JurisdictionRule {
  if (!countryCode) return GLOBAL_JURISDICTIONS[0];
  
  const exactMatch = GLOBAL_JURISDICTIONS.find(j => 
    j.countryCode.toLowerCase() === countryCode.toLowerCase() &&
    (!stateOrProvince || j.provinceOrState.toLowerCase() === stateOrProvince.toLowerCase())
  );
  if (exactMatch) return exactMatch;

  const countryMatch = GLOBAL_JURISDICTIONS.find(j => 
    j.countryCode.toLowerCase() === countryCode.toLowerCase()
  );
  return countryMatch || GLOBAL_JURISDICTIONS[0];
}
