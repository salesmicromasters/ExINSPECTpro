import type { ChecklistItem, JurisdictionRule } from './types';

export interface ExtinguisherInspectionPoint {
  id: string;
  fieldKey: string;
  stepNumber: number;
  title: string;
  description: string;
  codeCitation: string;
  isNegativeCheck?: boolean;
}

export interface ExtinguisherProtocolConfig {
  protocolTitle: string;
  standardCitation: string;
  codeName: string;
  ahjSealText: string;
  requiredGaugeUnit: string;
  defaultPressure: number;
  points: ExtinguisherInspectionPoint[];
}

/**
 * Returns dynamic, jurisdiction-specific 11-point Extinguisher Visual Inspection Protocol
 */
export function getExtinguisherInspectionProtocol(jurisdiction: JurisdictionRule): ExtinguisherProtocolConfig {
  const code = jurisdiction.countryCode.toUpperCase();
  const jId = jurisdiction.id;

  // 1. UNITED STATES (NFPA 10 2026 / CAL FIRE Title 19 / OSHA)
  if (code === 'USA' || jId.startsWith('USA')) {
    return {
      protocolTitle: `Mandatory Visual Inspection Protocol (${jurisdiction.ahj.code})`,
      standardCitation: `${jurisdiction.primaryStandardCode} • Cl 7.2`,
      codeName: "NFPA 10 (2026 Edition) & Cal Fire Title 19",
      ahjSealText: jurisdiction.ahj.sealBadgeText,
      requiredGaugeUnit: "PSI / bar",
      defaultPressure: 195, // PSI
      points: [
        {
          id: "pt-1",
          fieldKey: "assetPresence",
          stepNumber: 1,
          title: "1. Asset Presence & Placement",
          description: "Extinguisher in designated location, clearly visible with 36-inch clear path.",
          codeCitation: "NFPA 10: Cl 7.2.2(1)"
        },
        {
          id: "pt-2",
          fieldKey: "accessibility",
          stepNumber: 2,
          title: "2. Egress Clearance & Visibility",
          description: "Unobstructed access, mounted with max 4-inch corridor projection per ADA/CFC.",
          codeCitation: "NFPA 10: Cl 7.2.2(2)"
        },
        {
          id: "pt-3",
          fieldKey: "pressureGauge",
          stepNumber: 3,
          title: "3. Operating Pressure in Green Arc",
          description: "Gauge needle within operable green band; electronic sensor active if equipped.",
          codeCitation: "NFPA 10: Cl 7.2.2(3)"
        },
        {
          id: "pt-4",
          fieldKey: "safetyPin",
          stepNumber: 4,
          title: "4. Pull Pin & Retaining Lock",
          description: "Metal pull pin properly seated through valve handle with zero deformation.",
          codeCitation: "NFPA 10: Cl 7.2.2(4)"
        },
        {
          id: "pt-5",
          fieldKey: "tamperSeal",
          stepNumber: 5,
          title: "5. Tamper Seal Intactness",
          description: "Plastic visual tamper seal unbroken, stamped with current Cal Fire service year.",
          codeCitation: "Cal Fire Title 19 Cl 575"
        },
        {
          id: "pt-6",
          fieldKey: "physicalDamage",
          stepNumber: 6,
          title: "6. Cylinder Body Integrity",
          description: "No dents, mechanical cuts, gouges, or severe damage to pressure vessel shell.",
          codeCitation: "NFPA 10: Cl 7.2.2(5)",
          isNegativeCheck: true
        },
        {
          id: "pt-7",
          fieldKey: "corrosion",
          stepNumber: 7,
          title: "7. Atmospheric Rust & Pitting",
          description: "Shell, bottom weld seam, and valve body free from chemical or galvanic corrosion.",
          codeCitation: "NFPA 10: Cl 7.2.2(6)",
          isNegativeCheck: true
        },
        {
          id: "pt-8",
          fieldKey: "hoseInspection",
          stepNumber: 8,
          title: "8. Discharge Hose & Nozzle",
          description: "Hose pliable, no cracking, nozzle horn clear with locking bracket secure.",
          codeCitation: "NFPA 10: Cl 7.2.2(7)"
        },
        {
          id: "pt-9",
          fieldKey: "labelInspection",
          stepNumber: 9,
          title: "9. Cal Fire SFM Service Tag & Label",
          description: "State Fire Marshal service tag signed/dated; NFPA classification & PASS pictograms clear.",
          codeCitation: "CCR Title 19 Cl 596"
        },
        {
          id: "pt-10",
          fieldKey: "mountingCondition",
          stepNumber: 10,
          title: "10. Mounting Height & Hanger Security",
          description: "Top of extinguisher mounted ≤ 5 ft (≤ 40 lbs) or ≤ 3.5 ft (> 40 lbs) above finished floor.",
          codeCitation: "NFPA 10: Cl 6.1.3.8"
        }
      ]
    };
  }

  // 2. UNITED KINGDOM (BS 5306-3:2023 / LFB / BAFE)
  if (code === 'GBR' || jId.startsWith('GBR')) {
    return {
      protocolTitle: `Mandatory Visual Inspection Protocol (${jurisdiction.ahj.code})`,
      standardCitation: `${jurisdiction.primaryStandardCode} • Cl 4`,
      codeName: "BS 5306-3:2023 & Fire Safety Order 2005",
      ahjSealText: jurisdiction.ahj.sealBadgeText,
      requiredGaugeUnit: "bar",
      defaultPressure: 15.0,
      points: [
        {
          id: "pt-1",
          fieldKey: "assetPresence",
          stepNumber: 1,
          title: "1. Asset In-Position Verification",
          description: "Extinguisher located on designated fire point and unobstructed.",
          codeCitation: "BS 5306-3: Cl 4.1"
        },
        {
          id: "pt-2",
          fieldKey: "accessibility",
          stepNumber: 2,
          title: "2. Responsible Person Clear Access",
          description: "1-meter clearance maintained on all escape routes without trailing leads.",
          codeCitation: "FSO 2005 Art 14"
        },
        {
          id: "pt-3",
          fieldKey: "pressureGauge",
          stepNumber: 3,
          title: "3. Operating Pressure in Green Sector",
          description: "Gauge indicator firmly inside green operating sector (13.5-17.5 bar).",
          codeCitation: "BS 5306-3: Cl 4.2(b)"
        },
        {
          id: "pt-4",
          fieldKey: "safetyPin",
          stepNumber: 4,
          title: "4. Safety Pin & Retaining Device",
          description: "Safety pin fitted through operating levers with zero distortion.",
          codeCitation: "BS 5306-3: Cl 4.2(c)"
        },
        {
          id: "pt-5",
          fieldKey: "tamperSeal",
          stepNumber: 5,
          title: "5. BAFE Shear Indicator & Seal",
          description: "Tamper indicator intact and dated BAFE SP101 verification tag in place.",
          codeCitation: "BAFE SP101 Cl 6"
        },
        {
          id: "pt-6",
          fieldKey: "physicalDamage",
          stepNumber: 6,
          title: "6. Cylinder Shell & Shroud Integrity",
          description: "Free from body dents, lever damage, or plastic shroud cracks.",
          codeCitation: "BS 5306-3: Cl 4.2(d)",
          isNegativeCheck: true
        },
        {
          id: "pt-7",
          fieldKey: "corrosion",
          stepNumber: 7,
          title: "7. External Corrosion & Coating",
          description: "BS EN 3 signal red epoxy coating intact with no under-film corrosion.",
          codeCitation: "BS EN 3-7: Cl 8",
          isNegativeCheck: true
        },
        {
          id: "pt-8",
          fieldKey: "hoseInspection",
          stepNumber: 8,
          title: "8. Discharge Horn / Hose & Swivel",
          description: "Nozzle horn clear, electrostatic continuity verified on CO2 models.",
          codeCitation: "BS 5306-3: Cl 4.2(e)"
        },
        {
          id: "pt-9",
          fieldKey: "labelInspection",
          stepNumber: 9,
          title: "9. BS EN 3 Color Band & Pictograms",
          description: "Operating instructions legible; correct 10% zone color coding verified.",
          codeCitation: "BS 5306-8: Cl 6"
        },
        {
          id: "pt-10",
          fieldKey: "mountingCondition",
          stepNumber: 10,
          title: "10. Mounting Height on Fire Point Stand",
          description: "Handle height ≤ 1.0m (for units > 4kg) or ≤ 1.5m (for smaller units).",
          codeCitation: "BS 5306-8: Cl 5.2"
        }
      ]
    };
  }

  // 3. UNITED ARAB EMIRATES (UAE Life Safety Code 2026 / DCD)
  if (code === 'ARE' || jId.startsWith('ARE')) {
    return {
      protocolTitle: `Mandatory Visual Inspection Protocol (${jurisdiction.ahj.code})`,
      standardCitation: `${jurisdiction.primaryStandardCode} • Ch 8`,
      codeName: "UAE Fire and Life Safety Code 2026",
      ahjSealText: jurisdiction.ahj.sealBadgeText,
      requiredGaugeUnit: "bar",
      defaultPressure: 15.0,
      points: [
        {
          id: "pt-1",
          fieldKey: "assetPresence",
          stepNumber: 1,
          title: "1. DCD Smart Tag & Presence Verification",
          description: "Cylinder present with DCD 24x7 smart RFID/QR code mapped on location.",
          codeCitation: "DCD Directives Cl 8.1"
        },
        {
          id: "pt-2",
          fieldKey: "accessibility",
          stepNumber: 2,
          title: "2. Egress Clearance & Signage",
          description: "Direct unobstructed access, photoluminescent Arabic/English signage above.",
          codeCitation: "UAE Code: Ch 8 Cl 2"
        },
        {
          id: "pt-3",
          fieldKey: "pressureGauge",
          stepNumber: 3,
          title: "3. Operating Pressure in Green Zone",
          description: "Gauge indicator in green zone (13.5-17.5 bar); no pressure drop.",
          codeCitation: "UAE Code: Ch 8 Cl 3"
        },
        {
          id: "pt-4",
          fieldKey: "safetyPin",
          stepNumber: 4,
          title: "4. Safety Locking Pin Intact",
          description: "Stainless pull pin locked firmly in squeeze grip handle.",
          codeCitation: "DCD Standard Sec 4"
        },
        {
          id: "pt-5",
          fieldKey: "tamperSeal",
          stepNumber: 5,
          title: "5. DCD Tamper-Proof Seal",
          description: "DCD approved serialized tamper seal wire intact without cuts.",
          codeCitation: "DCD Annexure 4"
        },
        {
          id: "pt-6",
          fieldKey: "physicalDamage",
          stepNumber: 6,
          title: "6. Physical Deformation & Heat Wear",
          description: "No body distortion from extreme ambient temperatures or impacts.",
          codeCitation: "UAE Code: Ch 8 Cl 5",
          isNegativeCheck: true
        },
        {
          id: "pt-7",
          fieldKey: "corrosion",
          stepNumber: 7,
          title: "7. Coastal Saline Corrosion Check",
          description: "Cylinder body, skirt, and brass headcap free of galvanic salt pitting.",
          codeCitation: "DCD Directives Cl 8.6",
          isNegativeCheck: true
        },
        {
          id: "pt-8",
          fieldKey: "hoseInspection",
          stepNumber: 8,
          title: "8. Discharge Hose & Nozzle",
          description: "Flexible synthetic rubber hose free of dry cracks, nozzle clear.",
          codeCitation: "UAE Code: Ch 8 Cl 7"
        },
        {
          id: "pt-9",
          fieldKey: "labelInspection",
          stepNumber: 9,
          title: "9. Dual-Language Operating Label",
          description: "Arabic and English operating instructions clear with DCD A-Class stamp.",
          codeCitation: "UAE Code: Ch 8 Cl 8"
        },
        {
          id: "pt-10",
          fieldKey: "mountingCondition",
          stepNumber: 10,
          title: "10. Heavy Duty Mounting Bracket",
          description: "Corrosion-resistant wall hanger firmly anchored at 1.0m - 1.5m height.",
          codeCitation: "DCD Standard Sec 9"
        }
      ]
    };
  }

  // 4. AUSTRALIA (AS 1851-2012 / AS 2444 / FRNSW)
  if (code === 'AUS' || jId.startsWith('AUS')) {
    return {
      protocolTitle: `Mandatory Routine Service Protocol (${jurisdiction.ahj.code})`,
      standardCitation: `${jurisdiction.primaryStandardCode} • Sec 14`,
      codeName: "AS 1851-2012 (Amdt 1) & AS 2444",
      ahjSealText: jurisdiction.ahj.sealBadgeText,
      requiredGaugeUnit: "kPa / bar",
      defaultPressure: 15.0,
      points: [
        {
          id: "pt-1",
          fieldKey: "assetPresence",
          stepNumber: 1,
          title: "1. Asset In-Position & Location Check",
          description: "Extinguisher in designated location with AS 2444 location sign visible.",
          codeCitation: "AS 1851: Table 14.4.1"
        },
        {
          id: "pt-2",
          fieldKey: "accessibility",
          stepNumber: 2,
          title: "2. Accessibility & Clear Working Area",
          description: "Minimum 1.0m clear access maintained without storage encumbrance.",
          codeCitation: "AS 2444: Cl 3.2"
        },
        {
          id: "pt-3",
          fieldKey: "pressureGauge",
          stepNumber: 3,
          title: "3. Operating Pressure Indicator",
          description: "Pressure indicator within normal operating sector.",
          codeCitation: "AS 1851: Table 14.4.2"
        },
        {
          id: "pt-4",
          fieldKey: "safetyPin",
          stepNumber: 4,
          title: "4. Safety Pin & Release Mechanism",
          description: "Pull pin firmly seated and operating levers aligned.",
          codeCitation: "AS 1851: Table 14.4.3"
        },
        {
          id: "pt-5",
          fieldKey: "tamperSeal",
          stepNumber: 5,
          title: "5. Yellow Maintenance Tag & Seal",
          description: "AS 1851 yellow metal maintenance tag stamped; tamper indicator intact.",
          codeCitation: "AS 1851: Table 14.4.4"
        },
        {
          id: "pt-6",
          fieldKey: "physicalDamage",
          stepNumber: 6,
          title: "6. Mechanical Damage Inspection",
          description: "Cylinder body, handles, and valve assembly free of dents and damage.",
          codeCitation: "AS 1851: Table 14.4.5",
          isNegativeCheck: true
        },
        {
          id: "pt-7",
          fieldKey: "corrosion",
          stepNumber: 7,
          title: "7. Corrosion & Paint Finish",
          description: "Free from rust pitting or surface corrosion around base ring.",
          codeCitation: "AS 1851: Table 14.4.6",
          isNegativeCheck: true
        },
        {
          id: "pt-8",
          fieldKey: "hoseInspection",
          stepNumber: 8,
          title: "8. Discharge Hose & Nozzle",
          description: "Discharge hose undamaged, nozzle clear, horn clip secure.",
          codeCitation: "AS 1851: Table 14.4.7"
        },
        {
          id: "pt-9",
          fieldKey: "labelInspection",
          stepNumber: 9,
          title: "9. AS/NZS 1841 Stamped Instructions",
          description: "Operating instructions, extinguisher classification, and rating legible.",
          codeCitation: "AS 2444: Cl 4.1"
        },
        {
          id: "pt-10",
          fieldKey: "mountingCondition",
          stepNumber: 10,
          title: "10. Mounting Height per AS 2444",
          description: "Top of handle between 100mm and 1200mm from finished floor level.",
          codeCitation: "AS 2444: Cl 3.3"
        }
      ]
    };
  }

  // 5. DEFAULT: INDIA (BIS IS 2190:2010 / IS 15683 / NBC 2016)
  return {
    protocolTitle: `Mandatory Visual Inspection Protocol (${jurisdiction.ahj.code})`,
    standardCitation: `${jurisdiction.primaryStandardCode} • Cl 12.1`,
    codeName: "Bureau of Indian Standards (IS 2190:2010 / IS 15683)",
    ahjSealText: jurisdiction.ahj.sealBadgeText,
    requiredGaugeUnit: "bar",
    defaultPressure: 15.0,
    points: [
      {
        id: "pt-1",
        fieldKey: "assetPresence",
        stepNumber: 1,
        title: "1. Asset Presence Check",
        description: "Extinguisher is physically present at its designated location.",
        codeCitation: "IS 2190: Cl 12.1.1"
      },
      {
        id: "pt-2",
        fieldKey: "accessibility",
        stepNumber: 2,
        title: "2. Accessibility & Clearance",
        description: "Unobstructed access with minimum 1-meter clear perimeter.",
        codeCitation: "IS 2190: Cl 12.1.2"
      },
      {
        id: "pt-3",
        fieldKey: "pressureGauge",
        stepNumber: 3,
        title: "3. Pressure Gauge in Green Band",
        description: "Indicator needle is firmly inside the operable green sector (13.5-17.5 bar).",
        codeCitation: "IS 2190: Cl 12.1.3"
      },
      {
        id: "pt-4",
        fieldKey: "safetyPin",
        stepNumber: 4,
        title: "4. Safety Pin Intact",
        description: "Metal pull pin is securely seated in the valve lever.",
        codeCitation: "IS 2190: Cl 12.1.4"
      },
      {
        id: "pt-5",
        fieldKey: "tamperSeal",
        stepNumber: 5,
        title: "5. Tamper Seal Unbroken",
        description: "Plastic tamper tie / wire lead seal is unbroken and untampered.",
        codeCitation: "IS 2190: Cl 12.1.5"
      },
      {
        id: "pt-6",
        fieldKey: "physicalDamage",
        stepNumber: 6,
        title: "6. Physical Damage Free",
        description: "No cylinder dents, deep gouges, deformed handles, or nozzle cracks.",
        codeCitation: "IS 2190: Cl 12.1.6",
        isNegativeCheck: true
      },
      {
        id: "pt-7",
        fieldKey: "corrosion",
        stepNumber: 7,
        title: "7. Corrosion & Rust Free",
        description: "No rust or surface oxidation on cylinder body, base ring, or skirt.",
        codeCitation: "IS 2190: Cl 12.1.7",
        isNegativeCheck: true
      },
      {
        id: "pt-8",
        fieldKey: "hoseInspection",
        stepNumber: 8,
        title: "8. Hose & Horn Integrity",
        description: "Discharge hose is pliable, free from dry rot, and nozzle is unobstructed.",
        codeCitation: "IS 2190: Cl 12.1.8"
      },
      {
        id: "pt-9",
        fieldKey: "labelInspection",
        stepNumber: 9,
        title: "9. BIS ISI Mark & Operating Label",
        description: "PASS instructions label, BIS ISI 15683 mark, and hazard pictograms legible.",
        codeCitation: "IS 15683: Cl 8.4"
      },
      {
        id: "pt-10",
        fieldKey: "mountingCondition",
        stepNumber: 10,
        title: "10. Mounting Bracket Secure",
        description: "Wall bracket or stand is firmly anchored at compliant height (1.0m - 1.5m).",
        codeCitation: "NBC 2016 Part 4 Cl 5.1"
      }
    ]
  };
}

