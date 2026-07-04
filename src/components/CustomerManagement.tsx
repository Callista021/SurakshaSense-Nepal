import React, { useState } from "react";
import { Users, UserCheck, Shield, Sparkles, Building2, UserPlus, CreditCard, Key } from "lucide-react";
import { UserRole } from "../types";

interface CustomerProps {
  currentRole: UserRole;
  onChangeRole: (role: UserRole) => void;
  lang: "EN" | "NE";
  theme: "dark" | "light";
}

interface CustomerTenant {
  id: string;
  name: string;
  district: string;
  plan: string;
  activeSites: number;
}

export default function CustomerManagement({ currentRole, onChangeRole, lang, theme }: CustomerProps) {
  const isDark = theme === "dark";

  // Mock Tenant List
  const [tenants, setTenants] = useState<CustomerTenant[]>([
    { id: "ten-1", name: "Kathmandu Marriott Kitchens", district: "Kathmandu", plan: "Enterprise Safety Grid", activeSites: 8 },
    { id: "ten-2", name: "Pokhara Swiss Boilers Grand", district: "Kaski", plan: "Business Pro Sentinel", activeSites: 3 },
    { id: "ten-3", name: "Birgunj Gas Bottling Plant", district: "Parsa", plan: "Enterprise Safety Grid", activeSites: 4 }
  ]);

  // Form states
  const [showOnboard, setShowOnboard] = useState(false);
  const [tenantName, setTenantName] = useState("");
  const [district, setDistrict] = useState("Kathmandu");
  const [selectedPlan, setSelectedPlan] = useState("Business Pro Sentinel");

  const handleOnboard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tenantName) return;
    const newTenant: CustomerTenant = {
      id: `ten-${Math.random().toString(36).substring(4, 8)}`,
      name: tenantName,
      district,
      plan: selectedPlan,
      activeSites: 1
    };
    setTenants(prev => [...prev, newTenant]);
    setTenantName("");
    setShowOnboard(false);
  };

  const getRoleDesc = (role: UserRole) => {
    switch (role) {
      case UserRole.SUPER_ADMIN:
        return lang === "EN" 
          ? "Unrestricted administrative clearance. System recalibrations, system-wide overrides, global audits, billing configurations."
          : "पूर्ण सुरक्षा नियन्त्रण। प्रणाली क्यालिब्रेसन, विश्वव्यापी अडिट, र बिलिङ व्यवस्थापनमा पूर्ण पहुँच।";
      case UserRole.ORG_ADMIN:
        return lang === "EN"
          ? "Manages organization specific assets. Register devices, build facilities, provision safety officers and custom team members."
          : "संगठन विशिष्ट सम्पत्ति व्यवस्थापन। नयाँ उपकरण थप्ने, र सुरक्षा अधिकारीहरू नियुक्त गर्ने अनुमति।";
      case UserRole.SAFETY_OFFICER:
        return lang === "EN"
          ? "Monitors active alarm panels, acknowledges gas leaks, logs compliance audit trails, and coordinates with fire rescue services."
          : "आपतकालीन अलार्म प्यानल अनुगमन, ग्यास चुहावट घटना समाधान, र दमकल सेवासँग समन्वय।";
      case UserRole.TECHNICIAN:
        return lang === "EN"
          ? "Manages physical sensors baseline resistance, performs manual solenoid testing, triggers offline diagnostics updates."
          : "सेन्सर क्यालिब्रेसन, म्यानुअल सोलेनोइड परीक्षण, र अफलाइन निदान अद्यावधिकहरू नियन्त्रण गर्ने अनुमति।";
      case UserRole.USER:
        return lang === "EN"
          ? "Read-only access to localized alert dashboards, billing invoice downloads, subscription state checks."
          : "आफ्नो व्यक्तिगत ड्यासबोर्ड र ग्यास चुहावट चेतावनी मात्र हेर्न र बिल डाउनलोड गर्न सक्ने अनुमति।";
    }
  };

  const getRoleLabel = (role: UserRole) => {
    switch (role) {
      case UserRole.SUPER_ADMIN: return "Super Admin / महाप्रबन्धक";
      case UserRole.ORG_ADMIN: return "Organisation Admin / व्यवस्थापक";
      case UserRole.SAFETY_OFFICER: return "Safety Officer / सुरक्षा अधिकारी";
      case UserRole.TECHNICIAN: return "Technician / प्राविधिक";
      case UserRole.USER: return "General User / साधारण प्रयोगकर्ता";
    }
  };

  const content = {
    EN: {
      title: "Customer & Tenant Onboarding Center",
      subtitle: "Multi-tenant onboarding directory, membership profiles, and dynamic permission toggling",
      onboardTenant: "Onboard New Enterprise Tenant",
      formTitle: "Onboard New Organization Tenant",
      tenantLabel: "Organization Legal Vendor Name",
      cityLabel: "Nepal Administrative District Ward",
      membershipPlan: "Safety Subscription Plan Tier",
      btnProv: "Provision Enterprise Space",
      currentAuthBadge: "SCS AUTH Clearances Matrix",
      roleDescHeading: "Simulated Role Privilege Explanation"
    },
    NE: {
      title: "ग्राहक र टेनेन्ट अनबोर्डिङ केन्द्र",
      subtitle: "बहु-किराया अनबोर्डिङ निर्देशिका, सदस्यता प्रोफाइलहरू, र गतिशील अनुमति नियन्त्रण",
      onboardTenant: "नयाँ ग्राहक संस्था अनबोर्ड गर्नुहोस्",
      formTitle: "नयाँ संस्थागत सदस्य र ग्राहक दर्ता",
      tenantLabel: "संस्थाको कानुनी दर्ता नाम",
      cityLabel: "नेपाल प्रशासनिक जिल्ला वार्ड",
      membershipPlan: "सुरक्षा सब्सक्रिप्सन प्लान",
      btnProv: "संस्थालाई सुरक्षित रूपमा अनुमति प्रदान गर्नुहोस्",
      currentAuthBadge: "SCS सुरक्षा अनुमति म्याट्रिक्स",
      roleDescHeading: "सिमुलेटेड भूमिका सुरक्षा अनुमति विवरण"
    }
  }[lang];

  return (
    <div className="space-y-6" id="customer-management-container">
      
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
          onClick={() => setShowOnboard(!showOnboard)}
          className="group flex items-center gap-1.5 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold font-mono rounded-lg cursor-pointer text-xs"
          id="btn-onboard-customer-form"
        >
          <UserPlus className="h-4 w-4 shrink-0" />
          {content.onboardTenant}
        </button>
      </div>

      {/* Onboarding form */}
      {showOnboard && (
        <form onSubmit={handleOnboard} className={`p-5 rounded-2xl border ${
          isDark ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-white border-slate-200 text-slate-900"
        } max-w-xl space-y-4`}>
          <h3 className="font-display font-bold text-sm">{content.formTitle}</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
            <div className="space-y-1">
              <label className="block text-slate-400">{content.tenantLabel}:</label>
              <input 
                type="text" 
                required
                value={tenantName} 
                onChange={(e) => setTenantName(e.target.value)}
                placeholder="E.g. Hyatt Regency Kitchens (Nepal)"
                className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-1 focus:ring-emerald-450 ${
                  isDark ? "bg-slate-950 border-slate-850 text-white" : "bg-slate-50 border-slate-250 text-slate-900"
                }`}
              />
            </div>

            <div className="space-y-1">
              <label className="block text-slate-400">{content.cityLabel}:</label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-1 focus:ring-emerald-450 cursor-pointer ${
                  isDark ? "bg-slate-950 border-slate-850 text-white" : "bg-slate-50 border-slate-250 text-slate-900"
                }`}
              >
                <option value="Kathmandu">Kathmandu Valley</option>
                <option value="Lalitpur">Lalitpur Heights</option>
                <option value="Kaski">Pokhara Lakes Area</option>
                <option value="Parsa">Birgunj Border Block</option>
              </select>
            </div>

            <div className="space-y-1 sm:col-span-2">
              <label className="block text-slate-400">{content.membershipPlan}:</label>
              <select
                value={selectedPlan}
                onChange={(e) => setSelectedPlan(e.target.value)}
                className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-1 focus:ring-emerald-450 cursor-pointer ${
                  isDark ? "bg-slate-950 border-slate-850 text-white" : "bg-slate-50 border-slate-250 text-slate-900"
                }`}
              >
                <option value="Starter Sentry">Starter Sentry Tier</option>
                <option value="Business Pro Sentinel">Business Pro Sentinel Tier</option>
                <option value="Enterprise Safety Grid">Enterprise Safety Grid Tier</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button 
              type="button" 
              onClick={() => setShowOnboard(false)}
              className="px-3 py-1.5 border border-slate-700 text-slate-400 rounded-lg text-xs"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="px-4 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg text-xs"
            >
              {content.btnProv}
            </button>
          </div>
        </form>
      )}

      {/* Multi-role Hot Swapping simulator panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Swapping list (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className={`p-5 rounded-xl border ${isDark ? "bg-slate-950/40 border-slate-850 text-white" : "bg-white border-slate-200 text-slate-950"} space-y-4`}>
            
            <div className="flex justify-between items-center">
              <span className={`text-[10px] font-mono uppercase tracking-widest ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                Dynamic Safety Persona Playgrounds (SaaS testing)
              </span>
              <span className="p-1 px-2 rounded-full bg-amber-500/10 text-amber-400 text-[10px] font-mono animate-pulse">
                Hot-Swap Testing Engine
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {Object.values(UserRole).map((role) => {
                const isSelected = currentRole === role;
                
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => onChangeRole(role)}
                    className={`p-3.5 rounded-xl border text-left cursor-pointer transition flex justify-between items-center ${
                      isSelected 
                        ? "bg-emerald-500/10 border-emerald-500/50 text-emerald-300" 
                        : isDark
                          ? "bg-slate-900 border-slate-850/80 text-slate-400 hover:text-slate-200 hover:border-slate-800"
                          : "bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Key className={`h-4.5 w-4.5 ${isSelected ? "text-emerald-400 animate-pulse" : "text-slate-500"}`} />
                      <div>
                        <span className="font-extrabold block text-xs">{getRoleLabel(role)}</span>
                        <span className="text-[10px] text-slate-500 font-mono tracking-wider block uppercase">{role}</span>
                      </div>
                    </div>
                    {isSelected && (
                      <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Explainability Side pane (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className={`p-5 rounded-xl border flex flex-col justify-between h-full ${
            isDark ? "bg-slate-900/40 border-slate-850 text-white" : "bg-white border-slate-200 text-slate-950"
          }`}>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-emerald-400 animate-pulse" />
                <h3 className="font-display font-extrabold text-sm tracking-tight">{content.currentAuthBadge}</h3>
              </div>

              <div className="p-3.5 bg-slate-950/60 border border-slate-500/10 rounded-lg space-y-2">
                <span className="text-[10px] font-mono text-emerald-400 tracking-widest block uppercase">
                  {content.roleDescHeading}
                </span>
                <p className={`text-xs leading-relaxed ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                  {getRoleDesc(currentRole)}
                </p>
              </div>

              {/* Tenants summary */}
              <div className="border-t border-slate-500/10 pt-4 space-y-2 text-xs">
                <span className="font-bold text-slate-400 block uppercase font-mono text-[9px] tracking-wider">Monitored South Asia Tenants</span>
                {tenants.map(t => (
                  <div key={t.id} className="flex justify-between items-center bg-slate-950/20 p-2 rounded">
                    <div>
                      <span className="font-extrabold text-slate-200 block text-[11px]">{t.name}</span>
                      <span className="text-[9px] text-slate-500 font-mono">{t.district} • {t.plan}</span>
                    </div>
                    <span className="text-[10px] font-mono font-bold bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded">
                      {t.activeSites} Sites
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-500/10 text-[9px] font-mono text-slate-500 flex justify-between items-center">
              <span>Secure workspace credentials matrix</span>
              <span>v1.0.8</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
