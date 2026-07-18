// src/app/page.tsx
"use client";

import React, { useState, useEffect } from "react";

// ============================================================================
// SYSTEM TYPE INTERFACES
// ============================================================================
interface EmergencySector {
  id: string;
  codename: string;
  category: "EARTHQUAKE" | "FLOOD" | "WILDFIRE" | "HURRICANE";
  location: string;
  severityLevel: number; // 1-10 Scale
  operationalStatus: "ACTIVE_SORTIE" | "CONTAINMENT" | "STANDBY_READY";
  droneVectors: number;
}

interface IncidentLog {
  id: string;
  timecode: string;
  alert: string;
  coordinate: string;
  actionTaken: string;
}

export default function RescueNetEditorialCommand() {
  // ============================================================================
  // STATES & INTERFACE CONTROLS
  // ============================================================================
  const [activeSectorId, setActiveSectorId] = useState<string>("sec-alpha");
  const [systemSyncMetric, setSystemSyncMetric] = useState<number>(99.98);
  const [activeAlertCount, setActiveAlertCount] = useState<number>(4);
  const [tickerOffset, setTickerOffset] = useState<number>(0);

  // Dynamic Telemetry Simulator
  useEffect(() => {
    const telemetryInterval = setInterval(() => {
      setSystemSyncMetric((prev) => {
        const drift = (Math.random() - 0.5) * 0.04;
        return parseFloat(Math.min(100, Math.max(99, prev + drift)).toFixed(3));
      });
      setTickerOffset((prev) => (prev + 1) % 100);
    }, 2000);

    return () => clearInterval(telemetryInterval);
  }, []);

  // ============================================================================
  // PRESET CONTROL ROOM DATASETS
  // ============================================================================
  const sectors: EmergencySector[] = [
    {
      id: "sec-alpha",
      codename: "VECTOR-SECTOR-ALPHA",
      category: "EARTHQUAKE",
      location: "East Anatolian Fault Line System",
      severityLevel: 9.4,
      operationalStatus: "ACTIVE_SORTIE",
      droneVectors: 32
    },
    {
      id: "sec-beta",
      codename: "VECTOR-SECTOR-BETA",
      category: "FLOOD",
      location: "Ganges-Brahmaputra Delta Catchment",
      severityLevel: 8.1,
      operationalStatus: "CONTAINMENT",
      droneVectors: 18
    },
    {
      id: "sec-gamma",
      codename: "VECTOR-SECTOR-GAMMA",
      category: "WILDFIRE",
      location: "Southern Chaparral Interface Zone",
      severityLevel: 7.6,
      operationalStatus: "STANDBY_READY",
      droneVectors: 14
    }
  ];

  const operationalLogs: IncidentLog[] = [
    { id: "LOG-4091", timecode: "04:12:09", alert: "Seismic micro-displacement detected", coordinate: "37.12°N, 38.44°E", actionTaken: "Autonomous drone array dispatched to map structural gaps." },
    { id: "LOG-4092", timecode: "04:18:44", alert: "Critical flood water velocity spike", coordinate: "22.54°N, 89.21°E", actionTaken: "Pre-emptive rescue routes projected; emergency alerts sent to field teams." },
    { id: "LOG-4093", timecode: "04:22:11", alert: "Ignition point isolated via thermal satellite", coordinate: "34.05°N, 118.24°W", actionTaken: "FLIR-equipped drone array deployed to trace fire boundaries." }
  ];

  const currentSector = sectors.find((s) => s.id === activeSectorId) || sectors[0];

  return (
    <div className="min-h-screen bg-[#FDFDFB] text-[#141B25] font-sans antialiased relative selection:bg-[#D62828] selection:text-white overflow-x-hidden">
      
      {/* Dynamic Injection of Editorial Google Fonts */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;600;800&family=Playfair+Display:ital,wght@0,600;0,800;1,400&family=Space+Mono:wght@400;700&display=swap');
        
        .font-serif {
          font-family: 'Playfair Display', Georgia, serif;
        }
        .font-sans {
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
        }
        .font-mono {
          font-family: 'Space Mono', monospace;
        }
      `}</style>

      {/* CONTINUOUS ROLLING STATUS TICKER (TOP HEADER MARQUEE) */}
      <div className="bg-[#D62828] text-white py-3.5 px-6 font-mono text-[10px] tracking-[0.25em] uppercase border-b border-[#B21C1C] relative z-50 overflow-hidden flex items-center">
        <div className="flex whitespace-nowrap gap-12 animate-[marquee_30s_linear_infinite]">
          <span>ALERT SYSTEM STATUS: {activeAlertCount} CRITICAL THREAT THEATERS IN OPERATION &bull;</span>
          <span>SYSTEM SYNCHRONIZATION RATIO: {systemSyncMetric}% NOMINAL &bull;</span>
          <span>UN OCHA &amp; NASA DISASTER SYSTEM SENSORS ACTIVE &bull;</span>
          <span>GRID SECURE // DIRECT CONNECTION ESTABLISHED &bull;</span>
        </div>
      </div>

      {/* LUXURIOUS EDITORIAL NAV MASTHEAD */}
      <header className="bg-[#FDFDFB] border-b border-[#ECEAE2] sticky top-0 z-40 px-6 lg:px-16 transition-all">
        <div className="max-w-[1600px] mx-auto h-24 flex items-center justify-between">
          
          {/* Identity Stamp */}
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 border border-[#141B25] flex items-center justify-center bg-[#141B25]/5 relative">
              <span className="w-2.5 h-2.5 bg-[#D62828] rounded-full animate-pulse" />
            </div>
            <div>
              <span className="text-[9px] font-mono tracking-[0.3em] text-[#D62828] block font-bold">
                TACTICAL INCIDENT MANAGEMENT
              </span>
              <h1 className="text-lg font-black tracking-widest text-[#141B25] uppercase -mt-0.5 font-sans">
                RescueNet<span className="text-[#D62828] font-light">.AI</span>
              </h1>
            </div>
          </div>

          {/* Clean Editorial Navigation Links */}
          <nav className="hidden xl:flex items-center gap-12 font-mono text-xs tracking-widest text-[#6C7684]">
            <a href="#incident-theater" className="hover:text-[#141B25] transition-colors relative py-1">01 // INCIDENT_THEATER</a>
            <a href="#triage-modules" className="hover:text-[#141B25] transition-colors relative py-1">02 // STRATEGIC_TRIAGE</a>
            <a href="#disruption-ledger" className="hover:text-[#141B25] transition-colors relative py-1">03 // DISRUPTION_LEDGER</a>
            <a href="#requisition-form" className="hover:text-[#141B25] transition-colors relative py-1">04 // GATEWAY_REQUEST</a>
          </nav>

          {/* Institutional Clearances Label */}
          <div className="flex items-center gap-6">
            <div className="hidden sm:block text-right">
              <span className="text-[9px] font-mono text-[#6C7684] block uppercase tracking-widest">REGULATORY STATUS</span>
              <span className="text-xs font-bold block text-[#141B25] font-sans">UN-OCHA TIER-1 INTEGRATION</span>
            </div>
            <a 
              href="#requisition-form" 
              className="bg-[#D62828] hover:bg-[#141B25] text-white transition-all font-mono text-xs font-bold tracking-widest uppercase px-6 py-4 rounded-none"
            >
              Access Command Console
            </a>
          </div>

        </div>
      </header>

      {/* HERO SECTION: THE HOUR OF RESPONSE (STARK EDITORIAL CONTRAST) */}
      <section className="relative min-h-[90vh] flex items-center bg-[#FAF9F5] border-b border-[#ECEAE2] overflow-hidden">
        
        {/* Subtle, stark abstract overlay lines (No dark grids) */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <svg className="w-full h-full text-[#141B25] stroke-current" viewBox="0 0 1000 1000" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M 0,250 L 1000,250 M 0,750 L 1000,750" strokeWidth="0.5" />
            <circle cx="500" cy="500" r="350" strokeWidth="0.5" strokeDasharray="6 12" />
          </svg>
        </div>

        <div className="max-w-[1600px] mx-auto px-6 lg:px-16 w-full relative z-10 py-20">
          <div className="grid grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Narrative Plate */}
            <div className="col-span-12 lg:col-span-7 space-y-8 text-left">
              <div className="inline-flex items-center gap-3 bg-[#D62828]/5 border border-[#D62828]/20 px-4 py-2 font-mono text-xs tracking-widest text-[#D62828] uppercase font-bold">
                <span className="w-2.5 h-2.5 bg-[#D62828] rounded-full animate-ping" />
                NASA DISASTER RESPONSE COMPLIANT // TIER_1_ACTIVE
              </div>

              <h2 className="text-5xl sm:text-7xl lg:text-8xl font-serif font-black tracking-tight text-[#141B25] leading-[0.95]">
                When Every <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D62828] via-[#F77F00] to-[#141B25] italic font-serif">Second</span> Matters.
              </h2>

              <p className="font-sans text-base sm:text-lg text-[#556070] max-w-2xl leading-relaxed font-light">
                Secure extreme crisis resolution networks. RescueNet AI integrates global satellite data, autonomous drone routing arrays, and dynamic medical logistics to coordinate first responders across active flood regions, seismic fault lines, and wildfires.
              </p>

              {/* Stark Minimalist Stat Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#ECEAE2] font-mono text-xs">
                <div className="space-y-1">
                  <span className="text-[#6C7684] text-[9px] uppercase tracking-wider block">PREDICTIVE STABILITY</span>
                  <span className="text-base font-bold text-[#141B25]">0% Signal Delay</span>
                </div>
                <div className="space-y-1 border-l border-[#ECEAE2] pl-4">
                  <span className="text-[#6C7684] text-[9px] uppercase tracking-wider block">UAV SWARM DELAY</span>
                  <span className="text-base font-bold text-[#D62828]">&lt; 85ms Target Sync</span>
                </div>
                <div className="space-y-1 border-l border-[#ECEAE2] pl-4">
                  <span className="text-[#6C7684] text-[9px] uppercase tracking-wider block">ACTIVE DRONE PATHS</span>
                  <span className="text-base font-bold text-[#F77F00]">12,400 Tracks</span>
                </div>
                <div className="space-y-1 border-l border-[#ECEAE2] pl-4">
                  <span className="text-[#6C7684] text-[9px] uppercase tracking-wider block">GEO-RESILIENT SHIELD</span>
                  <span className="text-base font-bold text-[#141B25]">ISO 22301 CO</span>
                </div>
              </div>
            </div>

            {/* Right Display Plate: Clean Topography Visualizer Card */}
            <div className="col-span-12 lg:col-span-5 bg-white border border-[#ECEAE2] p-6 font-mono space-y-6 shadow-xl relative rounded-none">
              <div className="absolute top-0 right-0 bg-[#F77F00] text-white text-[9px] font-bold px-3 py-1 uppercase tracking-wider">
                TACTICAL TOPOGRAPHY VECTOR
              </div>
              
              <div className="text-xs text-[#D62828] font-bold uppercase tracking-wider border-b border-[#ECEAE2] pb-3">
                // SYSTEM GEOSPATIAL CLASSIFIER
              </div>

              {/* Clean Topographic SVG Landscape Blueprint */}
              <div className="relative aspect-video w-full bg-[#FAF9F5] border border-[#ECEAE2] overflow-hidden">
                <svg className="w-full h-full text-zinc-300 stroke-current" viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 0,150 Q 80,40 160,150 T 320,150 T 400,150" stroke="#141B25" strokeWidth="1" strokeOpacity="0.4" fill="none" />
                  <path d="M 0,180 Q 90,80 180,180 T 360,180 T 400,180" stroke="#D62828" strokeWidth="1" strokeOpacity="0.6" fill="none" />
                  <path d="M 0,210 Q 100,120 200,210 T 400,210" stroke="#F77F00" strokeWidth="1.2" strokeOpacity="0.8" fill="none" />
                  {/* Drone Location Mark */}
                  <circle cx="200" cy="110" r="12" stroke="#D62828" strokeWidth="1" className="animate-ping" style={{ transformOrigin: "200px 110px" }} />
                  <circle cx="200" cy="110" r="4" fill="#D62828" />
                  <text x="215" y="113" fill="#141B25" fontSize="8" fontWeight="bold">DRONE SWARM: VECTOR-4</text>
                </svg>
              </div>

              <div className="text-xs text-[#556070] font-sans font-light leading-relaxed">
                Geospatial classification models actively projecting land drainage capacity metrics and structural landslide path safety vectors.
              </div>
            </div>

          </div>
        </div>

      </section>

      {/* SECTION 01: ASYMMETRICAL CRISIS THEATERS (THE SELECTOR GRID) */}
      <section id="incident-theater" className="py-24 px-6 lg:px-16 bg-white border-b border-[#ECEAE2] relative z-20">
        <div className="max-w-[1600px] mx-auto">
          
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-16 pb-6 border-b border-[#ECEAE2] font-mono">
            <div className="space-y-2">
              <span className="text-[#D62828] text-xs uppercase tracking-[0.3em] block">// THEATER RESOLUTION</span>
              <h3 className="text-3xl sm:text-4xl font-serif font-bold text-[#141B25] tracking-tight">
                Crisis Integration Nodes &amp; Drone Swarms
              </h3>
            </div>
            <p className="font-sans text-xs text-[#6C7684] max-w-md leading-relaxed font-light">
              Continuous live telemetry tracking crisis zones. Select operational sectors below to view updated target diagnostics.
            </p>
          </div>

          <div className="grid grid-cols-12 gap-8 items-start">
            
            {/* Left Grid: Intercept Sector List */}
            <div className="col-span-12 lg:col-span-4 space-y-4 font-mono">
              {sectors.map((sec) => {
                const isSelected = sec.id === activeSectorId;
                return (
                  <button
                    key={sec.id}
                    onClick={() => setActiveSectorId(sec.id)}
                    className={`w-full text-left p-5 border transition-all relative rounded-none flex flex-col justify-between h-36 ${
                      isSelected 
                        ? "bg-[#FAF9F5] border-[#141B25] shadow-lg pl-7" 
                        : "bg-white border-[#ECEAE2] hover:border-zinc-500"
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#D62828]" />
                    )}
                    <div className="flex justify-between items-start w-full text-[10px]">
                      <span className="text-zinc-400 font-bold tracking-wider">{sec.codename}</span>
                      <span className="text-[#D62828] font-black">● Severity: {sec.severityLevel}</span>
                    </div>
                    <div className="mt-4">
                      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">Operational Target</span>
                      <span className="text-base font-serif font-bold text-[#141B25] mt-0.5 block truncate">{sec.location}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Display Panel: Operational Telemetry Grid */}
            <div className="col-span-12 lg:col-span-8 bg-[#FAF9F5] border border-[#ECEAE2] p-6 md:p-10 font-mono space-y-6">
              
              <div className="flex flex-wrap justify-between items-center text-xs text-zinc-500 pb-4 border-b border-[#ECEAE2] gap-4">
                <div>SELECTED CRISIS MATRIX: <span className="text-[#141B25] font-black">{currentSector.location}</span></div>
                <div>SORTIE CLASSIFICATION: <span className="text-white bg-[#D62828] px-2.5 py-0.5 font-bold uppercase">{currentSector.operationalStatus}</span></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <div className="space-y-4 font-sans font-light text-sm text-[#556070] leading-relaxed">
                  <span className="text-xs font-mono font-bold text-[#F77F00] block tracking-widest">// CRISIS AREA ABSTRACT</span>
                  <h4 className="text-lg font-serif font-bold text-[#141B25] uppercase tracking-tight">{currentSector.location} Region Profile</h4>
                  <p>
                    Autonomous sensor evaluation processes macro-ground deformations and atmospheric pressure trends to project imminent collapse risk parameters. Pre-emptive rescue grids are dynamically sent to ground responder networks.
                  </p>
                </div>

                <div className="bg-white border border-[#ECEAE2] p-6 space-y-4 font-mono text-xs shadow-md">
                  <div className="text-[#D62828] font-bold border-b border-[#ECEAE2] pb-2">// TARGET TELEMETRY DATA</div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">SECTOR RISK COEFFICIENT:</span>
                    <span className="text-[#141B25] font-bold">{currentSector.severityLevel} / 10 Max</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">ACTIVE FLIGHT VECTORS:</span>
                    <span className="text-[#141B25] font-bold">{currentSector.droneVectors} Airborne UAVs</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">SYSTEM STATUS RATING:</span>
                    <span className="text-emerald-500 font-bold uppercase">SECURE COMM LINE</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* SECTION 02: TRIAGE MODULES & DIGITAL RECOVERY STRATEGIES (SPLIT MAGAZINE DESIGN) */}
      <section id="triage-modules" className="py-24 px-6 lg:px-16 bg-[#FAF9F5] border-b border-[#ECEAE2] relative z-20">
        <div className="max-w-[1600px] mx-auto">
          
          <div className="border-b border-[#ECEAE2] pb-4 mb-12 font-mono">
            <span className="text-[#D62828] text-xs uppercase tracking-[0.25em] block">[ STRATEGIC INTER-AGENCY CO-OPERATION ]</span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#141B25] mt-1">
              Decoupled Tactical Search &amp; Triage Modules
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { index: "01", category: "UAV_MESH", title: "Ad-Hoc Swarm Communication Networks", desc: "Coordinates dynamic drone arrays that self-assemble into decentralized mesh platforms, bringing signal coverage back to isolated operational zones." },
              { index: "02", category: "BIOMETRIC_TRK", title: "Advanced Search &amp; Thermal Lifesign Audits", desc: "Scans structural debris using hyper-spectral FLIR imaging and acoustic vibration filters to pinpoint survivors in structural voids." },
              { index: "03", category: "TRIAGE_FLOW", title: "Predictive Resource Allocation", desc: "Coordinates casualty distribution metrics synchronously with nearby medical center capacities, preventing critical trauma overloads." }
            ].map((mod, i) => (
              <div key={i} className="p-6 bg-white border border-[#ECEAE2] rounded-none space-y-4 shadow-sm hover:border-[#D62828]/50 transition-colors duration-200">
                <div className="flex justify-between items-center text-[10px] font-mono">
                  <span className="text-[#D62828] px-2.5 py-0.5 bg-[#D62828]/5 border border-[#D62828]/20 font-bold">{mod.category}</span>
                  <span className="text-zinc-400 font-bold">REF_ID // M-{mod.index}</span>
                </div>
                <h4 className="text-base font-serif font-bold text-[#141B25] tracking-wide">{mod.title}</h4>
                <p className="font-sans text-xs text-[#556070] leading-relaxed font-light">{mod.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 03: DISRUPTION LOGS & TIMELINE INTEGRITY LEDGER */}
      <section id="disruption-ledger" className="py-24 px-6 lg:px-16 bg-white border-b border-[#ECEAE2]">
        <div className="max-w-[1600px] mx-auto font-mono">
          
          <div className="border-b border-[#ECEAE2] pb-4 mb-10">
            <span className="text-[#F77F00] text-xs uppercase tracking-[0.25em] block">// LEDGER PROTOCOL ARCHIVE</span>
            <h3 className="text-xl font-bold text-[#141B25] tracking-tight">Automated Inter-Agency Dispatch Incident Logs</h3>
          </div>

          <div className="overflow-x-auto border border-[#ECEAE2] bg-[#FAF9F5]">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-white border-b border-[#ECEAE2] text-[#6C7684] uppercase tracking-wider text-[10px]">
                  <th className="p-4">Time Interval</th>
                  <th className="p-4">Incident Tracker</th>
                  <th className="p-4">Geospatial Target</th>
                  <th className="p-4">Displacement Parameter</th>
                  <th className="p-4">Autonomous AI Action Protocol Taken</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECEAE2] text-[#141B25]">
                {operationalLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-white transition-colors">
                    <td className="p-4 text-zinc-400 font-bold">{log.timecode}</td>
                    <td className="p-4 text-[#D62828] font-bold">{log.id}</td>
                    <td className="p-4 text-zinc-500">{log.coordinate}</td>
                    <td className="p-4">
                      <span className="text-[#141B25] font-bold block">{log.alert}</span>
                    </td>
                    <td className="p-4 font-sans text-[#556070] text-xs font-light max-w-md">{log.actionTaken}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* SECTION 04: COMMISSION REQUISITION ENVELOPE (FORM DECK) */}
      <section id="requisition-form" className="py-24 px-6 lg:px-16 bg-[#FAF9F5] relative z-20">
        <div className="max-w-3xl mx-auto space-y-12">
          
          <div className="text-center space-y-3 font-mono">
            <span className="text-[#D62828] text-xs uppercase tracking-[0.3em] block">
              [ COMMAND ENVELOPE // LEVEL_5 AUTHORIZATION ]
            </span>
            <h3 className="text-2xl lg:text-3xl font-serif font-bold text-[#141B25] tracking-tight">
              Request Emergency System Integration
            </h3>
            <p className="font-sans text-xs text-[#6C7684] max-w-md mx-auto leading-relaxed font-light">
              Submit your municipal emergency parameters to initialize remote sensor discovery logs and sync localized GIS drone arrays.
            </p>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="bg-white border border-[#ECEAE2] p-6 md:p-10 font-mono text-xs space-y-6 shadow-xl rounded-none">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase font-bold text-zinc-500">Incident Commander Email Ingress</label>
                <input 
                  type="email" 
                  required
                  placeholder="commander@crisis-response.gov" 
                  className="bg-[#FAF9F5] border border-[#ECEAE2] px-4 py-3.5 text-[#141B25] focus:outline-none focus:border-[#D62828] text-xs rounded-none transition-all"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase font-bold text-zinc-500">Primary Disaster Theater Target</label>
                <select className="bg-[#FAF9F5] border border-[#ECEAE2] px-4 py-3.5 text-[#141B25] focus:outline-none focus:border-[#D62828] text-xs rounded-none transition-all">
                  <option>Seismic Core Displacement &amp; Building Collapses</option>
                  <option>Flash Inundation Basin Overflows</option>
                  <option>Wildland-Urban Interface Fire Control</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase font-bold text-zinc-500">Operational Terrain Status &amp; Communications Context</label>
              <textarea 
                rows={4}
                placeholder="Specify requirements regarding current sensor infrastructure telemetry gaps, localized drone hardware integrations, or preferred disaster response perimeters..."
                className="bg-[#FAF9F5] border border-[#ECEAE2] px-4 py-3.5 text-[#141B25] focus:outline-none focus:border-[#D62828] text-xs rounded-none font-sans transition-all leading-relaxed font-light"
              />
            </div>

            <button type="submit" className="w-full bg-[#D62828] hover:bg-[#141B25] text-white font-bold text-xs uppercase tracking-widest py-4.5 border border-transparent transition-colors duration-200 shadow-md">
              Authorize National Security Discovery Audit &rarr;
            </button>
          </form>

        </div>
      </section>

      {/* STARK EDITORIAL INTROSPECTIVE FOOTER */}
      <footer className="bg-white border-t border-[#ECEAE2] text-zinc-500 font-mono text-[9px] py-12 px-6 lg:px-16 relative z-30">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-[#141B25] font-bold block text-xs tracking-wider uppercase font-sans">RESCUENET INCORPORATED &bull; COMMAND PANEL PROTOCOLS</span>
            <p className="font-sans text-[#6C7684] font-light max-w-2xl">
              Cognitive disaster response pipelines and dynamic drone routing logic systems. Certified compliant under international ISO 22301 business continuity standards. © 2026.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-[#141B25] font-bold">
            <a href="#" className="hover:text-[#D62828] transition-colors">UN_OCHA_COMPLIANCE_RECORDS</a>
            <a href="#" className="hover:text-[#D62828] transition-colors">NASA_DISASTER_PORTAL</a>
            <a href="#" className="hover:text-[#D62828] transition-colors">ACCESS_CLEARANCE_PRIVILEGES</a>
          </div>
        </div>
      </footer>

    </div>
  );
}