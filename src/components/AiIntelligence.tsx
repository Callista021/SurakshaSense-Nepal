import React, { useState } from "react";
import { Sparkles, Brain, ShieldAlert, Cpu, CheckCircle, Flame, Server } from "lucide-react";

interface AiProps {
  simActive: boolean;
  lang: "EN" | "NE";
  theme: "dark" | "light";
  onTriggerAiDiagnosis: () => void;
  aiDiagnosisOutput?: string;
  isAiDiagnosing: boolean;
}

export default function AiIntelligence({ simActive, lang, theme, onTriggerAiDiagnosis, aiDiagnosisOutput, isAiDiagnosing }: AiProps) {
  const isDark = theme === "dark";

  const content = {
    EN: {
      title: "AI Isolation Forest Predictor",
      subtitle: "Machine learning anomaly detection and mathematical threshold forecasting",
      triggerBtn: "Generate Live Model Assessment",
      diagnosing: "Consulting Gemini AI Neural Models...",
      confidence: "Confidence Level",
      interventionHeading: "Recommended Immediate Field Interventions",
      recsTitle: "Prescriptive Operational Decrees",
      normalHeader: "Standard Atmospheric Calibration",
      normalBody: "Isoforest evaluation reports zero anomalies. Predictive leak indexes remain inside safe boundary boxes.",
      alertHeader: "HIGH-CONFIDENCE GAS SPIKE DETECTED",
      alertBody: "LPG concentration patterns diverge from standard kitchen ignitions. Risk factor predicts complete safety breach within 180 seconds."
    },
    NE: {
      title: "एआई आइसोलेशन फरेस्ट प्रेडिक्टर",
      subtitle: "मेसिन लर्निङ विसंगति पहिचान र ग्यास चुहावटको गणितीय पूर्वानुमान",
      triggerBtn: "लाइभ मोडल मूल्याङ्कन सिर्जना गर्नुहोस्",
      diagnosing: "जेमिनी एआई न्यूरल मोडेलको विश्लेषण...",
      confidence: "विश्वासको स्तर",
      interventionHeading: "तुरुन्त सिफारिस गरिएका सुरक्षा कार्यहरू",
      recsTitle: "सुरक्षात्मक परिचालन निर्देशनहरू",
      normalHeader: "सामान्य वायुमण्डलीय गति",
      normalBody: "आइसोफरेस्ट मूल्याङ्कनले कुनै विसंगतिहरू देखाउँदैन। चुहावट सूचक सुरक्षित सीमाभित्र छ।",
      alertHeader: "उच्च-जोखिम ग्यास चुहावट संकेत फेला पर्यो",
      alertBody: "LPG ग्यासको चापको नमुना सामान्य चुलो बालेको भन्दा धेरै फरक छ। १८० सेकेन्ड भित्र ग्यास फैलिनेछ।"
    }
  }[lang];

  return (
    <div className="space-y-6" id="ai-intelligence-container">
      
      {/* Title */}
      <div>
        <h2 className={`font-display font-black text-xl tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
          {content.title}
        </h2>
        <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`}>
          {content.subtitle}
        </p>
      </div>

      {/* Primary Bento Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Anomaly Dashboard Monitor (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className={`p-5 rounded-xl border relative overflow-hidden ${
            simActive 
              ? "border-red-500/20 bg-red-950/10 text-slate-200" 
              : isDark 
                ? "bg-slate-900/40 border-slate-850 text-white" 
                : "bg-white border-slate-250 text-slate-950"
          }`}>
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-[40px] pointer-events-none"></div>
            
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2">
                <Brain className={`h-5 w-5 ${simActive ? "text-red-500" : "text-emerald-400"}`} />
                <span className="font-display font-extrabold text-sm tracking-tight">
                  {simActive ? content.alertHeader : content.normalHeader}
                </span>
              </div>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                simActive ? "bg-red-500/20 text-red-400" : "bg-emerald-500/20 text-emerald-300"
              }`}>
                {simActive ? "ANOMALOUS LEVEL" : "99.8% STABLE"}
              </span>
            </div>

            <p className={`text-xs leading-relaxed mb-4 ${isDark ? "text-slate-300" : "text-slate-700"}`}>
              {simActive ? content.alertBody : content.normalBody}
            </p>

            {/* Datadog style forecasting metrics */}
            <div className="grid grid-cols-3 gap-3 border-t border-slate-500/10 pt-4 text-center">
              <div>
                <span className={`text-[9px] font-mono block ${isDark ? "text-slate-500" : "text-slate-400"}`}>Isolation Metric</span>
                <span className={`text-sm font-bold font-mono ${simActive ? "text-red-500" : "text-emerald-400"}`}>
                  {simActive ? "+1.85 (Critical)" : "-0.45 (Normal)"}
                </span>
              </div>
              <div>
                <span className={`text-[9px] font-mono block ${isDark ? "text-slate-500" : "text-slate-400"}`}>Methane Decay</span>
                <span className="text-sm font-bold text-slate-300 font-mono">0.01 %/hr</span>
              </div>
              <div>
                <span className={`text-[9px] font-mono block ${isDark ? "text-slate-500" : "text-slate-400"}`}>{content.confidence}</span>
                <span className="text-sm font-bold text-emerald-400 font-mono">99.8%</span>
              </div>
            </div>
          </div>

          {/* Forecast Timeline log */}
          <div className={`p-5 rounded-xl border ${isDark ? "bg-slate-950/40 border-slate-850" : "bg-white border-slate-200"}`}>
            <span className={`text-[10px] font-mono uppercase tracking-widest block mb-3 ${isDark ? "text-slate-500" : "text-slate-401"}`}>
              AI FORECAST TIMELINE SEQUENCE
            </span>
            <div className="space-y-4 text-xs font-mono">
              <div className="flex gap-3">
                <span className="text-slate-500 text-[10px] shrink-0 mt-0.5">T - 300s</span>
                <div className="space-y-0.5">
                  <span className={`font-semibold block ${isDark ? "text-slate-300" : "text-slate-800"}`}>Ambient Calibrator cycle complete</span>
                  <p className={`text-[10px] ${isDark ? "text-slate-500" : "text-slate-500"}`}>Resistance R0 adjusted. Clean-air baseline mapped to 10k Ohm.</p>
                </div>
              </div>
              
              <div className="flex gap-3">
                <span className="text-slate-500 text-[10px] shrink-0 mt-0.5">T - 180s</span>
                <div className="space-y-0.5">
                  <span className={`font-semibold block ${isDark ? "text-slate-300" : "text-slate-800"}`}>Atmospheric Gas traces evaluated</span>
                  <p className={`text-[10px] ${isDark ? "text-slate-500" : "text-slate-500"}`}>MQ-5 sensor resistance registered a trace drop. Anomaly ratio below threshold.</p>
                </div>
              </div>

              {simActive && (
                <div className="flex gap-3 text-red-400">
                  <span className="text-[10px] shrink-0 mt-0.5 animate-pulse">T - 0s</span>
                  <div className="space-y-0.5">
                    <span className="font-semibold block uppercase">COMBUSTIBLE GAS SPIKE ENCOUNTERED</span>
                    <p className="text-[10px] text-red-400/80">Resistance dropped to 1.5k Ohm within 4 seconds. Isolated with 99.8% hazard classification.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Gemini Diagnostics Controls & Recommendations (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Diagnostic Button */}
          <div className={`p-4 rounded-xl border ${isDark ? "bg-slate-900/40 border-slate-850" : "bg-white border-slate-200"} space-y-3`}>
            <span className={`text-[10px] font-mono uppercase tracking-widest block ${isDark ? "text-slate-500" : "text-slate-400"}`}>
              GEMINI MODEL EXPLAINABILITY
            </span>
            
            <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`}>
              Consult the Gemini API server to diagnose active sensor logs, calibrate baseline trends, and explain the threat to operators.
            </p>

            <button
              onClick={onTriggerAiDiagnosis}
              disabled={isAiDiagnosing}
              className={`w-full py-2.5 rounded-lg text-xs font-bold font-mono transition cursor-pointer flex items-center justify-center gap-1.5 ${
                isAiDiagnosing 
                  ? "bg-slate-800 text-slate-500 pointer-events-none"
                  : "bg-amber-500 hover:bg-amber-400 text-slate-950 focus:outline-none"
              }`}
            >
              <Sparkles className="h-4 w-4 shrink-0" />
              {isAiDiagnosing ? content.diagnosing : content.triggerBtn}
            </button>

            {aiDiagnosisOutput && (
              <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-lg text-[11px] font-mono text-amber-300 max-h-[140px] overflow-y-auto leading-relaxed whitespace-pre-line">
                {aiDiagnosisOutput}
              </div>
            )}
          </div>

          {/* Action Interventions List */}
          <div className={`p-4 rounded-xl border ${isDark ? "bg-slate-905 border-slate-850" : "bg-white border-slate-200"} space-y-3`}>
            <span className={`text-[10px] font-mono uppercase tracking-widest block ${isDark ? "text-slate-500" : "text-slate-400"}`}>
              {content.recsTitle}
            </span>

            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex gap-2.5 items-start">
                <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className={`font-semibold block ${isDark ? "text-slate-300" : "text-slate-800"}`}>Valve shutoff triggers</span>
                  <p className={`text-[10px] ${isDark ? "text-slate-500" : "text-slate-600"}`}>Ensure autonomous sol-interceptor valve relays lock upon 100+ PPM gas density.</p>
                </div>
              </div>

              <div className="flex gap-2.5 items-start">
                <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className={`font-semibold block ${isDark ? "text-slate-300" : "text-slate-800"}`}>Automatic exhauster fans</span>
                  <p className={`text-[10px] ${isDark ? "text-slate-500" : "text-slate-600"}`}>Auxiliary relays dispatch 12V outputs to air-ventilation lines when CO levels cross 50 PPM.</p>
                </div>
              </div>

              <div className="flex gap-2.5 items-start">
                <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className={`font-semibold block ${isDark ? "text-slate-300" : "text-slate-800"}`}>Manual recalibration cycles</span>
                  <p className={`text-[10px] ${isDark ? "text-slate-500" : "text-slate-600"}`}>Perform complete baseline recalibration every 180 days to offset electrochemical compound drift details.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
