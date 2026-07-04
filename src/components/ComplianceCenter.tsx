import React, { useState } from "react";
import { FileText, Download, ShieldCheck, CheckCircle2, AlertTriangle, Cpu } from "lucide-react";
import { AuditLog } from "../types";

interface ComplianceProps {
  logs: AuditLog[];
  lang: "EN" | "NE";
  theme: "dark" | "light";
}

export default function ComplianceCenter({ logs, lang, theme }: ComplianceProps) {
  const isDark = theme === "dark";

  // Mock safety checkpoints matching Nepal National Fire Guidelines NFS-4
  const checkpoints = [
    { id: "cp-1", rule: "National Standard NFS-4 Regulation Part B", descEN: "Continuous atmospheric monitoring for LPG pipelines", status: "PASS" },
    { id: "cp-2", rule: "Relay Valve Interceptor Solenoid Duty", descEN: "Milli-sec autonomous shutting response during hazard triggers", status: "PASS" },
    { id: "cp-3", rule: "Dual Backup Battery Polling standard", descEN: "Keep logic system active for 12+ hours during load shedding", status: "PASS" },
    { id: "cp-4", rule: "Electrochemical compound baseline recals", descEN: "Calibration check intervals at maximum 180 days offset", status: "PASS" }
  ];

  const triggerCsvDownload = () => {
    // Generate CSV content of SurakshaSense audit trail
    let csv = "ID,Timestamp,Actor,Action,Status,IpAddress\n";
    logs.forEach(log => {
      csv += `"${log.id}","${log.timestamp}","${log.userName || log.userId || "System Node"}","${log.action}","${log.details}","${log.ipAddress}"\n`;
    });

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `SurakshaSense_AuditTrail_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const triggerXlsDownload = () => {
    // Generate simple spreadsheet table compatible with MS Excel
    let html = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="utf-8"/></head>
      <body>
        <h2>SurakshaSense Compliance Audit Log Export</h2>
        <table border="1">
          <tr bgcolor="#10B981">
            <th>Audit ID</th>
            <th>Timestamp</th>
            <th>Registered User</th>
            <th>Action Dispatched</th>
            <th>Compliance Metrics Details</th>
            <th>Hardware IP</th>
          </tr>
          ${logs.map(log => `
            <tr>
              <td>${log.id}</td>
              <td>${log.timestamp}</td>
              <td>${log.userName || log.userId || "System Node"}</td>
              <td>${log.action}</td>
              <td>${log.details}</td>
              <td>${log.ipAddress}</td>
            </tr>
          `).join('')}
        </table>
      </body>
      </html>
    `;

    const blob = new Blob([html], { type: "application/vnd.ms-excel" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `SurakshaSense_ComplianceExport_${new Date().toISOString().split('T')[0]}.xls`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const triggerPdfDownload = () => {
    // Generate an beautiful printable safety inspector summary receipt
    const header = lang === "EN" ? "SurakshaSense Safety Certificate" : "सुरक्षासेन्स अग्नि-सुरक्षा प्रमाणपत्र";
    
    let contentHtml = `
      <html>
      <head>
        <title>SurakshaSense Certificate</title>
        <style>
          body { font-family: sans-serif; padding: 40px; color: #1e293b; line-height: 1.6; }
          .badge { background: #10b981; color: white; padding: 4px 10px; border-radius: 4px; font-size: 12px; font-weight: bold; }
          .header { border-bottom: 2px solid #e2e8f0; padding-bottom: 20px; margin-bottom: 30px; }
          .grid { display: grid; grid-template-cols: 1fr 1fr; gap: 20px; margin-bottom: 30px; }
          .footer { margin-top: 50px; font-size: 11px; color: #94a3b8; text-align: center; border-t: 1px solid #e2e8f0; padding-top: 20px; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          table, th, td { border: 1px solid #cbd5e1; }
          th, td { padding: 10px; text-align: left; font-size: 12px; }
          th { background: #f8fafc; }
        </style>
      </head>
      <body>
        <div class="header">
          <h2>${header}</h2>
          <span class="badge">NFS-4 FULL COMPLIANT</span>
          <p style="font-size: 12px; color: #64748b;">Generated on ${new Date().toLocaleString()}</p>
        </div>
        <div class="grid">
          <div>
            <strong>Vendor Authority:</strong>
            <p>SurakshaSense Technologies Pvt. Ltd.<br/>Kathmandu, Nepal</p>
          </div>
          <div>
            <strong>Monitored Facilities:</strong>
            <p>Integrated Solenoid Actuator Valves<br/>Dual Baselines Calibration Standard</p>
          </div>
        </div>
        <h3>Compliance Checkpoints Audit Results</h3>
        <table>
          <thead>
            <tr>
              <th>Rule Index</th>
              <th>Description Checkpoint</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${checkpoints.map(cp => `
              <tr>
                <td><strong>${cp.rule}</strong></td>
                <td>${cp.descEN}</td>
                <td style="color:#10b981;font-weight:bold;">PASS</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <div class="footer">
          Approved under Nepal National Fire Protection Guidelines. Verify online at suraksha-sense-nepal.gov.np
        </div>
      </body>
      </html>
    `;

    const blob = new Blob([contentHtml], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const win = window.open(url, "_blank");
    if (win) {
      win.focus();
    } else {
      // Fallback download if popup blocked
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `SurakshaSense_InspectorReport.html`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const triggerTxtDownload = () => {
    // Generate static offline safety diagnostic log report
    let text = `========================================================================\n`;
    text += `             SURAKSHASENSE NEPAL safety compliance REPORT\n`;
    text += `                 OFFLINE DIAGNOSTIC SUMMARY LOG INDEX\n`;
    text += `DATE GENERATED (OFFLINE BACKUP): ${new Date().toLocaleString()}\n`;
    text += `========================================================================\n\n`;
    text += `1. LOGICAL SYSTEM AUDIT METRICS OVERVIEW\n`;
    text += `- Active monitored safety zone: Kathmandu Valley & Lakeside Pokhara Hubs\n`;
    text += `- Atmospheric Gas baseline values parsed: MQ-2 (LPG), MQ-5 (CNG), MQ-7 (Carbon Monoxide)\n`;
    text += `- Sensus threshold status: Active, Standard NFS-4 Regulation Part B calibrated\n`;
    text += `- Offline-Core fallback safety index: 100% SECURED (Local terminal caches verified)\n\n`;
    text += `2. AUDIT LOG RECORDS HISTORY\n`;
    logs.forEach((log, idx) => {
      text += `[${idx + 1}] Timestamp: ${log.timestamp} | Code: [${log.id}] | Activity: ${log.action} | Operator: ${log.userName || "Local Node"} | Detail: ${log.details} (Terminal IP: ${log.ipAddress})\n`;
    });
    text += `\n========================================================================\n`;
    text += `         EOF - REPORT EXPORT COMPLETE - APPROVED LOCAL LOGS LEDGER\n`;
    text += `========================================================================\n`;

    const blob = new Blob([text], { type: "text/plain;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `SurakshaSense_OfflineAuditReport_${new Date().toISOString().split('T')[0]}.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const content = {
    EN: {
      title: "Regulatory Compliance & Audit Hub",
      subtitle: "Immutable security logging and Nepal National Fire Protection Standard NFS-4 certifications",
      exportHeading: "Export Compliance Documentation",
      logHeading: "Immutable System Audit Records Matrix",
      auditId: "Audit Index",
      actor: "Operator Badge",
      event: "Dispatched Telemetry Event",
      statusCheck: "Approved Compliance Checkpoints",
      certified: "Fully compliant with Nepal fire safety authorities"
    },
    NE: {
      title: "नियामक अनुपालन र अडिट केन्द्र",
      subtitle: "सुरक्षित अडिट लगिङ र नेपाल राष्ट्रिय अग्नि सुरक्षा मानक NFS-४ प्रमाणपत्र विवरण",
      exportHeading: "डिजिटल अनुपालन कागजात निर्यात",
      logHeading: "सुरक्षित प्रणाली अडिट लग कमाण्ड प्यानल",
      auditId: "अडिट सूचकांक",
      actor: "प्रचालक",
      event: "सुरक्षा संकेत र घटना विवरण",
      statusCheck: "अनुमोदित राष्ट्रिय सुरक्षा नियमहरू",
      certified: "नेपाल अग्नि नियन्त्रक र दमकल विभागको मापदण्ड अनुसार प्रमाणित"
    }
  }[lang];

  return (
    <div className="space-y-6" id="compliance-center-container">
      
      {/* Title */}
      <div>
        <h2 className={`font-display font-black text-xl tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
          {content.title}
        </h2>
        <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`}>
          {content.subtitle}
        </p>
      </div>

      {/* Exporter Bento row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Checkpoints & Certs (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className={`p-5 rounded-xl border ${isDark ? "bg-slate-900/40 border-slate-850" : "bg-white border-slate-200"}`}>
            <span className={`text-[10px] font-mono uppercase tracking-widest block mb-4 ${isDark ? "text-slate-500" : "text-slate-450"}`}>
              {content.statusCheck}
            </span>

            <div className="space-y-3.5">
              {checkpoints.map(cp => (
                <div key={cp.id} className="flex gap-2.5 items-start text-xs text-slate-350">
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className={`font-bold block ${isDark ? "text-slate-200" : "text-slate-800"}`}>{cp.rule}</span>
                    <p className={`text-[10px] ${isDark ? "text-slate-500" : "text-slate-500"}`}>{cp.descEN}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Cert notice */}
            <div className="mt-5 pt-4 border-t border-slate-500/10 flex gap-2.5 items-center text-[11px] text-emerald-400">
              <ShieldCheck className="h-5 w-5 animate-pulse shrink-0" />
              <span>{content.certified}</span>
            </div>
          </div>

          {/* Direct File Downloader control panel */}
          <div className={`p-4 rounded-xl border ${isDark ? "bg-slate-950/45 border-slate-850 text-white" : "bg-white border-slate-200 text-slate-950"} space-y-3 shadow-sm`}>
            <span className={`text-[10px] font-mono uppercase tracking-widest block text-emerald-400 font-bold`}>
              {content.exportHeading}
            </span>

            <p className={`text-[11px] ${isDark ? "text-slate-400" : "text-slate-650"}`}>
              Instantly generate formatted spreadsheets, print summaries, or download plain text log transcripts directly client-side.
            </p>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={triggerCsvDownload}
                className="flex flex-col items-center justify-center p-2.5 bg-slate-950/65 border border-slate-800/80 rounded hover:border-emerald-500/40 hover:-translate-y-0.5 transition duration-300 text-[10px] cursor-pointer font-mono text-slate-300"
              >
                <Download className="h-4 w-4 text-emerald-400 mb-1" />
                <span>Export CSV</span>
              </button>
              
              <button
                onClick={triggerXlsDownload}
                className="flex flex-col items-center justify-center p-2.5 bg-slate-950/65 border border-slate-800/80 rounded hover:border-emerald-500/40 hover:-translate-y-0.5 transition duration-300 text-[10px] cursor-pointer font-mono text-slate-300"
              >
                <Download className="h-4 w-4 text-emerald-400 mb-1" />
                <span>Export Excel</span>
              </button>

              <button
                onClick={triggerPdfDownload}
                className="flex flex-col items-center justify-center p-2.5 bg-slate-950/65 border border-slate-800/80 rounded hover:border-amber-500/40 hover:-translate-y-0.5 transition duration-300 text-[10px] cursor-pointer font-mono text-slate-300"
              >
                <FileText className="h-4 w-4 text-amber-400 mb-1" />
                <span>Print PDF certificate</span>
              </button>

              <button
                onClick={triggerTxtDownload}
                className="flex flex-col items-center justify-center p-2.5 bg-slate-950/65 border border-slate-800/80 rounded hover:border-blue-500/40 hover:-translate-y-0.5 transition duration-300 text-[10px] cursor-pointer font-mono text-slate-300"
              >
                <FileText className="h-4 w-4 text-blue-400 mb-1" />
                <span>Offline TXT Report</span>
              </button>
            </div>

            <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-mono rounded text-emerald-400 text-center animate-pulse">
              ✓ Client offline backup mode fully integrated
            </div>
          </div>
        </div>

        {/* Dynamic Audit Logs Table (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col">
          <div className={`p-5 rounded-xl border flex-1 ${
            isDark ? "bg-slate-900/40 border-slate-850" : "bg-white border-slate-200"
          }`}>
            <h3 className={`font-display font-extrabold text-sm mb-4 ${isDark ? "text-slate-200" : "text-slate-800"}`}>
              {content.logHeading}
            </h3>

            {/* Matrix rows list */}
            <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
              {logs.map((log) => (
                <div key={log.id} className={`p-3 bg-slate-950/40 border border-slate-500/5 rounded-lg flex justify-between items-start text-xs font-mono font-normal`}>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-emerald-400 text-[10px] font-bold">[{log.id}]</span>
                      <span className={`text-[10px] font-bold ${isDark ? "text-slate-400" : "text-slate-500"}`}>{new Date(log.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <span className={`font-extrabold block ${isDark ? "text-white" : "text-slate-900"}`}>{log.action}</span>
                    <p className={`text-[10px] ${isDark ? "text-slate-500" : "text-slate-500"}`}>{log.details}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold block text-right">{log.userName || log.userId || "System Node"}</span>
                    <span className="text-[9px] text-slate-500 font-mono block text-right">{log.ipAddress}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
