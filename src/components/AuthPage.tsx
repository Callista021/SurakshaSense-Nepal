import React, { useState } from "react";
import { ShieldCheck, UserCheck, KeyRound, Mail, Smartphone, ArrowRight, UserPlus, Info } from "lucide-react";
import { UserRole } from "../types";

interface AuthProps {
  onSuccess: (user: { name: string; email: string; role: UserRole; organizationId?: string }) => void;
  lang: "EN" | "NE";
}

export default function AuthPage({ onSuccess, lang }: AuthProps) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.ORG_ADMIN);
  const [mfaCode, setMfaCode] = useState("");
  const [showMfa, setShowMfa] = useState(false);
  const [error, setError] = useState("");

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError(lang === "EN" ? "Please enter an email address" : "कृपया इमेल ठेगाना प्रविष्ट गर्नुहोस्");
      return;
    }
    if (!password) {
      setError(lang === "EN" ? "Please enter a password" : "कृपया पासवर्ड प्रविष्ट गर्नुहोस्");
      return;
    }
    setError("");

    // Simulate multi factor token grid trigger
    setShowMfa(true);
  };

  const verifyMfa = () => {
    if (mfaCode.length === 4) {
      setError("");

      const displayName = isRegister
        ? name
        : (name ? name : email.split("@")[0].toUpperCase());

      onSuccess({
        name: displayName || "Manual User",
        email: email,
        role: selectedRole,
        organizationId: selectedRole === UserRole.SUPER_ADMIN ? undefined : "org-1"
      });
    } else {
      setError(lang === "EN" ? "Please enter any 4-digit token code to verify." : "कृपया प्रमाणित गर्न कुनै पनि ४-अङ्कको टोकन कोड प्रविष्ट गर्नुहोस्।");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[85vh] px-4" id="auth-parent-container">
      <div className="max-w-md w-full bg-slate-900/50 border border-slate-850/80 rounded-2xl p-8 backdrop-blur-md shadow-2xl relative">

        {/* Glow accent */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent"></div>

        {/* Brand logo */}
        <div className="flex flex-col items-center space-y-2 mb-8">
          <div className="h-10 w-10 bg-destructive rounded-lg flex items-center justify-center font-display font-bold text-white text-lg shadow-lg shadow-red-500/10">
            SS
          </div>
          <h2 className="font-display font-bold text-xl text-white">SurakshaSense Security Portal</h2>
          <p className="text-xs text-slate-400">
            {lang === "EN" ? "Miltary-Grade Gas Monitoring Audit Hub" : "आकस्मिक ग्यास निगरानी अडिट लगइन पोर्टल"}
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 text-red-300 rounded text-xs leading-relaxed">
            {error}
          </div>
        )}

        {!showMfa ? (
          <form onSubmit={handleAuth} className="space-y-6">

            {/* Quick role selector banner */}
            <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-lg space-y-2">
              <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                {lang === "EN" ? "Choose Simulated Access Privilege Role" : "सिमुलेटेड प्रयोगकर्ता भूमिका रोज्नुहोस्"}
              </label>
              <div className="grid grid-cols-5 gap-1">
                <button
                  type="button"
                  onClick={() => setSelectedRole(UserRole.SUPER_ADMIN)}
                  className={`px-1 py-1.5 rounded text-[9px] font-medium transition text-center cursor-pointer ${selectedRole === UserRole.SUPER_ADMIN
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                    : "bg-slate-900 border border-slate-850 text-slate-500 hover:text-slate-400"
                    }`}
                  title="Super Admin"
                >
                  Super
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedRole(UserRole.ORG_ADMIN)}
                  className={`px-1 py-1.5 rounded text-[9px] font-medium transition text-center cursor-pointer ${selectedRole === UserRole.ORG_ADMIN
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                    : "bg-slate-900 border border-slate-850 text-slate-500 hover:text-slate-400"
                    }`}
                  title="Org Admin"
                >
                  Org
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedRole(UserRole.SAFETY_OFFICER)}
                  className={`px-1 py-1.5 rounded text-[9px] font-medium transition text-center cursor-pointer ${selectedRole === UserRole.SAFETY_OFFICER
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                    : "bg-slate-900 border-slate-850 text-slate-500 hover:text-slate-400"
                    }`}
                  title="Safety Officer"
                >
                  Safety
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedRole(UserRole.TECHNICIAN)}
                  className={`px-1 py-1.5 rounded text-[9px] font-medium transition text-center cursor-pointer ${selectedRole === UserRole.TECHNICIAN
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                    : "bg-slate-900 border-slate-850 text-slate-500 hover:text-slate-400"
                    }`}
                  title="Technician"
                >
                  Tech
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedRole(UserRole.USER)}
                  className={`px-1 py-1.5 rounded text-[9px] font-medium transition text-center cursor-pointer ${selectedRole === UserRole.USER
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                    : "bg-slate-900 border-slate-850 text-slate-500 hover:text-slate-400"
                    }`}
                  title="General User"
                >
                  User
                </button>
              </div>
            </div>

            {isRegister && (
              <div className="space-y-2">
                <label className="text-xs text-slate-400 block font-mono">
                  {lang === "EN" ? "Full Name" : "पूरा नाम"}
                </label>
                <div className="relative">
                  <UserPlus className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="E.g. Christina Rimal"
                    className="w-full bg-slate-950 border border-slate-850 focus:border-slate-700 focus:outline-none rounded-lg py-2.5 pl-10 pr-4 text-xs font-mono text-slate-200"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs text-slate-400 block font-mono">
                {lang === "EN" ? "Identity Email Address" : "परिचय इमेल ठेगाना"}
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full bg-slate-950 border border-slate-850 focus:border-slate-700 focus:outline-none rounded-lg py-2.5 pl-10 pr-4 text-xs font-mono text-slate-200"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs text-slate-400 block font-mono">
                {lang === "EN" ? "Secure Account Password" : "सुरक्षित पासवर्ड"}
              </label>
              <div className="relative">
                <KeyRound className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-950 border border-slate-850 focus:border-slate-700 focus:outline-none rounded-lg py-2.5 pl-10 pr-4 text-xs font-mono text-slate-200"
                />
              </div>
              <span className="text-[10px] text-slate-500 block">
                {lang === "EN" ? "* Enter any custom key containing at least 6 characters." : "* कम्तिमा ६ वर्णहरू भएको कुनै पासवर्ड प्रविष्ट गर्नुहोस्।"}
              </span>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-500 text-slate-950 hover:bg-emerald-400 font-bold py-3 px-4 rounded-lg text-xs tracking-wider uppercase transition flex items-center justify-center gap-2"
              id="auth-submit-btn"
            >
              {isRegister ? (lang === "EN" ? "REGISTER ACCOUNT" : "खाता दर्ता गर्नुहोस्") : (lang === "EN" ? "SECURE SECRETS ACCESS" : "सुरक्षित पहुँच प्रवेश")}
              <ArrowRight className="h-4 w-4" />
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setIsRegister(!isRegister)}
                className="text-[11px] text-emerald-400 hover:underline font-mono"
              >
                {isRegister
                  ? (lang === "EN" ? "Already have an account? Access Credentials" : "पहिल्यै खाता छ? लगइन गर्नुहोस्")
                  : (lang === "EN" ? "First time integrating? Create Organization Tenant" : "पहिलो पटक हो? नयाँ संगठन बनाउनुहोस्")}
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-6">
            <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-lg flex items-start gap-3">
              <Smartphone className="h-5 w-5 text-emerald-400 mt-0.5 shrink-0" />
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-200">2-Factor MFA Verification Required</span>
                <p className="text-[10px] text-slate-400">
                  {lang === "EN"
                    ? "SMS simulated dispatch. Enter any 4-digit verification code to complete safety check."
                    : "सिमुलेटेड सुरक्षा सन्देश पठाइएको छ। कृपया कुनै पनि ४-अङ्कको कोर्ड हाल्नुहोस्।"}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs text-slate-400 block font-mono">
                {lang === "EN" ? "MFA Security Token (4-Digits)" : "सुरक्षा टोकन कोड (४-अङ्क)"}
              </label>
              <input
                type="text"
                maxLength={4}
                required
                value={mfaCode}
                onChange={(e) => setMfaCode(e.target.value)}
                placeholder="E.g. 1234"
                className="w-full bg-slate-950 border border-slate-850 text-center tracking-[1rem] focus:border-slate-700 focus:outline-none rounded-lg py-3 text-lg font-mono text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 text-center">
              <button
                onClick={() => setShowMfa(false)}
                className="px-4 py-2 border border-slate-800 rounded-lg text-xs text-slate-400 hover:bg-slate-900 transition"
              >
                {lang === "EN" ? "BACK" : "फिर्ता"}
              </button>
              <button
                onClick={verifyMfa}
                className="px-4 py-2 bg-emerald-500 rounded-lg text-xs text-slate-950 font-bold hover:bg-emerald-400 transition"
                id="btn-mfa-verify"
              >
                {lang === "EN" ? "VERIFY TOKEN" : "टोकन प्रमाणित गर्नुहोस्"}
              </button>
            </div>
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-slate-850 flex items-center gap-2 text-slate-500 text-[10px]">
          <Info className="h-4.5 w-4.5" />
          <span>Role chosen maps metadata features automatically. No actual database provision needed.</span>
        </div>

      </div>
    </div>
  );
}
