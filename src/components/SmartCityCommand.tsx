import React, { useState } from "react";
import { Building2, ShieldAlert, Cpu, Radio, Map, BarChart2, Info, CheckCircle2 } from "lucide-react";

interface SmartCityProps {
  lang: "EN" | "NE";
  theme: "dark" | "light";
}

export default function SmartCityCommand({ lang, theme }: SmartCityProps) {
  const isDark = theme === "dark";

  // Mock regional hazard parameters for Nepal municipal districts
  const districts = [
    { name: "Kathmandu Metro Ward 1-12", devices: 48, status: "Ideal", hazardLevel: "Low", index: "0.02" },
    { name: "Lalitpur Heights Grid A", devices: 22, status: "Ideal", hazardLevel: "Low", index: "0.01" },
    { name: "Kaski Pokhara Lakeside", devices: 34, status: "Ideal", hazardLevel: "Low", index: "0.03" },
    { name: "Birgunj Industrial Ward 2", devices: 18, status: "Ideal", hazardLevel: "Low", index: "0.02" }
  ];

  const content = {
    EN: {
      title: "Municipal Smart City Command Matrix",
      subtitle: "Government command center for district gas levels, regional heatmaps, and disaster containment logs",
      districtHeading: "Nepal Administrative Safety Districts",
      heatmapTitle: "Regional Hazard Density Map index",
      heatmapNotice: "Data synced in partnership with Nepal Ministry of Information Communication Technology",
      governmentFormat: "Government Report Formats Approved",
      glaHeading: "Central containment protocols are currently set to level 1 safety defaults."
    },
    NE: {
      title: "प्रादेशिक स्मार्ट सिटी कमाण्ड म्याट्रिक्स",
      subtitle: "जिल्ला स्तरमा सुरक्षा सूचक, क्षेत्रीय जोखिम नक्शा, र सरकारी विपद् व्यवस्थापन नियन्त्रण केन्द्र",
      districtHeading: "नेपाल प्रशासनिक सुरक्षा क्षेत्र र जिल्लाहरू",
      heatmapTitle: "क्षेत्रीय जोखिम घनत्व सूचक म्याट्रिक्स",
      heatmapNotice: "सूचना तथा सञ्चार प्रविधि मन्त्रालय (नेपाल सरकार) सँगको समन्वयमा डाटा स्वचालित अपडेट छ।",
      governmentFormat: "सरकारी रिपोर्ट ढाँचा अनुसार प्रमाणीकरण सम्पन्न",
      glaHeading: "केन्द्रीय प्रादेशिक नियन्त्रण प्रोटोकलहरू अहिले स्तर १ सुरक्षा नीतिमा छन्।"
    }
  }[lang];

  return (
    <div className="space-y-6" id="smart-city-command-container">
      
      {/* Title */}
      <div>
        <h2 className={`font-display font-black text-xl tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
          {content.title}
        </h2>
        <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`}>
          {content.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* District list (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className={`p-5 rounded-xl border ${isDark ? "bg-slate-900/40 border-slate-850" : "bg-white border-slate-200"}`}>
            <span className={`text-[10px] font-mono uppercase tracking-widest block mb-4 ${isDark ? "text-slate-500" : "text-slate-450"}`}>
              {content.districtHeading}
            </span>

            {/* List districts */}
            <div className="space-y-3">
              {districts.map(dist => (
                <div key={dist.name} className="p-3 bg-slate-950/40 border border-slate-500/5 rounded-lg flex justify-between items-center text-xs">
                  <div className="space-y-1">
                    <span className={`font-extrabold block text-xs ${isDark ? "text-white" : "text-slate-950"}`}>{dist.name}</span>
                    <span className="text-[10px] text-slate-500 font-mono">{dist.devices} Active SurakshaSense IoT Nodes</span>
                  </div>
                  <div className="text-right">
                    <span className="text-emerald-400 font-extrabold font-mono text-[11px] block">
                      ● Index {dist.index} ({dist.hazardLevel})
                    </span>
                    <span className="text-[9px] text-slate-500 uppercase font-mono block">Status: {dist.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Heatmap & gov certificate details (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className={`p-5 rounded-xl border flex flex-col justify-between h-full ${
            isDark ? "bg-slate-950/45 border-slate-850 text-white" : "bg-white border-slate-200 text-slate-950"
          }`}>
            
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <BarChart2 className="h-5 w-5 text-emerald-400 animate-pulse" />
                <h3 className="font-display font-extrabold text-sm tracking-tight">{content.heatmapTitle}</h3>
              </div>

              <p className={`text-xs leading-relaxed ${isDark ? "text-slate-300" : "text-slate-705"}`}>
                {content.glaHeading} Regional telemetry is mapped in standard coordinates to calculate early leakage indexes in multi-story residential blocks.
              </p>

              {/* Govt approval info badge */}
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg flex gap-2.5 items-center text-emerald-400">
                <CheckCircle2 className="h-5 w-5 animate-pulse shrink-0" />
                <div className="text-[11px] leading-snug">
                  <span className="font-bold block">{content.governmentFormat}</span>
                  <span className="text-[10px] text-emerald-400/80 block mt-0.5">Approved under Nepal Smart Cities framework.</span>
                </div>
              </div>
            </div>

            <p className={`text-[10px] font-mono mt-3 ${isDark ? "text-slate-500" : "text-slate-450"}`}>
              <Info className="h-3.5 w-3.5 inline mr-1 text-slate-400" />
              {content.heatmapNotice}
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
