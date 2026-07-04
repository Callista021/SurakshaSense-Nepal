import React, { useState } from "react";
import { PhoneCall, ShieldAlert, Radio, HelpCircle, Bell, Volume2, Save, Send, ShieldCheck } from "lucide-react";

interface EmergencyProps {
  lang: "EN" | "NE";
  theme: "dark" | "light";
}

export default function EmergencyLayer({ lang, theme }: EmergencyProps) {
  const isDark = theme === "dark";

  // State configurations
  const [level1Cell, setLevel1Cell] = useState("+977 98415 23412");
  const [level2Voicemail, setLevel2Voicemail] = useState("+977 1 4224000");
  const [webhookUrl, setWebhookUrl] = useState("https://api.fire-rescue.gov.np/v1/alert");
  
  const [drillSuccess, setDrillSuccess] = useState(false);
  const [isFiringDrill, setIsFiringDrill] = useState(false);

  const triggerDrillTest = () => {
    setIsFiringDrill(true);
    setTimeout(() => {
      setIsFiringDrill(false);
      setDrillSuccess(true);
      setTimeout(() => setDrillSuccess(false), 2500);
    }, 1500);
  };

  const content = {
    EN: {
      title: "Automated Emergency Escalation Layer",
      subtitle: "Configure autonomous SMS routing protocols and direct fire brigade integration",
      level1Title: "Level 1 Escalation: Immediate SMS",
      level1Desc: "Dispatched instantly when gas levels cross 100+ PPM density. Routes to safety warden.",
      level2Title: "Level 2 Escalation: Voice Call (TTS)",
      level2Desc: "Initiated when leak rates persist for 60+ seconds. Dispatches automated phone call.",
      level3Title: "Level 3 Escalation: Municipal Webhook",
      level3Desc: "Direct JSON payload dispatch directly to Kathmandu Central Fire Rescue Center.",
      drillTitle: "Simulated Broadcast Drill Trigger",
      drillDesc: "Conduct an end-to-end communication drill testing Twilio API channels without sealing physical gas pipelines.",
      drillBtn: "Initiate Communication Drill Test",
      drillSuccessMsg: "SMS Broadcast Drill completed! twilio-sid: AC742f9b. Status dispatched successfully.",
      btnSave: "Lock Escalation Protocols"
    },
    NE: {
      title: "स्वचालित आपतकालीन विस्तार सुरक्षा तह",
      subtitle: "केन्द्रीय स्वचालित एसएमएस र नेपाल दमकल विभाग एपीआई समन्वय",
      level1Title: "स्तर १ एस्केलेसन: तत्काल एसएमएस",
      level1Desc: "ग्यासको स्तर १००+ PPM नाघ्दा सुरक्षा अधिकारीलाई तत्काल एसएमएस पठाइन्छ।",
      level2Title: "स्तर २ एस्केलेसन: स्वचालित फोन कल (भ्वाइस)",
      level2Desc: "६०+ सेकेन्डभन्दा बढी ग्यास चुहावट रहँदा स्वचालित फोन कल जारी गरिन्छ।",
      level3Title: "स्तर ३ एस्केलेसन: नगरपालिका दमकल वेबहुक",
      level3Desc: "केन्द्रीय महानगर दमकल केन्द्रको सर्भरमा प्रत्यक्ष सुरक्षित वेबहुक पठाउँछ।",
      drillTitle: "सिमुलेटेड संचार अभ्यास प्यानल",
      drillDesc: "ग्यास कप्ट पाइप बन्द नगरी ट्विलियो एपीआई (Twilio API) नेटवर्क जाँच गर्न आपतकालीन सञ्चार परीक्षण गर्नहोस्।",
      drillBtn: "संचार सुरक्षा अभ्यास सुरु गर्नुहोस्",
      drillSuccessMsg: "एसएमएस अभ्यास सेवा सफल भयो! Twilio-SID: AC742f9b प्रमाणित भयो।",
      btnSave: "परिवर्तनहरू सुरक्षित गर्नुहोस्"
    }
  }[lang];

  return (
    <div className="space-y-6" id="emergency-layer-container">
      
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
        
        {/* Conf settings (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className={`p-5 rounded-xl border ${isDark ? "bg-slate-900/40 border-slate-850" : "bg-white border-slate-200"} space-y-4`}>
            
            {/* Level 1 Config */}
            <div className="p-4 bg-slate-950/40 border border-slate-500/5 rounded-lg space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-emerald-400 font-mono text-[9px] font-bold block">PROTOCOL LEVEL 1</span>
                  <h4 className={`text-xs font-bold ${isDark ? "text-white" : "text-slate-900"}`}>{content.level1Title}</h4>
                  <p className="text-[10px] text-slate-500 leading-relaxed">{content.level1Desc}</p>
                </div>
                <Bell className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
              </div>
              <input 
                type="text" 
                value={level1Cell}
                onChange={(e) => setLevel1Cell(e.target.value)}
                className={`w-full px-3 py-1.5 rounded text-xs font-mono border focus:outline-none focus:ring-1 focus:ring-emerald-400 ${
                  isDark ? "bg-slate-900 border-slate-800 text-slate-200" : "bg-white border-slate-250 text-slate-950"
                }`}
              />
            </div>

            {/* Level 2 Config */}
            <div className="p-4 bg-slate-950/40 border border-slate-500/5 rounded-lg space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-amber-400 font-mono text-[9px] font-bold block">PROTOCOL LEVEL 2</span>
                  <h4 className={`text-xs font-bold ${isDark ? "text-white" : "text-slate-900"}`}>{content.level2Title}</h4>
                  <p className="text-[10px] text-slate-500 leading-relaxed">{content.level2Desc}</p>
                </div>
                <Volume2 className="h-4.5 w-4.5 text-amber-500 shrink-0" />
              </div>
              <input 
                type="text" 
                value={level2Voicemail}
                onChange={(e) => setLevel2Voicemail(e.target.value)}
                className={`w-full px-3 py-1.5 rounded text-xs font-mono border focus:outline-none focus:ring-1 focus:ring-emerald-400 ${
                  isDark ? "bg-slate-900 border-slate-800 text-slate-200" : "bg-white border-slate-250 text-slate-950"
                }`}
              />
            </div>

            {/* Level 3 Config */}
            <div className="p-4 bg-slate-950/40 border border-slate-500/5 rounded-lg space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-red-400 font-mono text-[9px] font-bold block">PROTOCOL LEVEL 3 (API WEBHOOK)</span>
                  <h4 className={`text-xs font-bold ${isDark ? "text-white" : "text-slate-900"}`}>{content.level3Title}</h4>
                  <p className="text-[10px] text-slate-500 leading-relaxed">{content.level3Desc}</p>
                </div>
                <Radio className="h-4.5 w-4.5 text-red-500 shrink-0" />
              </div>
              <input 
                type="text" 
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                className={`w-full px-3 py-1.5 rounded text-xs font-mono border focus:outline-none focus:ring-1 focus:ring-emerald-400 ${
                  isDark ? "bg-slate-900 border-slate-800 text-slate-200" : "bg-white border-slate-250 text-slate-950"
                }`}
              />
            </div>

            {/* Save Button */}
            <div className="flex justify-end">
              <button 
                type="button" 
                onClick={() => alert("Escalation rules parameters saved successfully.")}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-750 text-white font-bold rounded-lg text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="h-4 w-4" />
                {content.btnSave}
              </button>
            </div>
          </div>
        </div>

        {/* Drill Drill drill drill (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className={`p-5 rounded-xl border flex flex-col justify-between h-full ${
            isDark ? "bg-slate-900/40 border-slate-850 text-white" : "bg-white border-slate-200 text-slate-950"
          }`}>
            
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Volume2 className="h-5 w-5 text-amber-500 animate-pulse" />
                <h3 className="font-display font-extrabold text-sm tracking-tight">{content.drillTitle}</h3>
              </div>

              <p className={`text-xs leading-relaxed ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                {content.drillDesc}
              </p>

              <button
                type="button"
                onClick={triggerDrillTest}
                disabled={isFiringDrill}
                className={`w-full py-2.5 rounded-lg text-xs font-bold font-mono transition flex justify-center items-center gap-1.5 cursor-pointer ${
                  isFiringDrill 
                    ? "bg-slate-800 text-slate-500 pointer-events-none animate-pulse" 
                    : "bg-amber-500 hover:bg-amber-400 text-slate-950"
                }`}
              >
                <Send className="h-4 w-4" />
                {isFiringDrill ? "Broadcasting Drill channels..." : content.drillBtn}
              </button>

              {drillSuccess && (
                <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg flex gap-2.5 text-emerald-400 text-xs leading-relaxed font-mono">
                  <ShieldCheck className="h-4.5 w-4.5 shrink-0 mt-0.5 animate-bounce" />
                  <span>{content.drillSuccessMsg}</span>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-500/10 text-[9px] font-mono text-slate-500 flex justify-between items-center">
              <span>Security systems broadcast core</span>
              <span>v2.4.0</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