/**
 * Returns dynamic, jurisdiction-specific facility checklist items tailored to active region codes.
 */
export function getRegionalChecklistItems(
  baseItems: ChecklistItem[],
  jurisdiction: JurisdictionRule
): ChecklistItem[] {
  const code = jurisdiction.countryCode.toUpperCase();

  return baseItems.map((item) => {
    let label = item.label;

    // Adapt electrical codes
    if (label.toLowerCase().includes('incomer') || label.toLowerCase().includes('voltage')) {
      if (code === 'USA') label = label.replace(/415V/g, '480V/208V').replace(/IS 2190/g, 'NFPA 70 (NEC)');
      else if (code === 'GBR') label = label.replace(/IS 2190/g, 'BS 7671 (IET Wiring Regs)');
      else if (code === 'ARE') label = label.replace(/IS 2190/g, 'DEWA Electricity Regulations');
      else if (code === 'AUS') label = label.replace(/IS 2190/g, 'AS/NZS 3000 (Wiring Rules)');
    }

    // Adapt fire codes
    if (label.toLowerCase().includes('extinguisher') || label.toLowerCase().includes('bis')) {
      label = label.replace(/BIS|IS 2190|IS 15683/g, jurisdiction.primaryStandardCode);
    }

    return {
      ...item,
      label
    };
  });
}
