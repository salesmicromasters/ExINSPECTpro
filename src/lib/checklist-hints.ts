import type { ChecklistItem, JurisdictionRule } from './types';

export interface ChecklistHints {
  guidance: string;
  valuePlaceholder: string;
  notesPlaceholder: string;
}

/**
 * Returns tailored, question-specific guidance, value placeholders, and observation note examples
 * dynamically adapted to the active jurisdiction's electrical and mechanical standards.
 */
export function getChecklistHints(item: ChecklistItem, jurisdiction?: JurisdictionRule): ChecklistHints {
  // If explicitly configured on the item, prefer that
  if ((item as any).hint || (item as any).placeholder || (item as any).notesHint) {
    return {
      guidance: (item as any).hint || "Inspect and verify statutory operating condition.",
      valuePlaceholder: (item as any).placeholder || "e.g. Normal / Verified",
      notesPlaceholder: (item as any).notesHint || "Add specific observation or defect details...",
    };
  }

  const label = item.label.toLowerCase();
  const country = jurisdiction?.countryCode?.toUpperCase() || 'IND';

  // 1. Electrical: Voltage, Current, Frequency, Power Factor, HT/LT
  if (label.includes('voltage') || label.includes('volt') || label.includes('phase balance') || label.includes('incomer') || label.includes('alt_readings')) {
    if (country === 'USA') {
      return {
        guidance: `Verify 3-phase line-to-line (480V / 208V ±5%) and line-to-neutral (120V / 277V) voltage stability at 60 Hz per NEC NFPA 70.`,
        valuePlaceholder: 'e.g. 480 V (A-B: 479V, B-C: 481V, C-A: 480V) • 60.0 Hz',
        notesPlaceholder: `e.g. Phase voltages balanced across main switchgear, power factor 0.98, zero harmonics per NFPA 70E.`,
      };
    }
    if (country === 'GBR') {
      return {
        guidance: `Verify 3-phase line-to-line (400V ±10%) and line-to-neutral (230V +10%/-6%) voltage stability at 50 Hz per BS 7671 (IET Regs).`,
        valuePlaceholder: 'e.g. 400 V (L1-L2: 398V, L2-L3: 401V, L3-L1: 400V) • 50.0 Hz',
        notesPlaceholder: `e.g. Phase balance verified within statutory tolerance, RCD trip test normal per BS 7671.`,
      };
    }
    if (country === 'ARE') {
      return {
        guidance: `Verify 3-phase line-to-line (400V ±5%) and line-to-neutral (230V ±5%) voltage stability at 50 Hz per DEWA Regulations.`,
        valuePlaceholder: 'e.g. 400 V / 230 V • 50.0 Hz • 0.97 PF',
        notesPlaceholder: `e.g. Incomer busbar thermal scan verified normal, DEWA smart metering telemetry active.`,
      };
    }
    if (country === 'AUS') {
      return {
        guidance: `Verify 3-phase line-to-line (400V +10%/-6%) and line-to-neutral (230V) voltage stability at 50 Hz per AS/NZS 3000.`,
        valuePlaceholder: 'e.g. 400 V (A-B: 402V, B-C: 399V, C-A: 400V) • 50.0 Hz',
        notesPlaceholder: `e.g. Main switchboard voltage drop within 5% limit, phase sequence correct per AS/NZS 3000.`,
      };
    }
    // Default (India / CEA / IE Rules)
    return {
      guidance: 'Verify 3-phase line-to-line (415V ±5%) and line-to-neutral (230V ±5%) voltage stability at 50 Hz per CEA / IE Rules.',
      valuePlaceholder: 'e.g. 415 V (R-Y: 414V, Y-B: 415V, B-R: 415V) • 50.0 Hz',
      notesPlaceholder: 'e.g. Phase voltages balanced, no harmonics or flickering observed on incomer breaker.',
    };
  }

  if (label.includes('battery') || label.includes('cell electrolyte') || label.includes('charger') || label.includes('ups')) {
    return {
      guidance: 'Check battery terminal cleanliness, float charging voltage, and electrolyte gravity.',
      valuePlaceholder: 'e.g. 13.8 V DC float / 1.250 Specific Gravity',
      notesPlaceholder: 'e.g. Terminals greased with petroleum jelly, charger in auto-float mode, zero sulfation.',
    };
  }

  if (label.includes('diesel') || label.includes('fuel level') || label.includes('dg set') || label.includes('fuel')) {
    return {
      guidance: 'Ensure fuel tank is above 75% capacity for mandatory emergency run-time compliance.',
      valuePlaceholder: 'e.g. 85% (420 Liters in day tank)',
      notesPlaceholder: 'e.g. Fuel tank dipstick shows 420L, no fuel line weepage, sediment bowl clean.',
    };
  }

  if (label.includes('transformer') || label.includes('silica gel') || label.includes('oil level') || label.includes('winding temp')) {
    return {
      guidance: 'Verify transformer oil level on conservator gauge and ensure silica gel is deep blue.',
      valuePlaceholder: 'e.g. Oil: 55°C / Winding: 62°C / Level: 75%',
      notesPlaceholder: 'e.g. Silica gel breather active deep blue, zero oil leakage around radiator fins.',
    };
  }

  if (label.includes('earthing') || label.includes('neutral') || label.includes('grounding')) {
    return {
      guidance: 'Check earth pit copper strip connection, test resistance (must be < 1.0 Ohm).',
      valuePlaceholder: 'e.g. 0.65 Ohms earth resistance',
      notesPlaceholder: 'e.g. Earth pit watered, terminal bolts tight, copper link free of oxidation.',
    };
  }

  // 2. Pressure, Valves, Gauges & Fire Hydraulics
  if (label.includes('pressure gauge') || label.includes('pressure reading') || label.includes('green zone') || label.includes('bar')) {
    return {
      guidance: 'Ensure pressure indicator needle is steady inside the green operating sector.',
      valuePlaceholder: 'e.g. 15.0 bar / 7.2 bar',
      notesPlaceholder: 'e.g. Gauge needle steady at 15.0 bar, zero pressure drop across test cycle.',
    };
  }

  if (label.includes('sprinkler') || label.includes('sprinkler head')) {
    return {
      guidance: 'Inspect sprinkler glass bulbs for intact red liquid and maintain 1-meter clear clearance.',
      valuePlaceholder: 'e.g. 12 heads inspected / 0 obstructed',
      notesPlaceholder: 'e.g. Glass bulbs clean & intact, zero paint spray on deflector plates.',
    };
  }

  if (label.includes('hydrant') || label.includes('wet riser') || label.includes('hose reel') || label.includes('coupling')) {
    return {
      guidance: 'Inspect valve spindle movement, lug couplings, rubber washer, and discharge nozzle.',
      valuePlaceholder: 'e.g. 7.5 bar delivery pressure',
      notesPlaceholder: 'e.g. Valve opened full quarter-turn, coupling gasket pliable, drum rotates freely.',
    };
  }

  if (label.includes('valve') && (label.includes('open') || label.includes('locked') || label.includes('sectional'))) {
    return {
      guidance: 'Confirm control valve is locked in open position with supervisor padlock or tamper switch.',
      valuePlaceholder: 'e.g. 100% Open & Chained',
      notesPlaceholder: 'e.g. Padlock intact, supervisory switch signaling normal to fire control panel.',
    };
  }

  if (label.includes('water tank') || label.includes('water level') || label.includes('ballcock')) {
    return {
      guidance: 'Check water reservoir level indicator and test automatic float valve shut-off.',
      valuePlaceholder: 'e.g. 95% full (120,000 Liters)',
      notesPlaceholder: 'e.g. Tank water level optimal, ballcock valve operational, overflow pipe clean.',
    };
  }

  // 3. HVAC, Cooling Towers, Chillers, Air Handling Units
  if (label.includes('chiller') || label.includes('refrigerant') || label.includes('compressor')) {
    return {
      guidance: 'Log chilled water supply & return temperatures and check compressor operating currents.',
      valuePlaceholder: 'e.g. In: 12.4°C, Out: 7.0°C (Delta T: 5.4°C)',
      notesPlaceholder: 'e.g. Suction pressure 62 PSI, discharge 210 PSI, compressor vibration normal.',
    };
  }

  if (label.includes('ahu') || label.includes('v-belt') || label.includes('filter') || label.includes('air handling')) {
    return {
      guidance: 'Inspect filter cleanliness, differential pressure gauge, and V-belt tension deflection.',
      valuePlaceholder: 'e.g. DP: 42 Pa / Belt deflection: 12mm',
      notesPlaceholder: 'e.g. Pre-filters cleaned, V-belt tension within 15mm limit, fan bearings greased.',
    };
  }

  if (label.includes('cooling tower') || label.includes('basin') || label.includes('tds')) {
    return {
      guidance: 'Check cooling tower basin water clarity, chemical dosing, and fan motor alignment.',
      valuePlaceholder: 'e.g. Basin temp: 28°C / TDS: 1150 ppm',
      notesPlaceholder: 'e.g. Basin free of sludge & algae, dosing pump operating in auto mode.',
    };
  }

  if (label.includes('temperature') || label.includes('humidity') || label.includes('thermostat')) {
    return {
      guidance: 'Verify conditioned space ambient temperature (22°C - 24°C) and relative humidity (50-60%).',
      valuePlaceholder: 'e.g. 23.0°C / 54% RH',
      notesPlaceholder: 'e.g. Thermostat sensor reading matched calibrated handheld hygrometer.',
    };
  }

  // 4. Housekeeping, Washrooms, Pantry & Hygiene
  if (label.includes('toilet') || label.includes('urinal') || label.includes('washroom') || label.includes('sink')) {
    return {
      guidance: 'Disinfect sanitary fixtures with antibacterial solution, clean mirrors streak-free.',
      valuePlaceholder: 'e.g. Washroom Block A & B Completed',
      notesPlaceholder: 'e.g. Cleaned & disinfected with hospital-grade sanitizing chemical, floor dry.',
    };
  }

  if (label.includes('refill') || label.includes('toilet paper') || label.includes('hand soap') || label.includes('towel') || label.includes('sanitizer')) {
    return {
      guidance: 'Refill dispensers to maximum capacity and verify smooth pump/feed dispensing.',
      valuePlaceholder: 'e.g. 100% full (12 rolls / 4 soap bottles refilled)',
      notesPlaceholder: 'e.g. Soap dispensers topped up, toilet paper rolls replenished, backup stock checked.',
    };
  }

  if (label.includes('coffee') || label.includes('vending') || label.includes('tea') || label.includes('milk')) {
    return {
      guidance: 'Clean dispensing nozzles, sanitize drip tray, and check ingredient canister fill levels.',
      valuePlaceholder: 'e.g. Dispensing Temp: 88°C / Full Stock',
      notesPlaceholder: 'e.g. Nozzles descaled, drip tray washed, fresh premix pouches replenished.',
    };
  }

  if (label.includes('water dispenser') || label.includes('bottle') || label.includes('drinking water')) {
    return {
      guidance: 'Sanitize push taps, flush drip tray, verify fresh 20L bottle seal and water clarity.',
      valuePlaceholder: 'e.g. Hot: 89°C / Cold: 11°C (20L bottle loaded)',
      notesPlaceholder: 'e.g. Tap nozzles wiped with alcohol sanitizer, drip tray emptied, seal verified.',
    };
  }

  if (label.includes('dust') || label.includes('mop') || label.includes('bin') || label.includes('clean floors')) {
    return {
      guidance: 'Empty waste bins, replace biodegradable liners, and vacuum/mop all floor areas.',
      valuePlaceholder: 'e.g. Floor 1 & 2 Completed',
      notesPlaceholder: 'e.g. Trash emptied into central disposal bin, new liners fitted, floor mopped dry.',
    };
  }

  // 5. Security: CCTV, Access Control, Badges, Patrols, Perimeter
  if (label.includes('cctv') || label.includes('camera') || label.includes('surveillance') || label.includes('nvr')) {
    return {
      guidance: 'Verify live streaming video feeds across all channels and check timestamp synchronization.',
      valuePlaceholder: 'e.g. 32/32 Cameras Online (100%)',
      notesPlaceholder: 'e.g. All camera views clear, lenses wiped, 30-day continuous recording verified.',
    };
  }

  if (label.includes('badge') || label.includes('visitor') || label.includes('access control') || label.includes('id card')) {
    return {
      guidance: 'Audit active visitor badges against front desk register and verify visitor ID credentials.',
      valuePlaceholder: 'e.g. 45 badges on rack / 4 active on-site',
      notesPlaceholder: 'e.g. All visitor badges accounted for, contractor permissions verified in system.',
    };
  }

  if (label.includes('patrol') || label.includes('door') || label.includes('fire exit') || label.includes('emergency exit')) {
    return {
      guidance: 'Confirm all exit doors open easily outward without keys and routes are 100% unobstructed.',
      valuePlaceholder: 'e.g. 8/8 Fire Exits Inspected & Clear',
      notesPlaceholder: 'e.g. Panic push bars operate smoothly, emergency illuminated exit signage visible.',
    };
  }

  if (label.includes('perimeter') || label.includes('fence') || label.includes('gate') || label.includes('boundary')) {
    return {
      guidance: 'Inspect boundary fencing, motorized gate locks, and perimeter sensor beam alignment.',
      valuePlaceholder: 'e.g. Perimeter Gates 1-4 Secure',
      notesPlaceholder: 'e.g. Razor wire & fencing intact, gate sensors tested, lighting photocell operational.',
    };
  }

  if (label.includes('parcel') || label.includes('courier') || label.includes('mailroom') || label.includes('package')) {
    return {
      guidance: 'Screen incoming packages for safety, log recipient name, tracking number, and signature.',
      valuePlaceholder: 'e.g. 16 Packages Received & Handed Over',
      notesPlaceholder: 'e.g. All parcels scanned through X-ray, registered in courier logbook, signatures obtained.',
    };
  }

  if (label.includes('asset tag') || label.includes('qr') || label.includes('barcode') || label.includes('inventory')) {
    return {
      guidance: 'Verify physical asset QR label adhesion, serial number match, and location in register.',
      valuePlaceholder: 'e.g. 10 Extinguishers Scanned & Verified',
      notesPlaceholder: 'e.g. QR tags legible, asset tags matched database records with zero discrepancy.',
    };
  }

  if (label.includes('incident') || label.includes('defect') || label.includes('damage') || label.includes('leak')) {
    return {
      guidance: 'Inspect for physical cracks, leaks, corrosion, or equipment malfunctions.',
      valuePlaceholder: 'e.g. Zero defects / Normal condition',
      notesPlaceholder: 'e.g. Equipment exterior inspected, zero cracks, loose fittings, or oil leaks.',
    };
  }

  // 6. Generic Fallback
  return {
    guidance: `Verify that ${item.label.toLowerCase()} conforms to standard operating safety criteria.`,
    valuePlaceholder: item.type === 'numeric' ? 'e.g. Measured numeric value / reading' : 'e.g. Normal / Pass / 100%',
    notesPlaceholder: `e.g. Inspected ${item.label.toLowerCase()}, verified operational condition without defects.`,
  };
}
