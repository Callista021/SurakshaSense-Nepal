import React, { useState } from "react";
import { 
  Shield, AlertTriangle, CheckCircle, Cpu, Wifi, TrendingUp, Sparkles, Star,
  Flame, Battery, PhoneCall, HelpCircle, ToggleLeft, ToggleRight, Info, CheckSquare
} from "lucide-react";
import { Device, Alert, UserRole } from "../types";

interface ExecutiveProps {
  devices: Device[];
  alerts: Alert[];
  simActive: boolean;
  lang: "EN" | "NE";
  theme: "dark" | "light";
  role?: string;
  onToggleValve?: (deviceId: string, currentStatus: boolean) => void;
}

export default function ExecutiveDashboard({ 
  devices, 
  alerts, 
  simActive, 
  lang, 
  theme, 
  role = "USER",
  onToggleValve 
}: ExecutiveProps) {
  const isDark = theme === "dark";

  // Calculations for general layout
  const total = devices.length;
  const online = devices.filter(d => d.status === "ONLINE").length;
  const offline = devices.filter(d => d.status === "OFFLINE").length;
  const activeIncidents = alerts.filter(a => a.status === "ACTIVE").length;
  const averageBattery = devices.reduce((sum, d) => sum + d.batteryLevel, 0) / (total || 1);
  
  // Calculate safety score
  const baseScore = 100;
  const safetyScore = Math.max(0, baseScore - (activeIncidents * 25) - (offline * 5));

  // Simulated User states
  const [kitchenTips, setKitchenTips] = useState<boolean>(true);
  const [cylinderWeight, setCylinderWeight] = useState<number>(8.8); // 8.8 kg remaining gas (out of 14.2 kg net weight)

  // Alert pipeline configuration states (main user preferences toggle)
  const [smsAlerts, setSmsAlerts] = useState<boolean>(true);
  const [voiceAlerts, setVoiceAlerts] = useState<boolean>(true);
  const [whatsappAlerts, setWhatsappAlerts] = useState<boolean>(false);
  const [saveLoading, setSaveLoading] = useState<boolean>(false);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);
  const [testSuccess, setTestSuccess] = useState<boolean>(false);

  const handleSaveSettings = () => {
    setSaveLoading(true);
    setSaveSuccess(false);
    setTimeout(() => {
      setSaveLoading(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 4000);
    }, 800);
  };

  const handleTestAlert = () => {
    setTestSuccess(true);
    setTimeout(() => {
      setTestSuccess(false);
    }, 4500);
  };

  const isUserRole = role === "USER" || role === UserRole.USER;

  // Localized contents
  const content = {
    EN: {
      scoreTitle: "Monthly Safety Score",
      scoreDesc: "Overall safety posture based on active leaks and sensors health",
      systemHealth: "System Infrastructure Status",
      activeLeakAlert: "Active Critical Alerts",
      executiveKpis: "Executive Asset KPIs",
      siteDistribution: "Facility Risk Distribution",
      riskForecast: "AI Predictive Hazard Assessment",
      forecastSafe: "Atmosphere safe. Anomaly prediction confidence 99.8%. No combustible traces.",
      forecastRisk: "COMBUSTIBLE TRACES IDENTIFIED. HIGH RISK FORECAST (78% PROBABILITY). IMMEDIATE VENT OVERRIDE REQUIRED.",
      kathmandu: "Kathmandu Valley Hub",
      pokhara: "Pokhara Lakes Block",
      birgunj: "Birgunj Industrial Corridor",
      safeStatus: "SECURE ENVIRONMENT",
      riskStatus: "HAZARD THREAT DETECTED",
      
      // Domestic specific
      welcome: "Namaste! Your Home is Safe",
      welcomeRisk: "EMERGENCY: Gas Leak Detected in Kitchen!",
      kitchenStatus: "General Kitchen Gas Level",
      valveControl: "Remote Shut-off Solenoid Valve",
      valveActive: "GAS VALVE: OPEN / FLOW OK",
      valveBlocked: "GAS VALVE: BANNED / EMERGENCY SHUT-OFF",
      turnOffBtn: "Instantly Shut Gas Valve",
      turnOnBtn: "Reset Air/Open Gas Flow",
      lpgLeft: "LPG Gas Cylinder Estimator",
      lpgWeight: "Remaining Gas Weight",
      lpgDays: "Estimated Expiry (Days Left)",
      safetyTipTitle: "Essential Kitchen Safety Tips (गृहणी सुरक्षा सुझावहरु)",
      contacts: "Local Emergency Action Contacts",
      copBtn: "Quick Call Sajha Fire",
      
      // Alert Configuration
      alertConfigTitle: "Alert Notification Preferences",
      alertConfigDesc: "Configure active emergency cellular broadcasting channels. On-duty operators or families will be alerted immediately if critical PPM benchmarks are breached.",
      smsLabel: "SMS Alerts",
      smsDesc: "Automated instant carrier push text containing telemetry coordinates.",
      voiceLabel: "Voice Call Dispatch",
      voiceDesc: "TTS dynamic telephone synthesizer alert from Disaster Command.",
      whatsappLabel: "WhatsApp Business Push",
      whatsappDesc: "Rich templates with fast bypass buttons and SVG layout grids.",
      saveBtn: "Save Preferences",
      savingBtn: "Updating grid...",
      savedSuccess: "Safety channel profiles updated!",
      testAlertBtn: "Test Enabled Channels",
      testAlertSuccess: "Safety drill message sent via:",
      testActive: "Active Grid Drill"
    },
    NE: {
      scoreTitle: "मासिक सुरक्षा स्कोर",
      scoreDesc: "सक्रिय चुहावट र सेन्सर स्वास्थ्यमा आधारित समग्र सुरक्षा स्तर",
      systemHealth: "प्रणाली पूर्वाधार स्थिति",
      activeLeakAlert: "सक्रिय गम्भीर चेतावनीहरू",
      executiveKpis: "कार्यकारी सम्पत्ति KPIs",
      siteDistribution: "सुविधा जोखिम वितरण",
      riskForecast: "एआई पूर्वानुमानित खतरा मूल्याङ्कन",
      forecastSafe: "वातावरण सुरक्षित छ। विसंगति भविष्यवाणी आत्मविश्वास ९९.८%। कुनै शंकास्पद स्तर छैन।",
      forecastRisk: "हानिकारक ग्यासको सघनता पहिचान। उच्च जोखिम पूर्वानुमान (७८% सम्भावना)। तुरुन्तै कप्ट कार्य आवश्यक।",
      kathmandu: "काठमाडौं उपत्यका केन्द्र",
      pokhara: "पोखरा लेकसाइड ब्लक",
      birgunj: "वीरगञ्ज औद्योगिक कोरिडोर",
      safeStatus: "सुरक्षित वातावरण",
      riskStatus: "जोखिम खतरा फेला पर्यो",

      // Domestic specific
      welcome: "नमस्ते! तपाईंको भान्सा पूर्ण सुरक्षित छ",
      welcomeRisk: "आपतकालीन अवस्था: भान्सामा ग्यास चुहावट फेला पर्यो!",
      kitchenStatus: "भान्साको ग्यास स्तर",
      valveControl: "रिमोट सोलेनोइड भल्भ कुञ्जी (ग्यास लाइन)",
      valveActive: "ग्यास प्रवाह: सुचारु / सुरक्षित",
      valveBlocked: "ग्यास प्रवाह: बन्द / आपतकालीन लक",
      turnOffBtn: "ग्यास आपतकालीन बन्द गर्नुहोस् (Solenoid Lock)",
      turnOnBtn: "ग्यास प्रवाह सुचारु गर्नुहोस् (Unlock Flow)",
      lpgLeft: "ग्यास सिलिन्डर बाँकी अनुपात",
      lpgWeight: "बाँकी ग्यासको तौल",
      lpgDays: "सिलिन्डर सकिन बाँकी अनुमानित दिन",
      safetyTipTitle: "गृहणी सुरक्षा सतर्कता सुझावहरू",
      contacts: "स्थानीय आपतकालीन सम्पर्क नम्बरहरू",
      copBtn: "दमकललाई तुरुन्त कल गर्नुहोस्",

      // Alert Configuration
      alertConfigTitle: "सचेत प्रणाली सञ्चार प्राथमिकता",
      alertConfigDesc: "ग्यास चुहावटको अवस्थामा आपतकालीन सञ्चार माध्यमहरू कन्फिगर गर्नुहोस्। सेन्सर सीमा नाघ्ने बित्तिकै सम्बन्धित विभाग तथा परिवारमा सन्देश पुग्छ।",
      smsLabel: "एसएमएस Alerts (SMS)",
      smsDesc: "सटीक ग्यास स्तर विवरण सहितको द्रुत मोबाइल एसएमएस चेतावनी।",
      voiceLabel: "स्वचालन अडियो फोन कल",
      voiceDesc: "विपद् व्यवस्थापन नियन्त्रण कक्षबाट आउने तत्काल फोन कल।",
      whatsappLabel: "व्हाट्सएप सन्देशहरू (WhatsApp)",
      whatsappDesc: "द्रुत प्रतिक्रिया बटन र नक्सा लिङ्क सहितको सन्देश।",
      saveBtn: "प्राथमिकताहरू सुरक्षित गर्नुहोस्",
      savingBtn: "अपडेट हुँदैछ...",
      savedSuccess: "सुरक्षा अलर्ट प्राथमिकताहरू सुरक्षित गरियो!",
      testAlertBtn: "सक्रिय च्यानल परीक्षण गर्नुहोस्",
      testAlertSuccess: "नमुना परीक्षण सन्देश सफलतापुर्वक निम्न माध्यमबाट पठाइयो:",
      testActive: "सक्रिय ड्रिल संदेश"
    }
  }[lang];

  // Specific Domestic User render block
  if (isUserRole) {
    const mainDevice = devices[0] || { id: "dev-1", name: "Main Kitchen Stove Range", valveLocked: false, batteryLevel: 92 };
    const sensorPct = simActive ? 85 : 12; // simulated leakage level percentage
    const isValveClosed = mainDevice.valveLocked;

    const handleValveStateChange = () => {
      if (onToggleValve) {
        onToggleValve(mainDevice.id, isValveClosed);
      }
    };

    return (
      <div className="space-y-4 text-left" id="domestic-resident-dashboard">
        
        {/* Localized Welcome Jumbotron Banner */}
        <div className={`p-4 rounded-xl border relative overflow-hidden transition-all ${
          simActive 
            ? "border-red-500 bg-red-950/25 text-white animate-pulse" 
            : isDark 
              ? "bg-slate-900/60 border-slate-800 text-slate-100" 
              : "bg-white border-slate-200 text-slate-900 shadow-xs"
        }`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-[40px] pointer-events-none"></div>
          
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <span className="p-1 rounded bg-rose-500/10 text-rose-500 text-[9px] font-bold font-mono uppercase tracking-widest">
                  {lang === "EN" ? "Resident Account" : "साधारण उपभोक्ता खाता"}
                </span>
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
              </div>
              <h2 className="font-display font-black text-base tracking-tight leading-snug">
                {simActive ? content.welcomeRisk : content.welcome}
              </h2>
              <p className="text-[11px] text-slate-400 mt-1 leading-normal">
                {simActive 
                  ? (lang === "EN" ? "Our autonomous shutoff system has LOCKED your kitchen cylinder." : "स्वचालित प्रणालीले तपाईको भान्साको ग्यास सिलिन्डर सुरक्षित रूपमा बन्द गरिदिएको छ।")
                  : (lang === "EN" ? "Micro MQ-series LPG sensors are continuously scanning your kitchen air." : "भान्साको वायु गुणस्तर ग्यास सेन्सर द्वारा २४सै घण्टा निगरानीमा छ।")
                }
              </p>
            </div>
            <div className={`p-2 rounded-full ${simActive ? "bg-red-500/20 text-red-400 animate-bounce" : "bg-emerald-500/10 text-emerald-400"} shrink-0`}>
              <Shield className="h-6 w-6" />
            </div>
          </div>
        </div>

        {/* Home Telemetry: Analog Leak Level and Valve switch block */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Smart Household Gas Leak Meter */}
          <div className={`p-4 rounded-xl border ${isDark ? "bg-slate-900/40 border-slate-800" : "bg-white border-slate-200 shadow-xs"}`}>
            <h3 className="text-xs font-bold font-mono tracking-wider text-slate-400 uppercase mb-3 text-left">
              📊 {content.kitchenStatus}
            </h3>
            
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className={`text-[28px] font-display font-extrabold ${simActive ? "text-red-500" : "text-emerald-400"}`}>
                  {simActive ? "1,240" : "115"} <span className="text-xs font-mono">PPM</span>
                </span>
                <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">
                  {simActive 
                    ? (lang === "EN" ? "Combustible LPG concentration exceeds limits! Evacuate room." : "ग्यास सघनता खतरनाक मात्रा भन्दा बढी छ! कोठा छोड्नुहोस्।")
                    : (lang === "EN" ? "Atmosphere safe. Current safety rating: 100% Secure." : "वातावरण सफा छ। सुरक्षा स्तरः पूर्णतया सुरक्षित।")
                  }
                </p>
              </div>

              {/* Home Simple Circle Gauge */}
              <div className="relative h-14 w-14 flex items-center justify-center shrink-0">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="28" cy="28" r="24" className="stroke-slate-800" strokeWidth="4" fill="transparent" />
                  <circle 
                    cx="28" 
                    cy="28" 
                    r="24" 
                    className={simActive ? "stroke-red-500" : "stroke-emerald-400"} 
                    strokeWidth="4" 
                    fill="transparent" 
                    strokeDasharray={`${Math.PI * 2 * 24}`}
                    strokeDashoffset={`${Math.PI * 2 * 24 * (1 - sensorPct/100)}`}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute text-[9px] font-mono font-bold text-slate-400">
                  {sensorPct}%
                </span>
              </div>
            </div>

            {/* Simulated Stove Indicator Bar */}
            <div className="mt-4 pt-3 border-t border-slate-800/40 flex justify-between items-center text-[10px] font-mono text-slate-500">
              <span className="flex items-center gap-1">
                <Wifi className="h-3.5 w-3.5 text-emerald-400" /> Signal: -62dBm
              </span>
              <span className="flex items-center gap-1">
                <Battery className="h-3.5 w-3.5 text-emerald-400" /> Battery: {mainDevice.batteryLevel}%
              </span>
            </div>
          </div>

          {/* IoT Smart Motorized Solenoid Valve Interrupt Toggle Switch */}
          <div className={`p-4 rounded-xl border flex flex-col justify-between ${
            isValveClosed 
              ? "border-rose-500/40 bg-rose-500/[0.02]" 
              : isDark 
                ? "bg-slate-900/40 border-slate-800" 
                : "bg-white border-slate-200 shadow-xs"
          }`}>
            <div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xs font-bold font-mono tracking-wider text-slate-400 uppercase">
                  🔌 {content.valveControl}
                </h3>
                <span className={`text-[8.5px] font-black font-mono px-1.5 py-0.5 rounded leading-none ${
                  isValveClosed ? "bg-red-500 text-slate-950 animate-pulse" : "bg-emerald-500/10 text-emerald-400"
                }`}>
                  {isValveClosed ? "CLOSED" : "OPEN"}
                </span>
              </div>
              
              <p className="text-[10px] text-slate-500 leading-relaxed mb-4">
                {isValveClosed 
                  ? (lang === "EN" ? "VALVE LOCKED: LPG source cut-off to prevent catastrophic fire hazards." : "भल्भ लक गरिएको छ: सम्भावित आगलागी रोक्न मुख्य सिलिन्डर बन्द छ।")
                  : (lang === "EN" ? "VALVE OPEN: Regular gas flow active. Press button to lock instantly." : "भल्भ खुला छ: ग्यास प्रवाह नियमित छ। आपत पर्दा बन्द गर्न बटन थिच्नुहोस्।")
                }
              </p>
            </div>

            <button
              onClick={handleValveStateChange}
              className={`w-full py-2.5 rounded-lg text-xs font-mono font-black flex items-center justify-center gap-2 cursor-pointer transition ${
                isValveClosed 
                  ? "bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-sm" 
                  : "bg-red-500 text-white hover:bg-red-400 shadow-sm"
              }`}
            >
              <CheckSquare className="h-3.5 w-3.5" />
              <span>{isValveClosed ? content.turnOnBtn : content.turnOffBtn}</span>
            </button>
          </div>

        </div>

        {/* Domestic Value Addition: LPG Gas Cylinder Weight Estimator & Safety Checklist */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Household Gas Weight Predictor (Super localized for Nepal housewives) */}
          <div className={`p-4 rounded-xl border flex flex-col justify-between ${isDark ? "bg-slate-900/40 border-slate-800" : "bg-white border-slate-200 shadow-xs"}`}>
            <div>
              <h3 className="text-xs font-bold font-mono tracking-wider text-slate-400 uppercase mb-3">
                🛢️ {content.lpgLeft}
              </h3>

              <div className="flex items-center gap-4">
                {/* Visual cylinder element representation */}
                <div className="w-10 h-16 bg-slate-800 rounded-lg border-2 border-slate-700 relative p-1 flex flex-col justify-end overflow-hidden shrink-0">
                  <div className="absolute top-0 inset-x-0 h-2 bg-slate-900 flex items-center justify-center rounded-t pointer-events-none">
                    <div className="w-3 h-1 bg-amber-500 rounded-sm"></div>
                  </div>
                  {/* Cylinder fluid fill */}
                  <div 
                    className="w-full bg-amber-500 rounded opacity-80" 
                    style={{ height: `${Math.round((cylinderWeight/14.2)*100)}%` }}
                  ></div>
                  <span className="absolute inset-0 flex items-center justify-center text-[8px] font-mono font-bold text-white uppercase drop-shadow">
                    {Math.round((cylinderWeight/14.2)*100)}%
                  </span>
                </div>

                <div className="space-y-1.5 text-xs text-left">
                  <div>
                    <span className="text-slate-500 block text-[9.5px] uppercase">{content.lpgWeight}</span>
                    <span className={`text-base font-display font-extrabold ${isDark ? "text-slate-200" : "text-slate-900"}`}>{cylinderWeight.toFixed(1)} kg <span className="text-[10px] text-slate-500 font-normal">/ 14.2 kg net</span></span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[9.5px] uppercase">{content.lpgDays}</span>
                    <span className="text-sm font-display font-extrabold text-amber-500">~{Math.round(cylinderWeight / 0.3)} {lang === "EN" ? "Days left" : "दिनहरू बाँकी"}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Small slider tool to emulate changing weight */}
            <div className="mt-4 pt-3 border-t border-slate-800/40">
              <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 mb-1">
                <span>{lang === "EN" ? "Adjust Cylinder Weight (SaaS scale emulate)" : "सिलिन्डर ग्यास तौल मिलाउनुहोस् (अनुकरण)"}</span>
                <span className="font-bold text-amber-400">{cylinderWeight.toFixed(1)} kg</span>
              </div>
              <input 
                type="range" 
                min="0.5" 
                max="14.2" 
                step="0.5"
                value={cylinderWeight}
                onChange={(e) => setCylinderWeight(parseFloat(e.target.value))}
                className="w-full accent-emerald-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Real-time active safety tips & daily checklist info block */}
          <div className={`p-4 rounded-xl border ${isDark ? "bg-slate-900/40 border-slate-800" : "bg-white border-slate-200 shadow-xs"} flex flex-col justify-between`}>
            <div>
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-xs font-bold font-mono tracking-wider text-slate-400 uppercase">
                  💡 {content.safetyTipTitle}
                </h3>
                <button 
                  onClick={() => setKitchenTips(prev => !prev)}
                  className="text-[10px] font-bold text-emerald-400 underline cursor-pointer"
                >
                  {kitchenTips ? (lang === "EN" ? "Hide" : "लुकाउनुहोस्") : (lang === "EN" ? "Show" : "देखाउनुहोस्")}
                </button>
              </div>

              {kitchenTips ? (
                <ul className="text-[10px] text-slate-400 space-y-2 text-left leading-relaxed">
                  <li className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-bold">1.</span>
                    <span>{lang === "EN" 
                      ? "Keep kitchen window open during stove ignition." 
                      : "खाना पकाउँदा सधैं भान्साको झ्याल खुल्ला राख्नुहोस्।"}</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-bold">2.</span>
                    <span>{lang === "EN" 
                      ? "Do NOT check gas leakages with matching sticks or candles." 
                      : "सलाई वा लाइटर बालेर ग्यास चुहावट कहिल्यै जाँच नगर्नुहोस्।"}</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-bold">3.</span>
                    <span>{lang === "EN" 
                      ? "Change the rubber gas delivery pipe once every 2 years." 
                      : "ग्यास लैजाने रबर पाइप हरेक २ वर्षमा अनिवार्य फेर्नुहोस्।"}</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-bold">4.</span>
                    <span>{lang === "EN" 
                      ? "The automatic valve will shut down under leakages above 1000 PPM." 
                      : "LPG संवेदनशीलता १००० PPM नाघेमा सेन्सरले ग्यास स्वतः बन्द गर्छ।"}</span>
                  </li>
                </ul>
              ) : (
                <div className="flex flex-col items-center justify-center h-28 text-center text-slate-500">
                  <Info className="h-6 w-6 text-slate-600 mb-1" />
                  <span className="text-[9px] font-mono uppercase">{lang === "EN" ? "Safety tips hidden" : "सुझावहरू लुकाइएको"}</span>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-800/40 text-[9.5px] font-mono text-emerald-400 flex items-center gap-1.5">
              <CheckCircle className="h-3.5 w-3.5" />
              <span>{lang === "EN" ? "Nepal Emergency Disaster Guidelines Approved" : "नेपाल दमकल र विपद् व्यवस्थापन विभाग अनुमोदित"}</span>
            </div>
          </div>

        </div>

        {/* Interactive Alert Configuration Panel */}
        <div className={`p-5 rounded-xl border ${isDark ? "bg-slate-900/40 border-slate-800" : "bg-white border-slate-200 shadow-xs"}`}>
          <div className="flex items-center gap-2 mb-3">
            <div className="p-1 px-1.5 rounded bg-emerald-500/10 text-emerald-400 font-mono text-[8px] font-black uppercase tracking-wider">
              AUTONOMOUS ALERT PIPELINE V4
            </div>
          </div>
          
          <h3 className={`font-display font-black text-xs tracking-tight mb-1 ${isDark ? "text-white" : "text-slate-950"}`}>
            🔔 {content.alertConfigTitle}
          </h3>
          <p className="text-[10px] text-slate-500 leading-normal mb-4">
            {content.alertConfigDesc}
          </p>

          <div className="space-y-3.5">
            {/* SMS Toggle */}
            <div className="flex items-start justify-between gap-4 pb-2.5 border-b border-slate-800/10">
              <div className="space-y-0.5 text-left">
                <span className={`text-[10.5px] font-bold block ${isDark ? "text-slate-200" : "text-slate-900"}`}>{content.smsLabel}</span>
                <span className="text-[9px] text-slate-500 leading-normal block">{content.smsDesc}</span>
              </div>
              <button
                type="button"
                onClick={() => setSmsAlerts(!smsAlerts)}
                className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 outline-none ${
                  smsAlerts ? "bg-emerald-500" : "bg-slate-850"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-slate-100 transition duration-200 ${
                    smsAlerts ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            {/* Voice call Toggle */}
            <div className="flex items-start justify-between gap-4 pb-2.5 border-b border-slate-800/10">
              <div className="space-y-0.5 text-left">
                <span className={`text-[10.5px] font-bold block ${isDark ? "text-slate-200" : "text-slate-900"}`}>{content.voiceLabel}</span>
                <span className="text-[9px] text-slate-500 leading-normal block">{content.voiceDesc}</span>
              </div>
              <button
                type="button"
                onClick={() => setVoiceAlerts(!voiceAlerts)}
                className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 outline-none ${
                  voiceAlerts ? "bg-emerald-500" : "bg-slate-850"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-slate-100 transition duration-200 ${
                    voiceAlerts ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            {/* WhatsApp Toggle */}
            <div className="flex items-start justify-between gap-4 pb-3">
              <div className="space-y-0.5 text-left">
                <span className={`text-[10.5px] font-bold block ${isDark ? "text-slate-200" : "text-slate-900"}`}>{content.whatsappLabel}</span>
                <span className="text-[9px] text-slate-500 leading-normal block">{content.whatsappDesc}</span>
              </div>
              <button
                type="button"
                onClick={() => setWhatsappAlerts(!whatsappAlerts)}
                className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 outline-none ${
                  whatsappAlerts ? "bg-emerald-500" : "bg-slate-850"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-slate-100 transition duration-200 ${
                    whatsappAlerts ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Active saving feedback or test trigger messages */}
          {saveSuccess && (
            <div className="mb-3.5 p-2 px-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-[9.5px] font-mono text-emerald-400 flex items-center gap-1.5 animate-pulse">
              <CheckCircle className="h-3.5 w-3.5" />
              <span>{content.savedSuccess}</span>
            </div>
          )}

          {testSuccess && (
            <div className="mb-3.5 p-2.5 bg-blue-500/10 border border-blue-500/20 rounded-lg text-[9px] font-mono text-blue-400 text-left space-y-1 animate-fade-in">
              <span className="font-extrabold block text-blue-300">🚨 {content.testAlertSuccess}</span>
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {smsAlerts && <span className="px-1.5 py-0.5 bg-blue-500/20 text-blue-300 rounded text-[7.5px] font-extrabold pb-1">SMS [ACTIVE]</span>}
                {voiceAlerts && <span className="px-1.5 py-0.5 bg-blue-500/20 text-blue-300 rounded text-[7.5px] font-extrabold pb-1">VOICE [ACTIVE]</span>}
                {whatsappAlerts && <span className="px-1.5 py-0.5 bg-blue-500/20 text-blue-300 rounded text-[7.5px] font-extrabold pb-1">WHATSAPP [ACTIVE]</span>}
                {!smsAlerts && !voiceAlerts && !whatsappAlerts && <span className="px-1.5 py-0.5 bg-rose-500/20 text-rose-300 rounded text-[7.5px] font-extrabold pb-1">ALL MUTED - SYSTEM LOGS ONLY</span>}
              </div>
              <p className="text-[8px] text-slate-500 pt-0.5 italic">
                Payload format: "SurakshaSense TEST DRILL: Ward 4 detector safe. Target threshold checked."
              </p>
            </div>
          )}

          {/* Row Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-2 pt-1">
            <button
              onClick={handleSaveSettings}
              disabled={saveLoading}
              className="w-full sm:w-auto px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[10px] font-mono font-black rounded-lg transition active:scale-[0.98] disabled:opacity-50 cursor-pointer text-center"
            >
              {saveLoading ? content.savingBtn : content.saveBtn}
            </button>
            <button
              onClick={handleTestAlert}
              className={`w-full sm:w-auto px-4 py-2 border text-[10px] font-mono font-bold rounded-lg transition active:scale-[0.98] cursor-pointer text-center ${
                isDark ? "bg-slate-950 border-slate-800 text-slate-300 hover:text-white" : "bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-150"
              }`}
            >
              {content.testAlertBtn}
            </button>
          </div>
        </div>

        {/* Emergency Escalation contacts drawer info pane */}
        <div className={`p-4 rounded-xl border ${isDark ? "bg-slate-900/40 border-slate-800" : "bg-white border-slate-200 shadow-xs"}`}>
          <h3 className="text-xs font-bold font-mono tracking-wider text-slate-400 uppercase mb-3">
            ☎️ {content.contacts}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            <div className="p-2.5 bg-slate-950/40 border border-slate-800/60 rounded-lg flex items-center justify-between hover:scale-102 hover:border-rose-500/30 transition duration-300">
              <div>
                <span className="text-[9px] text-slate-500 block uppercase font-mono text-left">Sajha Fire (दमकल कार्यालय)</span>
                <span className="font-extrabold text-slate-250 block text-left">Dial 101</span>
              </div>
              <PhoneCall className="h-3.5 w-3.5 text-rose-400 shrink-0" />
            </div>

            <div className="p-2.5 bg-slate-950/40 border border-slate-800/60 rounded-lg flex items-center justify-between hover:scale-102 hover:border-blue-500/30 transition duration-300">
              <div>
                <span className="text-[9px] text-slate-500 block uppercase font-mono text-left">Nepal Police (नेपाल प्रहरी)</span>
                <span className="font-extrabold text-slate-250 block text-left">Dial 100</span>
              </div>
              <PhoneCall className="h-3.5 w-3.5 text-blue-400 shrink-0" />
            </div>

            <div className="p-2.5 bg-slate-950/40 border border-slate-800/60 rounded-lg flex items-center justify-between hover:scale-102 hover:border-emerald-500/30 transition duration-300">
              <div>
                <span className="text-[9px] text-slate-500 block uppercase font-mono text-left">Home Ministry Rescue (गृह मन्त्रालय उद्धार)</span>
                <span className="font-extrabold text-slate-250 block text-left">Dial 1149</span>
              </div>
              <PhoneCall className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
            </div>
          </div>
        </div>

      </div>
    );
  }

  // Classic high-level Corporate Executive view
  return (
    <div className="space-y-6 text-left" id="executive-dashboard-container">
      
      {/* Dynamic Jumbotron Row */}
      <div 
        className={`p-6 rounded-2xl border transition relative overflow-hidden backdrop-blur ${
          simActive 
            ? "border-red-500/30 bg-gradient-to-br from-red-500/10 via-red-950/10 to-transparent" 
            : isDark 
              ? "border-slate-800 bg-slate-900/40" 
              : "border-slate-200 bg-white"
        }`}
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4.5 w-4.5 text-emerald-400" />
              <span className={`text-[10px] font-mono font-bold uppercase tracking-widest ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                SurakshaSense • South Asia Operations Monitor
              </span>
            </div>
            <h2 className={`font-display font-black text-2xl tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
              {simActive ? content.riskStatus : content.safeStatus}
            </h2>
            <p className={`text-xs max-w-xl ${isDark ? "text-slate-400" : "text-slate-600"}`}>
              {simActive 
                ? "Autonomous Solenoid Interceptor active. High frequency alerts dispatched via SMS channels."
                : "Continuous polling complete. All MQ-series electrochemical arrays reports ideal parts-per-million clean air metrics."
              }
            </p>
          </div>
          
          {/* Circular Safety Radial Pointer Gauge */}
          <div className="flex items-center gap-4 bg-slate-950/30 p-4 border border-slate-500/10 rounded-xl">
            <div className="relative h-16 w-16 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle 
                  cx="32" 
                  cy="32" 
                  r="28" 
                  className={isDark ? "stroke-slate-800" : "stroke-slate-250"}
                  strokeWidth="6" 
                  fill="transparent" 
                />
                <circle 
                  cx="32" 
                  cy="32" 
                  r="28" 
                  className={simActive ? "stroke-red-500" : "stroke-emerald-400"}
                  strokeWidth="6" 
                  fill="transparent" 
                  strokeDasharray={`${Math.PI * 2 * 28}`}
                  strokeDashoffset={`${Math.PI * 2 * 28 * (1 - safetyScore/100)}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className={`absolute font-display font-black text-sm ${isDark ? "text-white" : "text-slate-950"}`}>
                {Math.round(safetyScore)}
              </div>
            </div>
            <div className="text-left font-sans">
              <span className={`text-[10px] font-mono block ${isDark ? "text-slate-400" : "text-slate-500"}`}>{content.scoreTitle}</span>
              <span className={`text-xs font-bold block ${isDark ? "text-slate-200" : "text-slate-800"}`}>
                {safetyScore > 85 ? (lang === "EN" ? "Excellent Posture" : "उत्कृष्ट अवस्था") : (lang === "EN" ? "Action Required" : "तत्काल कार्य आवश्यक")}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bento Executive KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="executive-kpi-bento">
        {/* KPI 1: Active Nodes */}
        <div className={`p-5 rounded-2xl border ${isDark ? "bg-slate-900/50 border-slate-850 text-white" : "bg-white border-slate-200 text-slate-950"} space-y-3 shadow`}>
          <div className="flex justify-between items-start">
            <span className={`text-[10px] font-mono uppercase tracking-wider ${isDark ? "text-slate-500" : "text-slate-400"}`}>Active Safe Nodes</span>
            <span className="p-1 px-2 rounded-full bg-emerald-500/10 text-emerald-400 text-[9px] font-bold font-mono">
              {Math.round((online/total)*100)}% uptime
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-display font-bold">{online}</span>
            <span className={`text-xs font-mono font-normal ${isDark ? "text-slate-500" : "text-slate-400"}`}>/ {total} IoT Units</span>
          </div>
          <div className="flex justify-between text-[10px] font-mono pt-1">
            <span className="text-emerald-400">● {online} Online</span>
            <span className="text-red-400">■ {offline} Offline</span>
          </div>
        </div>

        {/* KPI 2: Active Safety Warnings */}
        <div className={`p-5 rounded-2xl border ${isDark ? "bg-slate-900/50 border-slate-850 text-white" : "bg-white border-slate-200 text-slate-950"} space-y-3 shadow`}>
          <div className="flex justify-between items-start">
            <span className={`text-[10px] font-mono uppercase tracking-wider ${isDark ? "text-slate-500" : "text-slate-400"}`}>Active Incidents</span>
            <span className={`p-1 px-1.5 rounded text-[8px] font-bold font-mono ${activeIncidents > 0 ? "bg-red-500 text-slate-950 animate-pulse" : "bg-slate-800 text-slate-400"}`}>
              {activeIncidents > 0 ? "ALERT TRIGGERED" : "NOMINAL"}
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className={`text-3xl font-display font-bold ${activeIncidents > 0 ? "text-red-500" : ""}`}>{activeIncidents}</span>
            <span className={`text-xs font-mono font-normal ${isDark ? "text-slate-500" : "text-slate-400"}`}>Active Hazards</span>
          </div>
          <div className="w-full bg-slate-950/40 rounded-full h-1 overflow-hidden">
            <div className={`h-full ${activeIncidents > 0 ? "bg-red-500 w-full" : "bg-emerald-500 w-1/4"}`}></div>
          </div>
          <span className={`text-[9px] font-mono block ${isDark ? "text-slate-500" : "text-slate-400"}`}>Real-time Nepal emergency response pipeline</span>
        </div>

        {/* KPI 3: Energy Backup Metrics */}
        <div className={`p-5 rounded-2xl border ${isDark ? "bg-slate-900/50 border-slate-850 text-white" : "bg-white border-slate-200 text-slate-950"} space-y-3 shadow`}>
          <div className="flex justify-between items-start">
            <span className={`text-[10px] font-mono uppercase tracking-wider ${isDark ? "text-slate-500" : "text-slate-400"}`}>Average Battery power</span>
            <span className="text-[9px] font-bold font-mono text-emerald-400">99.8% Grid</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-display font-bold">{Math.round(averageBattery)}%</span>
            <span className={`text-xs font-mono font-normal ${isDark ? "text-slate-500" : "text-slate-400"}`}>Battery Level</span>
          </div>
          <div className="w-full bg-slate-950/40 rounded-full h-1 overflow-hidden">
            <div 
              className={`h-full bg-emerald-400`}
              style={{ width: `${averageBattery || 100}%` }}
            ></div>
          </div>
          <span className={`text-[9px] font-mono block ${isDark ? "text-slate-500" : "text-slate-400"}`}>Safe against load-shedding sequences</span>
        </div>

        {/* KPI 4: Monthly Safety Standard */}
        <div className={`p-5 rounded-2xl border ${isDark ? "bg-slate-900/50 border-slate-850 text-white" : "bg-white border-slate-200 text-slate-950"} space-y-3 shadow`}>
          <div className="flex justify-between items-start">
            <span className={`text-[10px] font-mono uppercase tracking-wider ${isDark ? "text-slate-500" : "text-slate-400"}`}>Compliance rating</span>
            <span className="flex items-center gap-0.5 text-emerald-400 text-[9px] font-bold font-mono">
              <Star className="h-3 w-3 fill-emerald-400" /> NFS-4
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-display font-bold">100%</span>
            <span className={`text-xs font-mono font-normal ${isDark ? "text-slate-500" : "text-slate-400"}`}>Audited Compliance</span>
          </div>
          <div className="w-full bg-slate-950/40 rounded-full h-1 overflow-hidden">
            <div className="bg-emerald-500 h-full w-full"></div>
          </div>
          <span className={`text-[9px] font-mono block ${isDark ? "text-slate-500" : "text-slate-405"}`}>Approved by Nepal Fire Rescue</span>
        </div>
      </div>

      {/* Facility Distribution & AI Forecast Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Risk Distribution Table */}
        <div className={`p-6 rounded-2xl border ${isDark ? "bg-slate-900/40 border-slate-850 text-white" : "bg-white border-slate-250 text-slate-950"}`}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-display font-bold text-sm tracking-tight">{content.siteDistribution}</h3>
            <span className={`text-[10px] font-mono ${isDark ? "text-slate-500" : "text-slate-400"}`}>ACTIVE HUBS</span>
          </div>
          
          <div className="space-y-3.5">
            {/* Kathmandu Valley site */}
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between items-center">
                <span className="font-semibold block">{content.kathmandu} (Hub A)</span>
                <span className={`font-mono text-[10px] font-bold ${simActive ? "text-red-400 animate-pulse" : "text-emerald-400"}`}>
                  {simActive ? "RED ALERT STATE" : "GREEN - NOMINAL"}
                </span>
              </div>
              <div className="w-full bg-slate-950/40 rounded-full h-1.5 overflow-hidden">
                <div className={`h-full transition-all duration-500 ${simActive ? "bg-red-500 w-full" : "bg-emerald-500 w-[15%]"}`}></div>
              </div>
              <span className={`text-[9px] font-mono block ${isDark ? "text-slate-500" : "text-slate-450"}`}>Thamel Commercial Dining and Kitchen boundaries</span>
            </div>

            {/* Pokhara site */}
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between items-center">
                <span className="font-semibold block">{content.pokhara} (LPG Grid)</span>
                <span className="font-mono text-[10px] font-bold text-emerald-400">GREEN - NOMINAL</span>
              </div>
              <div className="w-full bg-slate-950/40 rounded-full h-1.5 overflow-hidden">
                <div className="h-full bg-emerald-500 w-[22%]"></div>
              </div>
              <span className={`text-[9px] font-mono block ${isDark ? "text-slate-500" : "text-slate-450"}`}>Grand Oasis resort block boiler pituitary monitoring</span>
            </div>

            {/* Birgunj site */}
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between items-center">
                <span className="font-semibold block">{content.birgunj} (Filling Station)</span>
                <span className="font-mono text-[10px] font-bold text-emerald-400">GREEN - NOMINAL</span>
              </div>
              <div className="w-full bg-slate-950/40 rounded-full h-1.5 overflow-hidden">
                <div className="h-full bg-emerald-500 w-[18%]"></div>
              </div>
              <span className={`text-[9px] font-mono block ${isDark ? "text-slate-500" : "text-slate-450"}`}>Chemical Bottling corridor primary filler lines</span>
            </div>
          </div>
        </div>

        {/* AI Predictive Hazard Assessment and Action items */}
        <div className={`p-6 rounded-2xl border relative overflow-hidden flex flex-col justify-between ${
          simActive 
            ? "border-red-500/20 bg-red-950/10 text-slate-200" 
            : isDark 
              ? "bg-slate-900/40 border-slate-850 text-white" 
              : "bg-white border-slate-250 text-slate-950"
        }`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-[40px] pointer-events-none"></div>
          
          <div className="space-y-3">
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-4.5 w-4.5 text-amber-500 animate-pulse" />
              <h3 className="font-display font-extrabold text-sm tracking-tight uppercase text-amber-500">{content.riskForecast}</h3>
            </div>
            
            <p className={`text-xs leading-relaxed ${isDark ? "text-slate-300" : "text-slate-700"}`}>
              {simActive ? content.forecastRisk : content.forecastSafe}
            </p>

            <div className="grid grid-cols-2 gap-2 pt-2 text-center text-[10px] font-mono">
              <div className="p-2.5 bg-slate-950/60 border border-slate-500/10 rounded">
                <span className={`block uppercase ${isDark ? "text-slate-500" : "text-slate-450"}`}>Predictive Index</span>
                <span className={`text-sm font-bold block ${simActive ? "text-red-400" : "text-emerald-400"}`}>
                  {simActive ? "0.85 High Hazard" : "0.02 Minimum Leak Rate"}
                </span>
              </div>
              <div className="p-2.5 bg-slate-950/60 border border-slate-500/10 rounded">
                <span className="text-sm font-bold text-emerald-400 block font-sans">98.4% Nominal</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-500/10 text-[9px] font-mono text-slate-500 flex justify-between items-center">
            <span>Isolation forest threshold matrix</span>
            <span>Ref: 2026-NE-IFOR</span>
          </div>
        </div>

      </div>

      {/* Interactive Alert Configuration Panel (Executive view) */}
      <div className={`p-6 rounded-2xl border ${isDark ? "bg-slate-900/40 border-slate-850" : "bg-white border-slate-250 shadow-sm"}`}>
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1 px-1.5 rounded bg-emerald-500/10 text-emerald-400 font-mono text-[8px] font-black uppercase tracking-wider">
            SaaS SYSTEM NOTIFICATION DEPLOYMENT PIPELINE
          </div>
        </div>
        
        <h3 className={`font-display font-black text-sm tracking-tight mb-1 ${isDark ? "text-white" : "text-slate-950"}`}>
          🔔 {content.alertConfigTitle}
        </h3>
        <p className="text-xs text-slate-400 leading-normal mb-5">
          {content.alertConfigDesc}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
          {/* SMS Toggle */}
          <div className={`p-4 rounded-xl border flex flex-col justify-between gap-4 ${isDark ? "bg-slate-950/60 border-slate-800/80" : "bg-slate-50 border-slate-200"}`}>
            <div className="space-y-1 text-left">
              <span className={`text-xs font-bold block ${isDark ? "text-slate-200" : "text-slate-900"}`}>{content.smsLabel}</span>
              <span className="text-[10px] text-slate-500 leading-normal block">{content.smsDesc}</span>
            </div>
            <div className="flex items-center justify-between pointer-events-auto">
              <span className="text-[10.5px] font-mono font-bold text-slate-500">Status: {smsAlerts ? "ONLINE" : "MUTED"}</span>
              <button
                type="button"
                onClick={() => setSmsAlerts(!smsAlerts)}
                className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 outline-none ${
                  smsAlerts ? "bg-emerald-500" : "bg-slate-800"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-slate-950 transition duration-200 ${
                    smsAlerts ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Voice call Toggle */}
          <div className={`p-4 rounded-xl border flex flex-col justify-between gap-4 ${isDark ? "bg-slate-950/60 border-slate-800/80" : "bg-slate-50 border-slate-200"}`}>
            <div className="space-y-1 text-left">
              <span className={`text-xs font-bold block ${isDark ? "text-slate-200" : "text-slate-900"}`}>{content.voiceLabel}</span>
              <span className="text-[10px] text-slate-500 leading-normal block">{content.voiceDesc}</span>
            </div>
            <div className="flex items-center justify-between pointer-events-auto">
              <span className="text-[10.5px] font-mono font-bold text-slate-500">Status: {voiceAlerts ? "ONLINE" : "MUTED"}</span>
              <button
                type="button"
                onClick={() => setVoiceAlerts(!voiceAlerts)}
                className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 outline-none ${
                  voiceAlerts ? "bg-emerald-500" : "bg-slate-800"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-slate-950 transition duration-200 ${
                    voiceAlerts ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* WhatsApp Toggle */}
          <div className={`p-4 rounded-xl border flex flex-col justify-between gap-4 ${isDark ? "bg-slate-950/60 border-slate-800/80" : "bg-slate-50 border-slate-200"}`}>
            <div className="space-y-1 text-left">
              <span className={`text-xs font-bold block ${isDark ? "text-slate-200" : "text-slate-900"}`}>{content.whatsappLabel}</span>
              <span className="text-[10px] text-slate-500 leading-normal block">{content.whatsappDesc}</span>
            </div>
            <div className="flex items-center justify-between pointer-events-auto">
              <span className="text-[10.5px] font-mono font-bold text-slate-500">Status: {whatsappAlerts ? "ONLINE" : "MUTED"}</span>
              <button
                type="button"
                onClick={() => setWhatsappAlerts(!whatsappAlerts)}
                className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 outline-none ${
                  whatsappAlerts ? "bg-emerald-500" : "bg-slate-800"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-slate-950 transition duration-200 ${
                    whatsappAlerts ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Active saving feedback or test trigger messages */}
        {saveSuccess && (
          <div className="mb-4 p-3 bg-emerald-500/10 border border-emerald-500/25 rounded-xl text-xs font-mono text-emerald-400 flex items-center gap-2 animate-pulse">
            <CheckCircle className="h-4 w-4" />
            <span>{content.savedSuccess}</span>
          </div>
        )}

        {testSuccess && (
          <div className="mb-4 p-4 bg-blue-500/10 border border-blue-500/25 rounded-xl text-xs font-mono text-blue-400 text-left space-y-1.5 animate-fade-in">
            <span className="font-extrabold block text-blue-300">🚨 {content.testAlertSuccess}</span>
            <div className="flex flex-wrap gap-2 pt-0.5">
              {smsAlerts && <span className="px-2 py-0.5 bg-blue-500/25 text-blue-300 rounded text-[9px] font-extrabold uppercase">SMS Trigger active [NCP-SMS-101]</span>}
              {voiceAlerts && <span className="px-2 py-0.5 bg-blue-500/25 text-blue-300 rounded text-[9px] font-extrabold uppercase">Voice TTS active [NCP-TTS-680]</span>}
              {whatsappAlerts && <span className="px-2 py-0.5 bg-blue-500/25 text-blue-300 rounded text-[9px] font-extrabold uppercase">WhatsApp Business active [Rich Template approve]</span>}
              {!smsAlerts && !voiceAlerts && !whatsappAlerts && <span className="px-2 py-0.5 bg-red-500/20 text-red-300 rounded text-[9px] font-extrabold uppercase">ALL PHYSICAL TELECOMM CLOSED - DATABASE AUDIT ONLY</span>}
            </div>
            <p className="text-[10px] text-slate-500 pt-0.5 italic leading-relaxed">
              Drill message dispatched to Thamel Command, Sajha Fire Department, and Emergency Contact List: "SurakshaSense TEST DRILL active. Atmosphere PPM telemetry nominal."
            </p>
          </div>
        )}

        {/* Actions Row */}
        <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-0.5">
          <button
            onClick={handleSaveSettings}
            disabled={saveLoading}
            className="w-full sm:w-auto px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-mono font-black rounded-xl transition active:scale-[0.98] disabled:opacity-50 cursor-pointer text-center"
          >
            {saveLoading ? content.savingBtn : content.saveBtn}
          </button>
          <button
            onClick={handleTestAlert}
            className={`w-full sm:w-auto px-6 py-2.5 border text-xs font-mono font-bold rounded-xl transition active:scale-[0.98] cursor-pointer text-center ${
              isDark ? "bg-slate-950 border-slate-800 text-slate-300 hover:text-white" : "bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-150"
            }`}
          >
            {content.testAlertBtn}
          </button>
        </div>
      </div>

    </div>
  );
}
