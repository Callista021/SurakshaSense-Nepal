import React, { useState } from "react";
import {
  ArrowRight, X, Cpu, Sparkles, Flame, Radio, Shield,
  Layers, CheckCircle, Check, MapPin, Quote, Sparkle
} from "lucide-react";

interface LandingPageProps {
  onGetStarted: () => void;
  lang: "EN" | "NE";
}

type ModalTab = "features" | "plans";

export default function LandingPage({ onGetStarted, lang }: LandingPageProps) {
  const [showSpecs, setShowSpecs] = useState(false);
  const [activeTab, setActiveTab2] = useState<ModalTab>("features");

  const content = {
    EN: {
      heroTitle: "Your First Line of Defense Against Gas Leaks",
      heroSub: "Continuous real-time monitoring for LPG, CNG, and Carbon Monoxide. Instantly shuts off remote valves, triggers local sirens, and alerts metropolitan fire rescue during leaks.",
      ctaStart: "Access Safety Command Center",
      ctaSpec: "Explore Systems Spec",
      modalHeader: "SurakshaSense System & Services Architecture",
      modalSubtitle: "Detailed technical specifications, commercial rates, and countrywide case references.",
      tabSpecs: "⚡ Features & Specs",
      tabPlans: "🏢 Subscription Plans",

      // Spec features
      spec1Title: "Industrial Sensor Array",
      spec1Desc: "Uses ESP32 integrated controllers matching MQ-2, MQ-5 (Natural elements), and MQ-7 (Carbon Monoxide) calibration profiles to monitor density and trace anomalies.",
      spec2Title: "AI Isolation Forest Predictor",
      spec2Desc: "Distinguishes normal stove ignition spikes and cigarette smoke from real leaks, eliminating false positive alarm alerts up to 94.2%.",
      spec3Title: "Automatic Actuator Valve Shutoff",
      spec3Desc: "Direct relay link shutoff handles safety without relying on internet connectivity. Operates on localized safety algorithms directly inside the ESP32 motherboard.",
      spec4Title: "Emergency Broadcast Integrations",
      spec4Desc: "Fires immediate automated phone calls (TTS Voice), text notifications, WhatsApp alerts to registered kitchen supervisors, and triggers secure APIs to fire station hubs.",
      spec5Title: "SaaS Multi-Tenant Portal",
      spec5Desc: "Manage multiple restaurants, hotel branches, buildings, rooms, and devices in a single unified dashboard with role-based user controls (Super Admins, Org Admins, Operators).",
      spec6Title: "Audit-Trail Compliance Logging",
      spec6Desc: "All login logs, manual parameter calibrations, test cycles, and system overrides generate immutable audit records required for fire inspector evaluations.",

      // Pricing
      plan1Name: "Starter Sentry",
      plan1Desc: "For single household ranges or street vendor counters.",
      plan1Price: "NPR 1,500",
      plan1Period: "/ month",
      plan1Check1: "Monitored Device Limit: 1",
      plan1Check2: "MQ-2 / MQ-5 Sensor Support",
      plan1Check3: "Local Siren Alarm",
      plan1Check4: "Standard Push & SMS alerts",
      plan1Cta: "Activate Starter Plan",

      plan2Name: "Business Pro Sentinel",
      plan2Desc: "For busy mid-sized urban dining spaces and commercial kitchens.",
      plan2Price: "NPR 15,000",
      plan2Period: "/ month",
      plan2Check1: "Monitored Device Limit: Up to 5",
      plan2Check2: "MQ-2, MQ-5, & MQ-7 (CO)",
      plan2Check3: "AI False Alarm Reduction",
      plan2Check4: "Motorized shutoff valves links",
      plan2Cta: "Deploy Business Pro",

      plan3Name: "Enterprise Safety Grid",
      plan3Desc: "For multi-story luxury hotels, medical boiler structures, and filling plants.",
      plan3Price: "NPR 45,000",
      plan3Period: "/ month",
      plan3Check1: "Unlimited controllers registered",
      plan3Check2: "Isolation Forest AI Engine active",
      plan3Check3: "Direct Fire-Rescue API webhook",
      plan3Check4: "Custom interactive floor map UI",
      plan3Cta: "Request Custom Quote",

      backBtn: "Back to Home Overview"
    },
    NE: {
      heroTitle: "समयमै पहिचान, सुरक्षित संरक्षण।",
      heroSub: "LPG, CNG र कार्बन मोनोअक्साइडको निरन्तर निगरानी। ग्यास चुहावट हुँदा अटोमेटिक भल्भ बन्द, अलार्म सयरिन तथा जुद्ध बारुण यन्त्र (दमकल) लाई तुरुन्त सचेत गराउँछ।",
      ctaStart: "सुरक्षा कमाण्ड सेन्टर प्रवेश गर्नुहोस्",
      ctaSpec: "सिस्टम स्पेस हेर्नुहोस्",
      modalHeader: "सेफग्यास प्रणाली र सेवा प्राविधिक संरचना",
      modalSubtitle: "विस्तृत प्राविधिक विवरणहरू, व्यवसायिक दरहरू, र नेपालभरका केस सन्दर्भहरू।",
      tabSpecs: "⚡ उपकरण विशेषताहरु",
      tabPlans: "🏢 मासिक शुल्क योजना",

      // Spec features
      spec1Title: "औद्योगिक सेन्सर सरणी",
      spec1Desc: "LPG, CNG र वातावरणमा कार्बन मोनोअक्साइडको घनत्व नाप्न ESP32 बोर्ड र MQ-2, MQ-5 र MQ-7 सेन्सर क्यलिब्रेशनको प्रयोग।",
      spec2Title: "एआई मुख्य विसंगति पहिचान (AI Anomaly Predictor)",
      spec2Desc: "खाना पकाउँदा वा धुवाँले गर्दा आउने झुटा अटो-अलार्मलाई ९४.२% सम्म रोक्ने एआई प्रविधि।",
      spec3Title: "स्वचालित सोलेनोइड सटअफ भल्भ",
      spec3Desc: "इन्टरनेट वा वाइफाइ नहुँदा पनि दुर्घटना हुन नदिन तुरुन्तै सिलिन्डरको ग्यास प्रवाह डिभाइस आफैले भौतिक रूपमा बन्द गरिदिने प्रविधि।",
      spec4Title: "एकीकृत आपतकालीन सचेत प्रणाली",
      spec4Desc: "दुर्घटना हुनासाथ तुरुन्त संचालकहरूलाई स्वचालित अडियो कल (TTS), ह्वाट्सएप वा एसएमएस मार्फत जानकारी पठाउने संयन्त्र।",
      spec5Title: "SaaS मल्टि-टेनेन्ट वेब र मोबाइल पोर्टल",
      spec5Desc: "धेरै शाखा वा ठूला होटलहरूको हरेक भान्सा र डिभाइसलाई एउटै केन्द्रीकृत स्क्रिनबाट फरक-फरक अनुमति (रोल-बेस्ड) दिएर निगरानी गर्ने प्रणाली।",
      spec6Title: "अपरिवर्तनीय अडिट लग विवरणहरू",
      spec6Desc: "फायर सेफ्टी इन्स्पेक्टरहरूका लागि प्रणालीमा गरिएका हरेक म्यानुअल कन्फिगरेसन र परीक्षणहरूको सुरक्षित विवरण।",

      // Pricing
      plan1Name: "स्टार्टर सेन्ट्री",
      plan1Desc: "सानो घरेलु भान्सा र सामान्य सडक विक्रेता स्टलहरूको लागि उपयुक्त।",
      plan1Price: "NPR १,५००",
      plan1Period: "/ प्रति महिना",
      plan1Check1: "जडान गर्न मिल्ने डिभाइस: १",
      plan1Check2: "MQ-2 र MQ-5 सेन्सर सपोर्ट",
      plan1Check3: "स्थानीय उच्च आवाजको साइरन अलार्म",
      plan1Check4: "साधारण पुश र मोबाइल अलर्टहरू",
      plan1Cta: "कुञ्जी सुरु गर्नुहोस्",

      plan2Name: "बिजिनेस प्रो सेन्टीनेल",
      plan2Desc: "मध्यमवर्गीय व्यवसाय, होटल तथा व्यस्त सहरी रेस्टुरेन्टहरूको लागि उपयुक्त।",
      plan2Price: "NPR १५,०००",
      plan2Period: "/ प्रति महिना",
      plan2Check1: "जडान गर्न मिल्ने डिभाइस: ५ सम्म",
      plan2Check2: "MQ-2, MQ-5 र MQ-7 (कार्बन मोनोअक्साइड)",
      plan2Check3: "एआई फल्स-अलार्म रिडक्सन सुविधायुक्त",
      plan2Check4: "मोटराइज्ड स्वचालित भल्भ एकीकरण",
      plan2Cta: "बिजिनेस प्रो जडान गर्नुहोस्",

      plan3Name: "इन्टरप्राइज सेफ्टी ग्रिड",
      plan3Desc: "ठूला बहु-तले अस्पताल, तारा होटल र ग्यास फिलिङ प्लान्टहरूको लागि।",
      plan3Price: "NPR ४५,०००",
      plan3Period: "/ प्रति महिना",
      plan3Check1: "असीमित कन्ट्रोलर र डिभाइसहरू",
      plan3Check2: "आइसोलेसन फरेस्ट एआई इन्जिन सक्रिय",
      plan3Check3: "दमकल र सुरक्षा नियन्त्रण प्रत्यक्ष API लिङ्क",
      plan3Check4: "अनुकूलित फ्लोर नक्सा SVG अन्तरक्रियात्मक स्क्रिन",
      plan3Cta: "इन्टरप्राइजको लागि परामर्श गर्नुहोस्",

      backBtn: "मुख्य पृष्ठमा फर्कनुहोस्"
    }
  }[lang];

  return (
    <div className="min-h-[calc(100vh-68px)] bg-slate-950 font-sans text-slate-100 flex flex-col items-center justify-center overflow-x-hidden relative px-6 py-12 select-none" id="landing-container">

      {/* Decorative Deep Cosmic Blur Backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-emerald-500/[0.035] rounded-full blur-[140px] pointer-events-none"></div>

      {/* Hero Section Container */}
      <section className="relative max-w-4xl w-full mx-auto text-center space-y-8 z-10">

        {/* Support Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-slate-900/60 border border-slate-800/85 rounded-full text-[10.5px] font-mono font-semibold text-slate-350 tracking-wide uppercase">
          <span className="flex h-1.5 w-1.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
          </span>
          <span>
            {lang === "EN"
              ? "In Support of Nepal Disaster Risk Reduction Initiatives"
              : "नेपाल विपद् जोखिम न्यूनीकरण पहलको समर्थनमा"
            }
          </span>
        </div>

        {/* Clean, Massive Typographic Display */}
        <h1 className="text-4xl sm:text-6xl font-display font-black tracking-tight leading-[1.12] text-white">
          {content.heroTitle}
        </h1>

        {/* Descriptive subtitle text block matching layout spacing */}
        <p className="max-w-[700px] mx-auto text-slate-450 text-sm sm:text-[15.5px] leading-relaxed tracking-normal font-sans">
          {content.heroSub}
        </p>

        {/* Simple Dual Action buttons matching reference screenshot */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-3 pt-6">
          <button
            onClick={onGetStarted}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg active:scale-[0.98] transition cursor-pointer text-xs font-sans shadow-lg shadow-emerald-500/10"
            id="hero-cta-btn"
          >
            <span>{content.ctaStart}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>

          <button
            onClick={() => {
              setActiveTab2("features");
              setShowSpecs(true);
            }}
            className="w-full sm:w-auto px-7 py-3.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 rounded-lg text-slate-300 hover:text-white transition cursor-pointer text-xs font-mono font-bold"
          >
            {content.ctaSpec}
          </button>
        </div>

      </section>

      {/* Subtle Bottom Watermark */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[9px] font-mono text-slate-650 uppercase tracking-[0.25em] pointer-events-none">
        SurakshaSense Nepal • IoT Disaster Grid v4
      </div>

      {/* SYSTEM SPECS SLIDE-DRAWER INTERACTIVE OVERLAY */}
      {showSpecs && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 transition-all animate-fade-in">

          <div
            className="bg-slate-900 border border-slate-800 w-full max-w-4xl max-h-[90vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden text-left"
            id="systems-spec-drawer"
          >

            {/* Drawer Header Block */}
            <div className="p-6 border-b border-slate-800 bg-slate-950/60 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 font-mono text-[9px] font-black uppercase rounded tracking-wider">
                    SYSTEMS BLUEPRINT V4
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">Approved status: ACTIVE</span>
                </div>
                <h3 className="text-lg font-display font-black text-white tracking-tight">
                  {content.modalHeader}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  {content.modalSubtitle}
                </p>
              </div>
              <button
                onClick={() => setShowSpecs(false)}
                className="p-2 bg-slate-800 hover:bg-slate-750 text-slate-400 hover:text-white rounded-full transition cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Sub Tabs Selector Navigation */}
            <div className="bg-slate-950 px-6 py-2 border-b border-slate-850 flex items-center gap-1.5 overflow-x-auto scrollbar-none shrink-0">
              <button
                onClick={() => setActiveTab2("features")}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition whitespace-nowrap ${activeTab === "features"
                    ? "bg-slate-900 text-emerald-400 border border-emerald-500/10"
                    : "text-slate-400 hover:text-white hover:bg-slate-900/50"
                  }`}
              >
                {content.tabSpecs}
              </button>
              <button
                onClick={() => setActiveTab2("plans")}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition whitespace-nowrap ${activeTab === "plans"
                    ? "bg-slate-900 text-emerald-400 border border-emerald-500/10"
                    : "text-slate-400 hover:text-white hover:bg-slate-900/50"
                  }`}
              >
                {content.tabPlans}
              </button>
            </div>

            {/* Scrollable Container Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">

              {/* TAB 1: SYSTEM SPECIFICATIONS FEATURES */}
              {activeTab === "features" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in-up">

                  {/* Feature 1 */}
                  <div className="p-4 bg-slate-950/40 border border-slate-800/80 rounded-2xl flex gap-3.5 hover:border-emerald-500/15 transition group">
                    <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl shrink-0 h-11 w-11 flex items-center justify-center transition-transform group-hover:scale-105">
                      <Cpu className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white font-sans uppercase tracking-tight mb-1">
                        {content.spec1Title}
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                        {content.spec1Desc}
                      </p>
                    </div>
                  </div>

                  {/* Feature 2 */}
                  <div className="p-4 bg-slate-950/40 border border-slate-800/80 rounded-2xl flex gap-3.5 hover:border-emerald-500/15 transition group">
                    <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl shrink-0 h-11 w-11 flex items-center justify-center transition-transform group-hover:scale-105">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white font-sans uppercase tracking-tight mb-1">
                        {content.spec2Title}
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                        {content.spec2Desc}
                      </p>
                    </div>
                  </div>

                  {/* Feature 3 */}
                  <div className="p-4 bg-slate-950/40 border border-slate-800/80 rounded-2xl flex gap-3.5 hover:border-emerald-500/15 transition group">
                    <div className="p-3 bg-rose-500/10 text-rose-450 rounded-xl shrink-0 h-11 w-11 flex items-center justify-center transition-transform group-hover:scale-105">
                      <Flame className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white font-sans uppercase tracking-tight mb-1">
                        {content.spec3Title}
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                        {content.spec3Desc}
                      </p>
                    </div>
                  </div>

                  {/* Feature 4 */}
                  <div className="p-4 bg-slate-950/40 border border-slate-800/80 rounded-2xl flex gap-3.5 hover:border-emerald-500/15 transition group">
                    <div className="p-3 bg-emerald-500/10 text-emerald-450 rounded-xl shrink-0 h-11 w-11 flex items-center justify-center transition-transform group-hover:scale-105">
                      <Radio className="h-5 w-5 animate-pulse" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white font-sans uppercase tracking-tight mb-1">
                        {content.spec4Title}
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                        {content.spec4Desc}
                      </p>
                    </div>
                  </div>

                  {/* Feature 5 */}
                  <div className="p-4 bg-slate-950/40 border border-slate-800/80 rounded-2xl flex gap-3.5 hover:border-emerald-500/15 transition group">
                    <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl shrink-0 h-11 w-11 flex items-center justify-center transition-transform group-hover:scale-105">
                      <Layers className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white font-sans uppercase tracking-tight mb-1">
                        {content.spec5Title}
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                        {content.spec5Desc}
                      </p>
                    </div>
                  </div>

                  {/* Feature 6 */}
                  <div className="p-4 bg-slate-950/40 border border-slate-800/80 rounded-2xl flex gap-3.5 hover:border-emerald-500/15 transition group">
                    <div className="p-3 bg-blue-500/10 text-blue-450 rounded-xl shrink-0 h-11 w-11 flex items-center justify-center transition-transform group-hover:scale-105">
                      <Shield className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white font-sans uppercase tracking-tight mb-1">
                        {content.spec6Title}
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                        {content.spec6Desc}
                      </p>
                    </div>
                  </div>

                </div>
              )}

              {/* TAB 2: SAAS PLANS PRICING PLANS */}
              {activeTab === "plans" && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in-up">

                  {/* Plan 1 */}
                  <div className="p-5 rounded-2xl border border-slate-800 bg-slate-950/40 hover:bg-slate-950/80 transition flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] font-mono font-bold text-slate-500 uppercase block tracking-wider mb-1">STARTER SECURITY</span>
                      <h4 className="text-sm font-black text-white">{content.plan1Name}</h4>
                      <p className="text-[10px] text-slate-500 mt-1 mb-4 leading-normal">
                        {content.plan1Desc}
                      </p>

                      <div className="flex items-baseline gap-1 mb-5">
                        <span className="text-2xl font-display font-black text-white">{content.plan1Price}</span>
                        <span className="text-[10px] text-slate-500">{content.plan1Period}</span>
                      </div>

                      <div className="space-y-2 border-t border-slate-800/60 pt-4 mb-6">
                        <div className="flex items-center gap-2 text-xs text-slate-200">
                          <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                          <span>{content.plan1Check1}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-250">
                          <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                          <span>{content.plan1Check2}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-300">
                          <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                          <span>{content.plan1Check3}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-350">
                          <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                          <span>{content.plan1Check4}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={onGetStarted}
                      className="w-full py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white rounded-lg text-xs font-mono font-bold transition cursor-pointer"
                    >
                      {content.plan1Cta}
                    </button>
                  </div>

                  {/* Plan 2 */}
                  <div className="p-5 rounded-2xl border-2 border-emerald-500/20 bg-slate-900/60 relative flex flex-col justify-between shadow-xl">
                    <div className="absolute top-3 right-3 bg-emerald-500/10 text-emerald-400 font-mono text-[8px] font-black uppercase px-2 py-0.5 rounded tracking-widest leading-none">
                      MOST POPULAR
                    </div>
                    <div>
                      <span className="text-[9px] font-mono font-bold text-emerald-400 uppercase block tracking-wider mb-1">PRO PROTECTION</span>
                      <h4 className="text-sm font-black text-white">{content.plan2Name}</h4>
                      <p className="text-[10px] text-slate-450 mt-1 mb-4 leading-normal">
                        {content.plan2Desc}
                      </p>

                      <div className="flex items-baseline gap-1 mb-5">
                        <span className="text-2xl font-display font-black text-emerald-400">{content.plan2Price}</span>
                        <span className="text-[10px] text-slate-500">{content.plan2Period}</span>
                      </div>

                      <div className="space-y-2 border-t border-slate-800/60 pt-4 mb-6">
                        <div className="flex items-center gap-2 text-xs text-slate-200">
                          <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                          <span>{content.plan2Check1}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-250">
                          <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                          <span>{content.plan2Check2}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-300">
                          <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                          <span>{content.plan2Check3}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-350">
                          <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                          <span>{content.plan2Check4}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={onGetStarted}
                      className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg text-xs font-mono font-black transition cursor-pointer shadow-lg shadow-emerald-500/10"
                    >
                      {content.plan2Cta}
                    </button>
                  </div>

                  {/* Plan 3 */}
                  <div className="p-5 rounded-2xl border border-slate-800 bg-slate-950/40 hover:bg-slate-950/80 transition flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] font-mono font-bold text-slate-500 uppercase block tracking-wider mb-1">ENTERPRISE GRID</span>
                      <h4 className="text-sm font-black text-white">{content.plan3Name}</h4>
                      <p className="text-[10px] text-slate-500 mt-1 mb-4 leading-normal">
                        {content.plan3Desc}
                      </p>

                      <div className="flex items-baseline gap-1 mb-5">
                        <span className="text-2xl font-display font-black text-white">{content.plan3Price}</span>
                        <span className="text-[10px] text-slate-500">{content.plan3Period}</span>
                      </div>

                      <div className="space-y-2 border-t border-slate-800/60 pt-4 mb-6">
                        <div className="flex items-center gap-2 text-xs text-slate-200">
                          <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                          <span>{content.plan3Check1}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-250">
                          <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                          <span>{content.plan3Check2}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-300">
                          <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                          <span>{content.plan3Check3}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                          <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                          <span>{content.plan3Check4}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={onGetStarted}
                      className="w-full py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white rounded-lg text-xs font-mono font-bold transition cursor-pointer"
                    >
                      {content.plan3Cta}
                    </button>
                  </div>

                </div>
              )}

            </div>

            {/* Bottom Actions Row */}
            <div className="p-6 bg-slate-950 border-t border-slate-800 flex justify-end items-center gap-4">
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => setShowSpecs(false)}
                  className="px-4 py-2 border border-slate-800 text-slate-300 text-xs font-mono font-bold hover:text-white rounded-lg transition cursor-pointer w-full sm:w-auto text-center"
                >
                  {content.backBtn}
                </button>
                <button
                  onClick={() => {
                    setShowSpecs(false);
                    onGetStarted();
                  }}
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-sans font-bold rounded-lg transition cursor-pointer w-full sm:w-auto text-center font-bold"
                >
                  {lang === "EN" ? "Open App Center" : "कमाण्ड सेन्टर खोल्नुहोस्"}
                </button>
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
