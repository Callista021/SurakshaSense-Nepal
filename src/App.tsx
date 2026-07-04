import "./firebase";
import React, { useState, useEffect } from "react";
import LandingPage from "./components/LandingPage";
import AuthPage from "./components/AuthPage";
import MainDashboard from "./components/MainDashboard";
import { User, UserRole } from "./types";
import { Activity, Radio, Shield, Globe, Terminal, LogIn } from "lucide-react";

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [lang, setLang] = useState<"EN" | "NE">("EN");
  const [showAuth, setShowAuth] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  // Sync real-time clock header
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now.toUTCString().replace("GMT", "UTC"));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAuthSuccess = (userData: { name: string; email: string; role: UserRole; organizationId?: string }) => {
    setUser({
      id: `usr-${Date.now()}`,
      email: userData.email,
      name: userData.name,
      role: userData.role,
      organizationId: userData.organizationId,
      avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100"
    });
    setShowAuth(false);
  };

  const handleLogout = () => {
    setUser(null);
    setShowAuth(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 flex flex-col justify-between selection:bg-emerald-500/30 selection:text-emerald-300" id="application-container">

      {/* 1. Global Navigation Bar */}
      <nav className="border-b border-slate-900/80 bg-slate-950/70 backdrop-blur-md sticky top-0 z-50 px-6 py-3.5 flex justify-between items-center" id="global-navbar">
        <div className="flex items-center gap-6">
          {/* Brand Logo */}
          <button
            onClick={() => {
              if (!user) {
                setShowAuth(false);
              }
            }}
            className="flex items-center gap-2.5 group hover:opacity-90 transition"
            id="nav-brand-logo"
          >
            <div className="h-8 w-8 rounded bg-slate-900 border border-slate-800 flex items-center justify-center font-display font-black text-white text-xs transition-transform group-hover:scale-105">
              SS
            </div>
            <div className="text-left">
              <span className="font-display font-extrabold text-sm text-white tracking-tight block">SurakshaSense</span>
              <span className="text-[10px] text-slate-500 font-mono tracking-wider block">IoT SAFETY ENGINE</span>
            </div>
          </button>

          {/* Real-time status heartbeat diagnostics */}
          <div className="hidden md:flex items-center gap-4 text-[10px] font-mono text-slate-500 border-l border-slate-900 pl-6">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Grid: Nepal District Node-A</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-slate-600">| Time:</span>
              <span className="text-slate-400">{currentTime || "Loading UTC..."}</span>
            </div>
          </div>
        </div>

        {/* Right side Language + Auth triggers */}
        <div className="flex items-center gap-3">

          {/* Language Switch Core Toggle */}
          <button
            onClick={() => setLang(prev => prev === "EN" ? "NE" : "EN")}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-850/80 border border-slate-800 rounded-lg text-slate-300 hover:text-white transition text-xs font-mono"
            title="Switch Language / भाषा परिवर्तन गर्नुहोस्"
            id="lang-switch-toggle"
          >
            <Globe className="h-3.5 w-3.5 text-emerald-400" />
            <span className="font-bold">{lang === "EN" ? "नेपाली (NE)" : "English (EN)"}</span>
          </button>

          {/* Action button conditional portal link */}
          {!user ? (
            !showAuth ? (
              <button
                onClick={() => setShowAuth(true)}
                className="flex items-center gap-1.5 px-4 py-1.5 bg-emerald-500 text-slate-950 hover:bg-emerald-400 active:scale-95 transition font-bold rounded-lg text-xs"
                id="btn-nav-login"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>{lang === "EN" ? "Portal Sign In" : "पोर्टल लगइन"}</span>
              </button>
            ) : (
              <button
                onClick={() => setShowAuth(false)}
                className="px-4 py-1.5 border border-slate-800 text-slate-400 hover:text-white transition rounded-lg text-xs font-mono"
              >
                {lang === "EN" ? "Back to SaaS Info" : "SaaS मुख्य पृष्ठ"}
              </button>
            )
          ) : (
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 rounded font-mono text-[9px] font-bold">
                {user.role}
              </span>
              <img
                src={user.avatarUrl}
                alt="Christina Avatar"
                referrerPolicy="no-referrer"
                className="h-7 w-7 rounded-full border border-slate-800 shadow"
              />
            </div>
          )}

        </div>
      </nav>

      {/* 2. Routing Canvas Main Screens */}
      <main className="flex-grow">
        {user ? (
          <MainDashboard user={user} onLogout={handleLogout} lang={lang} onChangeLanguage={setLang} />
        ) : showAuth ? (
          <AuthPage onSuccess={handleAuthSuccess} lang={lang} />
        ) : (
          <LandingPage onGetStarted={() => setShowAuth(true)} lang={lang} />
        )}
      </main>

    </div>
  );
}
