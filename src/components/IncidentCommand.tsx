import React from "react";
import { AlertTriangle, ShieldCheck, Flame, Radio, BellRing, Navigation, FileText, Ban } from "lucide-react";
import { Alert, AlertStatus, AlertLevel } from "../types";

interface IncidentProps {
  alerts: Alert[];
  simActive: boolean;
  valveClosed: boolean;
  lang: "EN" | "NE";
  theme: "dark" | "light";
  onToggleSimulation: () => void;
  onToggleValve: () => void;
  onResolveAlert: (id: string) => void;
}

export default function IncidentCommand({
  alerts,
  simActive,
  valveClosed,
  lang,
  theme,
  onToggleSimulation,
  onToggleValve,
  onResolveAlert
}: IncidentProps) {
  const isDark = theme === "dark";

  const content = {
    EN: {
      title: "Tactical Incident Command Center",
      subtitle: "Enterprise central node dispatch and automatic solenoid valve status",
      simBtnOn: "Deactivate Anomaly Simulation",
      simBtnOff: "Simulate Gas Leak Emergency",
      valveOpenBtn: "Override Shutoff (OPEN VALVE)",
      valveClosedBtn: "Emergency Lock (SHUT VALVE)",
      leakAlertsHeading: "Live Emergency Alert Incidents Tracker",
      emptyLogs: "No active hazard alarms documented. Environment represents perfect safety posture.",
      resolveIcon: "Resolve Incident",
      dispatchService: "Metropolitan Fire Rescue dispatched with high-priority sirens. Direct API link active."
    },
    NE: {
      title: "रणनीतिक घटना कमाण्ड केन्द्र",
      subtitle: "इन्टरप्राइज केन्द्रीय नोड प्रेषण र स्वचालित सोलेनोइड कप्ट भल्भ स्थिति",
      simBtnOn: "सिमुलेसन निष्क्रिय गर्नुहोस्",
      simBtnOff: "ग्यास चुहावट आपतकाल सिमुलेट गर्नुहोस्",
      valveOpenBtn: "भल्भ खोल्नुहोस् (म्यानुअल खुला)",
      valveClosedBtn: "सङ्कटकालीन भल्भ बन्द कमाण्ड",
      leakAlertsHeading: "लाइभ आपतकालीन ग्यास चुहावट घटना ट्र्याकर",
      emptyLogs: "कुनै सक्रिय अलार्म वा ग्यास चुहावट संकेत रेकर्ड गरिएको छैन।",
      resolveIcon: "समस्या समाधान भएको पुष्टि",
      dispatchService: "महानगर दमकल विभाग टोली प्रेषित गरिएको छ। प्रत्यक्ष एपीआई लिङ्क सक्रिय छ।"
    }
  }[lang];

  return (
    <div className="space-y-6" id="incident-command-container">
      
      {/* Title */}
      <div>
        <h2 className={`font-display font-black text-xl tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
          {content.title}
        </h2>
        <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`}>
          {content.subtitle}
        </p>
      </div>

      {/* Main Grid: Control panel (5 Cols) vs Active alerts (7 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Controls Panel */}
        <div className="lg:col-span-5 space-y-4">
          <div className={`p-5 rounded-xl border ${isDark ? "bg-slate-900/40 border-slate-850" : "bg-white border-slate-200"}`}>
            <span className={`text-[10px] font-mono uppercase tracking-widest block mb-4 ${isDark ? "text-slate-500" : "text-slate-450"}`}>
              Emergency Broadcast Controls
            </span>

            <div className="space-y-4">
              {/* Simulation Toggle */}
              <div className="space-y-1.5">
                <span className={`text-xs font-semibold block ${isDark ? "text-slate-300" : "text-slate-800"}`}>
                  {lang === "EN" ? "Simulate Live Disaster Incidents" : "लाइभ जोखिम आपतकालीन अवस्था सिमुलेट"}
                </span>
                <button
                  onClick={onToggleSimulation}
                  className={`w-full py-3 rounded-lg text-xs font-bold font-mono transition cursor-pointer flex items-center justify-center gap-1.5 ${
                    simActive 
                      ? "bg-red-500 hover:bg-red-400 text-slate-950 shadow-lg shadow-red-500/20"
                      : "bg-slate-800 hover:bg-slate-755 text-slate-300 border border-slate-700"
                  }`}
                  id="btn-simulate-leak"
                >
                  <AlertTriangle className="h-4 w-4 shrink-0 animate-pulse" />
                  {simActive ? content.simBtnOn : content.simBtnOff}
                </button>
              </div>

              {/* Solenoid Valve Control */}
              <div className="space-y-1.5 pt-2 border-t border-slate-500/10">
                <span className={`text-xs font-semibold block ${isDark ? "text-slate-300" : "text-slate-800"}`}>
                  {lang === "EN" ? "Magnetic Solenoid Actuator Relay Override" : "म्याग्नेटिक सोलेनोइड रिले कप्ट भल्भ कमाण्ड"}
                </span>
                <button
                  onClick={onToggleValve}
                  className={`w-full py-3 rounded-lg text-xs font-bold font-mono transition cursor-pointer flex items-center justify-center gap-1.5 ${
                    valveClosed 
                      ? "bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20"
                      : "bg-red-500 hover:bg-red-400 text-slate-950 shadow-lg shadow-red-500/20"
                  }`}
                  id="btn-toggle-valve"
                >
                  <Flame className="h-4 w-4 shrink-0" />
                  {valveClosed ? content.valveOpenBtn : content.valveClosedBtn}
                </button>
                <div className="flex justify-between text-[9px] font-mono text-slate-500 pt-1">
                  <span>Current Physical Valve:</span>
                  <span className={valveClosed ? "text-red-400 font-bold" : "text-emerald-400 font-bold"}>
                    {valveClosed ? "CLOSED (SHUT VALVE)" : "OPEN (FLOWING)"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Emergency dispatch banner */}
          {simActive && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex gap-3 text-xs text-red-300">
              <BellRing className="h-5 w-5 text-red-400 shrink-0 mt-0.5 animate-bounce" />
              <div className="space-y-1">
                <span className="font-bold block uppercase">{lang === "EN" ? "Dispatch Stream active" : "दमकल प्रेषण प्रवाह सक्रिय"}</span>
                <p className="text-[10px] text-red-300/80 leading-relaxed">
                  {content.dispatchService}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Live Active Alarms logs List (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col">
          <div className={`p-5 rounded-xl border flex-1 ${
            isDark ? "bg-slate-900/40 border-slate-850" : "bg-white border-slate-200"
          }`}>
            <h3 className={`font-display font-extrabold text-sm mb-4 ${isDark ? "text-slate-200" : "text-slate-800"}`}>
              {content.leakAlertsHeading}
            </h3>

            {/* Alert List Rows */}
            <div className="space-y-3">
              {alerts.length === 0 ? (
                <div className="p-8 text-center text-slate-500 text-xs py-12">
                  <ShieldCheck className="h-10 w-10 text-emerald-400/30 mx-auto mb-3" />
                  {content.emptyLogs}
                </div>
              ) : (
                alerts.map((al) => {
                  const isActive = al.status === "ACTIVE";
                  const isCritical = al.level === "CRITICAL";
                  
                  return (
                    <div 
                      key={al.id} 
                      className={`p-4 rounded-xl border transition-all ${
                        isActive 
                          ? isCritical 
                            ? "bg-red-500/10 border-red-500/40 text-red-200" 
                            : "bg-amber-500/5 border-amber-500/40 text-amber-200"
                          : isDark 
                            ? "bg-slate-950/40 border-slate-850 text-slate-400" 
                            : "bg-slate-50 border-slate-200 text-slate-600"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-bold ${
                              isActive 
                                ? isCritical 
                                  ? "bg-red-500 text-slate-950 font-black animate-pulse" 
                                  : "bg-amber-500 text-slate-950"
                                : "bg-slate-800 text-slate-400"
                            }`}>
                              {al.level}
                            </span>
                            <span className="font-display font-extrabold text-xs">
                              {al.deviceId === "dev-1" ? (lang === "EN" ? "Kitchen Main Stove Range" : "मुख्य चुलो क्षेत्र") : "Storage Unit B"}
                            </span>
                          </div>
                          
                          <p className="text-[11px] leading-relaxed">
                            {lang === "EN" ? al.description : `ग्यास चुहावट घटना चेतावनी: ${al.description}`}
                          </p>
                          
                          <span className="text-[10px] font-mono block text-slate-500 mt-1">
                            Detected: {new Date(al.detectedAt).toLocaleTimeString()} • Sensor Index: {al.sensorId}
                          </span>
                        </div>

                        {/* Action buttons */}
                        {isActive ? (
                          <button
                            onClick={() => onResolveAlert(al.id)}
                            className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[10px] font-mono font-black rounded-lg cursor-pointer transition uppercase"
                          >
                            Resolve
                          </button>
                        ) : (
                          <span className="text-[9px] font-mono text-emerald-400 block px-2.5 py-1 bg-emerald-500/10 rounded">
                            RESOLVED
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
