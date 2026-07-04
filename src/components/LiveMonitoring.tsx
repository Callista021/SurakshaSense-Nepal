import React, { useState } from "react";
import { MapPin, Info, RefreshCw, Radio, Flame, ShieldAlert, Cpu } from "lucide-react";
import { Device, SensorType } from "../types";

interface LiveProps {
  devices: Device[];
  simActive: boolean;
  lang: "EN" | "NE";
  theme: "dark" | "light";
}

export default function LiveMonitoring({ devices, simActive, lang, theme }: LiveProps) {
  const isDark = theme === "dark";
  const [selectedRegion, setSelectedRegion] = useState<string>("All");

  // Mock Regions for Nepal
  const regions = [
    { id: "All", nameEN: "All Nepal Regions", nameNE: "सबै नेपाल क्षेत्रहरू", coords: "0 0" },
    { id: "Kathmandu", nameEN: "Kathmandu Valley", nameNE: "काठमाडौं उपत्यका", count: 2, coordX: "190", coordY: "115" },
    { id: "Pokhara", nameEN: "Pokhara Lakeside", nameNE: "पोखरा लेकसाइड", count: 1, coordX: "140", coordY: "100" },
    { id: "Birgunj", nameEN: "Birgunj Corridor", nameNE: "वीरगञ्ज कोरिडोर", count: 1, coordX: "185", coordY: "145" },
    { id: "Janakpur", nameEN: "Janakpur Belt", nameNE: "जनकपुर बेल्ट", count: 1, coordX: "230", coordY: "155" }
  ];

  // Dynamic simulation values if active
  const lpgValue = simActive ? 420 : 62; // in PPM
  const cngValue = simActive ? 370 : 45;
  const coValue = simActive ? 180 : 12;

  // Helpers to color map points
  const getPpmStatusColor = (val: number, limit: number) => {
    if (val > limit) return "text-red-500 stroke-red-500 fill-red-500";
    if (val > limit * 0.5) return "text-amber-500 stroke-amber-500 fill-amber-500";
    return "text-emerald-400 stroke-emerald-400 fill-emerald-400";
  };

  const getPpmBgColor = (val: number, limit: number) => {
    if (val > limit) return "bg-red-500/20 text-red-400 border-red-500/30";
    if (val > limit * 0.5) return "bg-amber-500/20 text-amber-400 border-amber-500/30";
    return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
  };

  const content = {
    EN: {
      title: "Real-Time GIS Air Quality Centroid",
      subtitle: "Independent dual-polling sensor array live density monitoring for South Asia",
      selectLabel: "Select active regional administrative sector:",
      gases: "Gaseous Density Polling Dials",
      lpgLabel: "Liquefied Petroleum Gas (LPG)",
      cngLabel: "Compressed Natural Gas (CNG)",
      coLabel: "Carbon Monoxide (CO)",
      mapLabel: "Nepal Spatial IoT Node Map",
      mapNotice: "Click on interactive regional hubs to filter nodes",
      calibrationStatus: "Continuous calibration status is active."
    },
    NE: {
      title: "वास्तविक-समय GIS वायु गुणस्तर सेन्ट्रोइड",
      subtitle: "नेपाल तथा दक्षिण एसियाको लागि स्वतन्त्र दोहोरो-पोलिंग सेन्सर वायु स्तर",
      selectLabel: "सक्रिय क्षेत्रीय प्रशासनिक क्षेत्र छनोट गर्नुहोस्:",
      gases: "ग्यास घनत्व पोलिंग डायलहरू",
      lpgLabel: "तरलीकृत पेट्रोलियम ग्यास (LPG)",
      cngLabel: "कम्प्रेस गरिएको प्राकृतिक ग्यास (CNG)",
      coLabel: "कार्बन मोनोअक्साइड (CO)",
      mapLabel: "नेपाल स्थानिक आईओटी नोड नक्शा",
      mapNotice: "नोडहरू फिल्टर गर्न अन्तरक्रियात्मक क्षेत्रीय हबहरूमा क्लिक गर्नुहोस्",
      calibrationStatus: "निरन्तर परीक्षण र क्यालिब्रेसन सक्रिय अवस्थामा छ।"
    }
  }[lang];

  return (
    <div className="space-y-6" id="live-monitoring-container">
      
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className={`font-display font-black text-xl tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
            {content.title}
          </h2>
          <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`}>
            {content.subtitle}
          </p>
        </div>
        
        {/* Region selector dropdown */}
        <div className="flex items-center gap-2">
          <span className={`text-[10px] font-mono ${isDark ? "text-slate-500" : "text-slate-450"}`}>{content.selectLabel}</span>
          <select 
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border focus:outline-none focus:ring-1 focus:ring-emerald-400 cursor-pointer ${
              isDark ? "bg-slate-900 border-slate-800 text-slate-200" : "bg-white border-slate-250 text-slate-900"
            }`}
          >
            {regions.map(r => (
              <option key={r.id} value={r.id}>
                {lang === "EN" ? r.nameEN : r.nameNE}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Grid: Dials & Spatial Interactive Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Polling dials (4 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className={`p-4 rounded-xl border ${isDark ? "bg-slate-950/40 border-slate-850" : "bg-white border-slate-200"} space-y-4`}>
            <span className={`text-[10px] font-mono uppercase tracking-widest block ${isDark ? "text-slate-500" : "text-slate-400"}`}>
              {content.gases}
            </span>

            {/* LPG Progress bar dial */}
            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <span className={`text-xs font-semibold ${isDark ? "text-slate-300" : "text-slate-700"}`}>{content.lpgLabel}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${getPpmBgColor(lpgValue, 150)}`}>
                  {lpgValue} PPM
                </span>
              </div>
              <div className="w-full bg-slate-950/40 rounded-full h-2 overflow-hidden border border-slate-500/5">
                <div 
                  className={`h-full transition-all duration-300 ${simActive ? "bg-red-500 animate-pulse" : "bg-emerald-400"}`}
                  style={{ width: `${Math.min(100, (lpgValue / 500) * 100)}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-[9px] font-mono text-slate-500">
                <span>0 PPM (Zero Traces)</span>
                <span>Threshold Limit: 150 PPM</span>
              </div>
            </div>

            {/* CNG Progress bar dial */}
            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <span className={`text-xs font-semibold ${isDark ? "text-slate-300" : "text-slate-700"}`}>{content.cngLabel}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${getPpmBgColor(cngValue, 100)}`}>
                  {cngValue} PPM
                </span>
              </div>
              <div className="w-full bg-slate-950/40 rounded-full h-2 overflow-hidden border border-slate-500/5">
                <div 
                  className={`h-full transition-all duration-300 ${simActive ? "bg-amber-500 animate-pulse" : "bg-emerald-400"}`}
                  style={{ width: `${Math.min(100, (cngValue / 500) * 100)}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-[9px] font-mono text-slate-500">
                <span>0 PPM (Zero Traces)</span>
                <span>Threshold Limit: 100 PPM</span>
              </div>
            </div>

            {/* Carbon Monoxide dials */}
            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <span className={`text-xs font-semibold ${isDark ? "text-slate-300" : "text-slate-700"}`}>{content.coLabel}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${getPpmBgColor(coValue, 50)}`}>
                  {coValue} PPM
                </span>
              </div>
              <div className="w-full bg-slate-950/40 rounded-full h-2 overflow-hidden border border-slate-500/5">
                <div 
                  className={`h-full transition-all duration-300 ${simActive ? "bg-red-600 animate-pulse" : "bg-emerald-400"}`}
                  style={{ width: `${Math.min(100, (coValue / 200) * 100)}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-[9px] font-mono text-slate-500">
                <span>0 PPM (Zero Traces)</span>
                <span>Threshold Limit: 50 PPM</span>
              </div>
            </div>

          </div>

          {/* Quick specs helper */}
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex gap-3 text-xs">
            <Radio className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5 animate-pulse" />
            <div className="space-y-1">
              <span className="font-bold text-emerald-300 block">{lang === "EN" ? "Dual Polling Online" : "दोहोरो पोलिंग अनलाइन"}</span>
              <p className="text-[10px] text-emerald-400/80 leading-relaxed">
                {content.calibrationStatus} MQ sensors recalibrate baseline resistance every 30 seconds to maintain high accuracy and drift balance.
              </p>
            </div>
          </div>
        </div>

        {/* Spatial Nepal Interactive SVG Map (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col">
          <div className={`p-5 rounded-xl border flex-1 flex flex-col justify-between ${
            isDark ? "bg-slate-900/40 border-slate-850 text-white" : "bg-white border-slate-200 text-slate-950"
          }`}>
            <div className="flex justify-between items-center mb-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 block">GIS SECTOR</span>
                <h3 className="font-display font-extrabold text-sm">{content.mapLabel}</h3>
              </div>
              <span className={`text-[10px] font-mono px-2 py-1 bg-slate-950/40 rounded border border-slate-500/5`}>
                {lang === "EN" ? "Interactive GIS Vector" : "स्थानिक अन्तरक्रियात्मक भेक्टर नक्शाि"}
              </span>
            </div>

            {/* The Nepal Map SVG Illustration with clickable nodes */}
            <div className="relative border border-slate-500/10 bg-slate-950/60 rounded-xl p-4 flex items-center justify-center min-h-[220px]">
              
              <svg 
                viewBox="0 0 350 200" 
                className="w-full max-w-lg filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Simulated contour boundaries of Nepal map */}
                <path 
                  d="M10 80L30 50L80 40L140 30L200 45L250 55L310 65L340 90L335 120L310 135L260 160L210 150L180 165L120 150L75 140L35 130L10 110V80Z" 
                  fill={isDark ? "#0f172a" : "#cbd5e1"} 
                  stroke={isDark ? "#334155" : "#94a3b8"} 
                  strokeWidth="1.5"
                  strokeLinejoin="round" 
                />
                
                {/* Grid guidelines for datadog look */}
                <line x1="50" y1="20" x2="50" y2="180" stroke="#334155" strokeWidth="0.5" strokeDasharray="3 3"/>
                <line x1="150" y1="20" x2="150" y2="180" stroke="#334155" strokeWidth="0.5" strokeDasharray="3 3"/>
                <line x1="250" y1="20" x2="250" y2="180" stroke="#334155" strokeWidth="0.5" strokeDasharray="3 3"/>
                <line x1="10" y1="100" x2="340" y2="100" stroke="#334155" strokeWidth="0.5" strokeDasharray="3 3"/>

                {/* Himalayan Ridge Label */}
                <text x="50" y="32" fill="#475569" fontSize="6px" fontFamily="monospace">HIMALAYAN FRUCTOSE CO-ORDINATE SYSTEM</text>
                
                <text x="280" y="185" fill="#475569" fontSize="6px" fontFamily="monospace">MAP REF: NP-2026-I4</text>

                {/* Plot the clickable regional hotspots of SurakshaSense sensors */}
                {regions.filter(r => r.id !== "All").map((r) => {
                  const isActive = selectedRegion === "All" || selectedRegion === r.id;
                  const x = parseInt(r.coordX || "50");
                  const y = parseInt(r.coordY || "50");
                  
                  // Render sensor dot
                  return (
                    <g 
                      key={r.id} 
                      className={`cursor-pointer group transition-opacity ${isActive ? "opacity-100" : "opacity-35"}`}
                      onClick={() => setSelectedRegion(r.id)}
                    >
                      {/* Pulse circle */}
                      <circle 
                        cx={x} 
                        cy={y} 
                        r="8" 
                        className={simActive && r.id === "Kathmandu" ? "fill-red-500/40 animate-ping" : "fill-emerald-500/20 animate-ping"} 
                      />
                      {/* Core circle */}
                      <circle 
                        cx={x} 
                        cy={y} 
                        r="3.5" 
                        className={simActive && r.id === "Kathmandu" ? "fill-red-500 stroke-red-200 text-xs" : "fill-emerald-400 stroke-emerald-100 text-xs"}
                        strokeWidth="1"
                      />
                      
                      {/* Text node label */}
                      <text 
                        x={x + 7} 
                        y={y + 3} 
                        fill={isDark ? "#94a3b8" : "#334155"} 
                        fontSize="7px" 
                        fontFamily="monospace"
                        className="font-bold tracking-tight select-none pointer-events-none"
                      >
                        {lang === "EN" ? r.nameEN : r.nameNE}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Floating Reset Region indicator */}
              {selectedRegion !== "All" && (
                <button 
                  onClick={() => setSelectedRegion("All")}
                  className="absolute bottom-3 left-3 px-2 py-1 bg-slate-900 border border-slate-800 text-[10px] font-mono rounded hover:bg-slate-800 cursor-pointer text-slate-300"
                >
                  ← Reset Map Sector Filter
                </button>
              )}
            </div>

            <p className={`text-[10px] font-mono text-center mt-3 ${isDark ? "text-slate-500" : "text-slate-450"}`}>
              <Info className="h-3 w-3 inline mr-1 text-slate-400" />
              {content.mapNotice}
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
