import React, { useState } from "react";
import { Cpu, Plus, Wifi, RefreshCw, Layers, ShieldCheck, BatteryCharging, Radio } from "lucide-react";
import { Device, DeviceStatus } from "../types";

interface DeviceProps {
  devices: Device[];
  lang: "EN" | "NE";
  theme: "dark" | "light";
  onRegisterDevice: (data: { name: string; buildingId: string; status: DeviceStatus }) => void;
}

export default function DeviceManagement({ devices, lang, theme, onRegisterDevice }: DeviceProps) {
  const isDark = theme === "dark";

  // Form states
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [buildingId, setBuildingId] = useState("building-1");
  const [calibrationDate, setCalibrationDate] = useState("2026-06-01");

  // OTA state per device
  const [otaState, setOtaState] = useState<Record<string, string>>({});

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    onRegisterDevice({
      name,
      buildingId,
      status: DeviceStatus.ONLINE
    });
    setName("");
    setShowForm(false);
  };

  const triggerOta = (id: string) => {
    setOtaState(prev => ({ ...prev, [id]: "Firmware pushing..." }));
    setTimeout(() => {
      setOtaState(prev => ({ ...prev, [id]: "OTA Successful (v3.2.4)" }));
    }, 1500);
  };

  const content = {
    EN: {
      title: "Enterprise Device Management Engine",
      subtitle: "Multi-tenant hardware registration, secure telemetry pipelines, and OTA management",
      addNew: "Register New IoT Controller Node",
      tableHeaderDevice: "Hardware Serial & Location",
      tableHeaderStatus: "Network Status",
      tableHeaderBattery: "Charge Index",
      tableHeaderCalibration: "Last Calibrated",
      tableHeaderActions: "Over-the-Air Updates",
      btnRegister: "Provision Node Component",
      labelName: "Controller Core Name Unique Badge",
      labelBuilding: "Deploy Building Ward",
      otaTrigger: "Perform OTA Flash",
      formTitle: "Provision Hardware Component"
    },
    NE: {
      title: "इन्टरप्राइज उपकरण व्यवस्थापन इन्जिन",
      subtitle: "बहु-किराया हार्डवेयर दर्ता, सुरक्षित टेलिमेट्री प्रणाली, र ओटीए (OTA) अपग्रेड व्यवस्थापन",
      addNew: "नयाँ आईओटी सेन्सर दर्ता गर्नुहोस्",
      tableHeaderDevice: "हार्डवेयर सिरियल र ठेगाना",
      tableHeaderStatus: "नेटवर्क स्थिति",
      tableHeaderBattery: "ब्याट्री स्तर",
      tableHeaderCalibration: "अन्तिम क्यालिब्रेसन",
      tableHeaderActions: "ओटीए (OTA) अपग्रेड",
      btnRegister: "उपकरण सुरक्षित रूपमा दर्ता गर्नुहोस्",
      labelName: "कम्पोनेन्ट मुख्य नाम / सिरियल",
      labelBuilding: "जडान भवन वार्ड",
      otaTrigger: "ओटीए फ्ल्यास गर्नुहोस्",
      formTitle: "नयाँ हार्डवेयर कम्पोनेन्ट थप्नुहोस्"
    }
  }[lang];

  return (
    <div className="space-y-6" id="device-management-container">
      
      {/* Header Rows */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className={`font-display font-black text-xl tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
            {content.title}
          </h2>
          <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`}>
            {content.subtitle}
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="group flex items-center gap-1.5 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold font-mono rounded-lg cursor-pointer text-xs"
          id="btn-register-device-form"
        >
          <Plus className="h-4 w-4 shrink-0" />
          {content.addNew}
        </button>
      </div>

      {/* New Device Registration form */}
      {showForm && (
        <form onSubmit={handleRegister} className={`p-5 rounded-2xl border ${
          isDark ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-white border-slate-200 text-slate-900"
        } max-w-xl space-y-4`}>
          <h3 className="font-display font-bold text-sm">{content.formTitle}</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
            <div className="space-y-1">
              <label className="block text-slate-400">{content.labelName}:</label>
              <input 
                type="text" 
                required
                value={name} 
                onChange={(e) => setName(e.target.value)}
                placeholder="E.g. ESP32-Ward-4A"
                className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-1 focus:ring-emerald-450 ${
                  isDark ? "bg-slate-950 border-slate-850 text-white" : "bg-slate-50 border-slate-250 text-slate-900"
                }`}
              />
            </div>

            <div className="space-y-1">
              <label className="block text-slate-400">{content.labelBuilding}:</label>
              <select
                value={buildingId}
                onChange={(e) => setBuildingId(e.target.value)}
                className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-1 focus:ring-emerald-450 cursor-pointer ${
                  isDark ? "bg-slate-950 border-slate-850 text-white" : "bg-slate-50 border-slate-250 text-slate-900"
                }`}
              >
                <option value="building-1">Kathmandu Central Kitchen (B1)</option>
                <option value="building-2">Pokhara Grand Boiler (B2)</option>
                <option value="building-3">Birgunj Storage Unit A (B3)</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button 
              type="button" 
              onClick={() => setShowForm(false)}
              className="px-3 py-1.5 border border-slate-700 text-slate-400 rounded-lg text-xs"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="px-4 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg text-xs"
            >
              {content.btnRegister}
            </button>
          </div>
        </form>
      )}

      {/* Hardware Node Telemetry List Table */}
      <div className={`rounded-xl border overflow-hidden ${
        isDark ? "bg-slate-900/40 border-slate-850" : "bg-white border-slate-200"
      }`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className={`border-b font-mono font-bold uppercase tracking-wider text-[10px] ${
                isDark ? "bg-slate-950/40 border-slate-850 text-slate-500" : "bg-slate-50 border-slate-200 text-slate-450"
              }`}>
                <th className="py-3 px-4">{content.tableHeaderDevice}</th>
                <th className="py-3 px-4">{content.tableHeaderStatus}</th>
                <th className="py-3 px-4">{content.tableHeaderBattery}</th>
                <th className="py-3 px-4">{content.tableHeaderCalibration}</th>
                <th className="py-3 px-4 text-right">{content.tableHeaderActions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-850/45 font-mono">
              {devices.map((dev) => {
                const otaStatus = otaState[dev.id];
                const isOnline = dev.status === "ONLINE";
                
                return (
                  <tr key={dev.id} className={`hover:bg-slate-50/5 transition ${isDark ? "text-slate-300" : "text-slate-800"}`}>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <Cpu className="h-4.5 w-4.5 text-emerald-400" />
                        <div>
                          <span className="font-extrabold text-white block text-xs">{dev.name}</span>
                          <span className="text-[10px] text-slate-500">Serial ID: {dev.id}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold ${
                        isOnline ? "bg-emerald-500/15 text-emerald-400" : "bg-slate-800 text-slate-500"
                      }`}>
                        <Wifi className="h-3 w-3" />
                        {isOnline ? "ONLINE" : "OFFLINE"}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono">
                      <span className="inline-flex items-center gap-1 text-[11px]">
                        <BatteryCharging className="h-3.5 w-3.5 text-emerald-400" />
                        {dev.batteryLevel}%
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="space-y-0.5">
                        <span className="text-white block text-[11px]">2026-06-01</span>
                        <span className="text-[9px] text-emerald-400 block font-sans">90 days remaining cycle</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {otaStatus ? (
                        <span className="text-[10px] font-mono font-bold text-amber-400 animate-pulse block">
                          {otaStatus}
                        </span>
                      ) : (
                        <button
                          onClick={() => triggerOta(dev.id)}
                          className="px-2.5 py-1 bg-slate-950/30 border border-slate-500/10 rounded font-bold cursor-pointer text-[10px] hover:bg-slate-800 text-slate-300"
                        >
                          {content.otaTrigger}
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
