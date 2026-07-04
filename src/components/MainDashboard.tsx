import React, { useState, useEffect, useRef } from "react";
import { 
  Building, ShieldAlert, Wifi, WifiOff, Zap, Play, RotateCcw, 
  Trash2, Radio, CheckCircle, Flame, Plus, Shield, Layers, HelpCircle, 
  Sparkles, Download, Phone, RefreshCw, Key, LogOut, Check, Search, FileText, Cpu,
  Sun, Moon, Home, Layers2, Bell, CreditCard, Building2, Terminal,
  Smartphone, Volume2, VolumeX, Menu, X, ArrowLeft
} from "lucide-react";
import { User, UserRole, Building as BuildingType, Device, Sensor, Alert, EmergencyContact, EmergencyService, AuditLog, AIAnalysis, SensorType, DeviceStatus } from "../types";

// Import core modules
import ExecutiveDashboard from "./ExecutiveDashboard";
import LiveMonitoring from "./LiveMonitoring";
import AiIntelligence from "./AiIntelligence";
import IncidentCommand from "./IncidentCommand";
import DeviceManagement from "./DeviceManagement";
import CustomerManagement from "./CustomerManagement";
import ComplianceCenter from "./ComplianceCenter";
import EmergencyLayer from "./EmergencyLayer";
import BillingModule from "./BillingModule";
import SmartCityCommand from "./SmartCityCommand";
import DeveloperConsole from "./DeveloperConsole";

interface DashboardProps {
  user: User;
  onLogout: () => void;
  lang: "EN" | "NE";
  onChangeLanguage?: (l: "EN" | "NE") => void;
}

export default function MainDashboard({ user, onLogout, lang, onChangeLanguage }: DashboardProps) {
  // Theme state
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  
  // Simulated active user role (supports hot swapping in CustomerManagement)
  const [simulatedRole, setSimulatedRole] = useState<UserRole>(user.role);

  // Database States matching Express structure
  const [organizations, setOrganizations] = useState<any[]>([]);
  const [buildings, setBuildings] = useState<BuildingType[]>([]);
  const [rooms, setRooms] = useState<any[]>([]);
  const [devices, setDevices] = useState<Device[]>([]);
  const [sensors, setSensors] = useState<Sensor[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [services, setServices] = useState<EmergencyService[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [subscriptions, setSubscriptions] = useState<any[]>([]);
  const [invoices, setInvoices] = useState<any[]>([]);

  // Simulation controls
  const [simActive, setSimActive] = useState(false);
  const [simLoading, setSimLoading] = useState(false);

  // Selected device for calibration details view & AI analysis triggers
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>("dev-1");
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysis | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  // Error management
  const [errorText, setErrorText] = useState("");

  // Re-fetch helper triggers
  const [triggerRefresh, setTriggerRefresh] = useState(0);

  // SSE stream connection ref
  const sseRef = useRef<EventSource | null>(null);

  // Mobile App frame and sound simulation states - adapt automatically to user device width
  const [viewMode, setViewMode] = useState<"mobile" | "desktop">(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth < 1024 ? "mobile" : "desktop";
    }
    return "desktop";
  });

  useEffect(() => {
    const handleViewportResize = () => {
      if (window.innerWidth < 1024) {
        setViewMode("mobile");
      } else {
        setViewMode("desktop");
      }
    };
    handleViewportResize();
    window.addEventListener("resize", handleViewportResize);
    return () => window.removeEventListener("resize", handleViewportResize);
  }, []);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [showMoreServices, setShowMoreServices] = useState(false);
  const [mobileTime, setMobileTime] = useState("09:41");

  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const sirenIntervalRef = useRef<any>(null);

  // Sync mobile status bar clock
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      let hrs = now.getHours();
      let mins = now.getMinutes();
      const hrsStr = hrs < 10 ? `0${hrs}` : `${hrs}`;
      const minsStr = mins < 10 ? `0${mins}` : `${mins}`;
      setMobileTime(`${hrsStr}:${minsStr}`);
    };
    updateClock();
    const t = setInterval(updateClock, 10000);
    return () => clearInterval(t);
  }, []);

  // Web Audio gas telemetry hazard alarm sounder
  useEffect(() => {
    if (simActive && soundEnabled) {
      startSiren();
    } else {
      stopSiren();
    }
    return () => stopSiren();
  }, [simActive, soundEnabled]);

  const startSiren = () => {
    try {
      stopSiren();
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      
      const ctx = new AudioCtx();
      audioContextRef.current = ctx;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.06, ctx.currentTime); // Soft volume limit
      gain.connect(ctx.destination);

      const osc1 = ctx.createOscillator();
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(680, ctx.currentTime);
      osc1.connect(gain);
      osc1.start();

      const osc2 = ctx.createOscillator();
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(340, ctx.currentTime);
      osc2.connect(gain);
      osc2.start();

      oscillatorsRef.current = [osc1, osc2];

      sirenIntervalRef.current = setInterval(() => {
        if (!ctx || ctx.state === "closed") return;
        const now = ctx.currentTime;
        osc1.frequency.setValueAtTime(680, now);
        osc1.frequency.linearRampToValueAtTime(940, now + 0.35);
        osc1.frequency.linearRampToValueAtTime(680, now + 0.7);

        osc2.frequency.setValueAtTime(340, now);
        osc2.frequency.linearRampToValueAtTime(470, now + 0.35);
        osc2.frequency.linearRampToValueAtTime(340, now + 0.7);
      }, 700);

    } catch (e) {
      console.warn("Audio Context launch deferred or blocked:", e);
    }
  };

  const stopSiren = () => {
    if (sirenIntervalRef.current) {
      clearInterval(sirenIntervalRef.current);
      sirenIntervalRef.current = null;
    }
    if (oscillatorsRef.current.length > 0) {
      oscillatorsRef.current.forEach(osc => {
        try {
          osc.stop();
          osc.disconnect();
        } catch(e){}
      });
      oscillatorsRef.current = [];
    }
    if (audioContextRef.current) {
      try {
        audioContextRef.current.close();
      } catch(e){}
      audioContextRef.current = null;
    }
  };

  // Active Menu Tabs
  type TabType = "executive" | "monitoring" | "ai" | "incident" | "devices" | "customers" | "compliance" | "emergency" | "billing" | "smartcity" | "developer";
  const [activeTab, setActiveTab] = useState<TabType>("executive");

  // Network connection and simulation states
  const [simulatedNetworkLoss, setSimulatedNetworkLoss] = useState(false);
  const [isOnline, setIsOnline] = useState<boolean>(typeof window !== "undefined" ? window.navigator.onLine : true);
  const [connectionStatus, setConnectionStatus] = useState<"connected" | "offline" | "connecting">("connected");

  // Local offline queue state for buffering data during power/internet failures (sabai tira light hunna)
  const [offlineQueue, setOfflineQueue] = useState<any[]>(() => {
    try {
      const saved = localStorage.getItem("suraksasense_offline_queue");
      return saved ? JSON.parse(saved) : [];
    } catch(e) {
      return [];
    }
  });

  const addOfflineEvent = (type: string, description: string, details: string, actor: string = "System Operator") => {
    const newEvent = {
      id: `off-${Math.floor(100000 + Math.random() * 900000)}`,
      timestamp: new Date().toISOString(),
      type,
      description,
      details,
      actor
    };
    
    setOfflineQueue(prev => {
      const updated = [newEvent, ...prev];
      try {
        localStorage.setItem("suraksasense_offline_queue", JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });

    // Mirror to active client log state for visual transparency
    const localAudit: any = {
      id: `log-temp-${Math.floor(9000 + Math.random() * 999)}`,
      timestamp: new Date().toISOString(),
      userName: actor,
      action: "OFFLINE_RECORDED",
      module: "Configuration",
      details: `[COMMUNICATION INDEPENDENT BUFFER]: ${description}. Local Details: ${details}`,
      ipAddress: "Battery Backup Solar Grid"
    };
    setAuditLogs(prev => [localAudit, ...prev]);
  };

  // Load initial environment state on mount
  useEffect(() => {
    if (!simulatedNetworkLoss) {
      fetchInitialState();
    }
  }, [triggerRefresh]);

  const fetchInitialState = () => {
    if (simulatedNetworkLoss) {
      return Promise.reject(new Error("Simulated network loss active"));
    }
    return fetch("/api/initial-state")
      .then((res) => {
        if (!res.ok) throw new Error("Fetch failed");
        return res.json();
      })
      .then((data) => {
        setOrganizations(data.organizations || []);
        setBuildings(data.buildings || []);
        setRooms(data.rooms || []);
        setDevices(data.devices || []);
        setSensors(data.sensors || []);
        setAlerts(data.alerts || []);
        setContacts(data.emergencyContacts || []);
        setServices(data.emergencyServices || []);
        setAuditLogs(data.auditLogs || []);
        setSubscriptions(data.subscriptions || []);
        setInvoices(data.invoices || []);
        setSimActive(data.simulationActive);
        
        setIsOnline(true);
        setConnectionStatus("connected");
      })
      .catch((err) => {
        console.error("Error fetching SurakshaSense initial state:", err);
        setErrorText("Server Connection Error. Falling back to internal triggers.");
        setIsOnline(false);
        setConnectionStatus("offline");
      });
  };

  const setupSSE = () => {
    if (simulatedNetworkLoss) {
      if (sseRef.current) {
        sseRef.current.close();
        sseRef.current = null;
      }
      return;
    }

    if (sseRef.current) {
      sseRef.current.close();
    }

    try {
      const sse = new EventSource("/api/stream");
      sseRef.current = sse;

      sse.onopen = () => {
        if (!simulatedNetworkLoss) {
          setConnectionStatus("connected");
          setIsOnline(true);
        }
      };

      sse.onmessage = (event) => {
        if (simulatedNetworkLoss) return;
        try {
          const liveInfo = JSON.parse(event.data);
          if (liveInfo.sensors) setSensors(liveInfo.sensors);
          if (liveInfo.devices) setDevices(liveInfo.devices);
          if (liveInfo.alerts) setAlerts(liveInfo.alerts);
          if (liveInfo.buildings) setBuildings(liveInfo.buildings);
          
          setConnectionStatus("connected");
          setIsOnline(true);
        } catch (e) {
          console.error("Error parsing EventSource stream info:", e);
        }
      };

      sse.onerror = () => {
        console.warn("EventSource disconnected or returned error. Reverting to poll fallback.");
        if (typeof window !== "undefined" && !window.navigator.onLine) {
          setConnectionStatus("offline");
          setIsOnline(false);
        }
      };
    } catch (e) {
      console.error("Failed to construct EventSource:", e);
    }
  };

  // Browser level network listener setup
  useEffect(() => {
    const handleOnline = () => {
      if (!simulatedNetworkLoss) {
        setIsOnline(true);
        setConnectionStatus("connecting");
        handleManualReconnect();
      }
    };

    const handleOffline = () => {
      setIsOnline(false);
      setConnectionStatus("offline");
    };

    if (typeof window !== "undefined") {
      window.addEventListener("online", handleOnline);
      window.addEventListener("offline", handleOffline);
    }

    setupSSE();

    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("online", handleOnline);
        window.removeEventListener("offline", handleOffline);
      }
      if (sseRef.current) {
        sseRef.current.close();
      }
    };
  }, [simulatedNetworkLoss]);

  // Handle manual reconnect trigger and automatically reconcile offline buffer queues
  const handleManualReconnect = () => {
    if (simulatedNetworkLoss) {
      setErrorText("Simulated network loss is active. Turn off simulated network loss to connect.");
      return;
    }

    setConnectionStatus("connecting");
    setIsOnline(true); // temporary retry states
    
    setTimeout(() => {
      fetchInitialState()
        .then(() => {
          setupSSE();
          
          // Re-get saved local queue
          let cachedEvents: any[] = [];
          try {
            const saved = localStorage.getItem("suraksasense_offline_queue");
            if (saved) cachedEvents = JSON.parse(saved);
          } catch(e){}

          if (cachedEvents.length > 0) {
            fetch("/api/sync-offline-queue", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ events: cachedEvents })
            })
              .then(res => res.json())
              .then(data => {
                if (data.success) {
                  setOfflineQueue([]);
                  try {
                    localStorage.removeItem("suraksasense_offline_queue");
                    localStorage.removeItem("suraksasense_local_invoices");
                  } catch(e){}
                  if (data.auditLogs) {
                    setAuditLogs(data.auditLogs);
                  }
                  setErrorText(`🟢 SYSTEM SYNCHRONIZED: Successfully synchronized ${cachedEvents.length} offline events/payments to central servers.`);
                }
              })
              .catch(err => {
                console.error("Backend offline sync dispatch error:", err);
              });
          }
        })
        .catch((err) => {
          console.error("Manual reconnection failed:", err);
          setIsOnline(false);
          setConnectionStatus("offline");
        });
    }, 800);
  };

  // Trigger disconnection state when simulatedNetworkLoss is enabled
  useEffect(() => {
    if (simulatedNetworkLoss) {
      setIsOnline(false);
      setConnectionStatus("offline");
      if (sseRef.current) {
        sseRef.current.close();
        sseRef.current = null;
      }
    } else {
      handleManualReconnect();
    }
  }, [simulatedNetworkLoss]);

  // AI Predictor Analysis Caller with Gemini on Node.js Server
  const handleAiDiagnosis = () => {
    const selectedDev = devices[0] || { id: "dev-1", name: "Thamel Cooker Central Box", buildingId: "b-1" };
    const selectedSns = sensors[0] || { type: "MQ-2 LPG Compound", currentPpm: 120 };
    const selectedBld = buildings[0] || { name: "Thamel Restaurant Hub", address: "Ward 4, Kathmandu" };

    if (!selectedDev) return;

    setAiLoading(true);
    setAiAnalysis(null);

    fetch("/api/ai/diagnose", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        deviceId: selectedDev.name,
        sensorType: selectedSns.type,
        ppmValue: selectedSns.currentPpm,
        location: `${selectedBld?.name || "Kathmandu Palace Kitchens"}, ${selectedBld?.address || "Kathmandu, Nepal"}`,
        previousTrend: simActive ? "Surging exponentially above safety threshold limits 1200 PPM" : "Nominal flat state 120 PPM"
      })
    })
      .then(res => res.json())
      .then(data => {
        setAiAnalysis(data);
        setAiLoading(false);
      })
      .catch(err => {
        console.error("AI diagnostics call failure", err);
        setAiLoading(false);
      });
  };

  // Toggle active gas leak trigger simulation
  const handleSimulationToggle = () => {
    setSimLoading(true);
    const nextState = !simActive;

    fetch("/api/simulate-leak", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isCritical: nextState })
    })
      .then(res => res.json())
      .then(data => {
        setSimActive(nextState);
        setSimLoading(false);
        setTriggerRefresh(prev => prev + 1);
        if (!nextState) {
          setAiAnalysis(null);
        }
      })
      .catch(err => {
        console.error(err);
        setSimLoading(false);
      });
  };

  // Manual Shutoff Remote override toggle
  const handleValveToggle = () => {
    const currentStatus = devices.some(d => d.valveLocked);
    const targetDevId = devices[0]?.id || "dev-1";

    fetch("/api/devices/toggle-valve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ deviceId: targetDevId, valveLocked: !currentStatus })
    })
      .then(res => res.json())
      .then(data => {
        setTriggerRefresh(prev => prev + 1);
      })
      .catch(err => console.error(err));
  };

  // Resolve alert operator desk
  const handleResolveAlert = (alertId: string) => {
    fetch("/api/alerts/resolve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ alertId, status: "RESOLVED", notes: "Operator cleared alarm." })
    })
      .then(res => res.json())
      .then(() => {
        setTriggerRefresh(prev => prev + 1);
      })
      .catch(err => console.error(err));
  };

  // Register device node wrapper
  const handleRegisterDevice = (data: { name: string; buildingId: string; status: DeviceStatus }) => {
    fetch("/api/devices/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: data.name,
        roomId: "rm-1",
        type: SensorType.MQ2_LPG
      })
    })
      .then(res => res.json())
      .then(() => {
        setTriggerRefresh(prev => prev + 1);
      })
      .catch(err => console.error(err));
  };

  // Switch Theme helper
  const handleToggleTheme = () => {
    setTheme(prev => prev === "dark" ? "light" : "dark");
  };

  // Translation helpers
  const translations = {
    EN: {
      brand: "SurakshaSense",
      slogan: "SaaS & IoT Industrial Safety Grid",
      activePrivilege: "Active Clearance Matrix:",
      logout: "Exit Space",
      toggleLang: "नेपाली",
      simSolenoidState: "Solenoid: CLOSED",
      simSolenoidStateNom: "Solenoid: NOMINAL"
    },
    NE: {
      brand: "सुरक्षासेन्स",
      slogan: "साँस र आईओटी औद्योगिक सुरक्षा प्रणाली",
      activePrivilege: "सक्रिय सुरक्षा पहुँच स्तरः",
      logout: "बाहिर निस्कनुहोस्",
      toggleLang: "English",
      simSolenoidState: "सोलेनोइड भल्भ: बन्द",
      simSolenoidStateNom: "सोलेनोइड भल्भ: प्रवाह सुचारु"
    }
  }[lang];

  // Tab definitions
  const menus: { id: TabType; labelEN: string; labelNE: string; icon: React.ReactNode; permissions: UserRole[] }[] = [
    { id: "executive", labelEN: "Executive Dashboard", labelNE: "कार्यकारी ड्यासबोर्ड", icon: <Shield className="h-4 w-4" />, permissions: [UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.SAFETY_OFFICER, UserRole.TECHNICIAN, UserRole.USER] },
    { id: "monitoring", labelEN: "Live Monitoring Center", labelNE: "लाइव मोनिटरिंग केन्द्र", icon: <Radio className="h-4 w-4" />, permissions: [UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.SAFETY_OFFICER, UserRole.TECHNICIAN, UserRole.USER] },
    { id: "ai", labelEN: "AI Risk Intelligence", labelNE: "एआई जोखिम विश्लेषण", icon: <Sparkles className="h-4 w-4" />, permissions: [UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.SAFETY_OFFICER, UserRole.TECHNICIAN] },
    { id: "incident", labelEN: "Incident Command Center", labelNE: "आपतकालीन नियन्त्रण कक्ष", icon: <Flame className="h-4 w-4" />, permissions: [UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.SAFETY_OFFICER] },
    { id: "devices", labelEN: "SaaS Device Registry", labelNE: "उपकरण दर्ता केन्द्र", icon: <Cpu className="h-4 w-4" />, permissions: [UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.TECHNICIAN] },
    { id: "customers", labelEN: "Tenant Onboarding profiles", labelNE: "ग्राहक अनबोर्डिङ प्रोफाइलहरू", icon: <Layers className="h-4 w-4" />, permissions: [UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN] },
    { id: "compliance", labelEN: "Compliance Audit Trail", labelNE: "नियामक अनुपालन र अडिट", icon: <FileText className="h-4 w-4" />, permissions: [UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.SAFETY_OFFICER] },
    { id: "emergency", labelEN: "Escalation Matrix Setup", labelNE: "आपतकालीन एसएमएस सेटिङ", icon: <Bell className="h-4 w-4" />, permissions: [UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN] },
    { id: "billing", labelEN: "Billing Subscription Hub", labelNE: "बिलिङ र सब्सक्रिप्सन", icon: <CreditCard className="h-4 w-4" />, permissions: [UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.USER] },
    { id: "smartcity", labelEN: "Municipal Smart City Command", labelNE: "स्मार्ट सिटी कमाण्ड म्याट्रिक्स", icon: <Building2 className="h-4 w-4" />, permissions: [UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.SAFETY_OFFICER, UserRole.USER, UserRole.TECHNICIAN] },
    { id: "developer", labelEN: "Developer Deliverables Console", labelNE: "प्राविधिक कन्सोल र ERD Specs", icon: <Terminal className="h-4 w-4" />, permissions: [UserRole.SUPER_ADMIN, UserRole.TECHNICIAN] }
  ];

  return (
    <div className={`min-h-screen w-full transition-all duration-300 select-none flex flex-col ${
      theme === "dark" ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"
    }`} id="main-safe-gas-applet">

      {/* Dynamic Mobile/Desktop Sandbox Swapper Navigation Bar */}
      <div className="bg-slate-900 border-b border-slate-800/80 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs z-50">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded bg-emerald-500 flex items-center justify-center font-black text-[10px] text-slate-950">SS</div>
          <span className="font-mono text-[10px] text-slate-400 hidden sm:inline uppercase tracking-widest">SurakshaSense Nepal Enterprise Environment</span>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Audio Siren Alert Toggle */}
          <button
            onClick={() => setSoundEnabled(prev => !prev)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold font-mono transition text-[11px] cursor-pointer hover:border-rose-500/30 border border-transparent ${
              soundEnabled ? "bg-rose-500/20 border-rose-500/40 text-rose-300" : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
            }`}
            title="Toggle Web Audio Siren on hazard leak simulation"
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5 text-rose-400" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{soundEnabled ? "Audio Siren Indicator: UNMUTED" : "Sirens: MUTED"}</span>
          </button>

          {/* Simulated Network Drop toggle for QA/Sandbox preview */}
          <button
            onClick={() => setSimulatedNetworkLoss(prev => !prev)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold font-mono transition text-[11px] cursor-pointer hover:border-amber-500/30 border border-transparent ${
              simulatedNetworkLoss 
                ? "bg-amber-500/25 border border-amber-500/40 text-amber-300 animate-pulse" 
                : "bg-slate-800 text-slate-400 hover:bg-slate-700/80 hover:text-slate-200"
            }`}
            title="Simulate losing internet connection or API server drop"
          >
            {simulatedNetworkLoss ? <WifiOff className="h-3.5 w-3.5 text-amber-400" /> : <Wifi className="h-3.5 w-3.5 text-emerald-400" />}
            <span>{simulatedNetworkLoss ? "Simulated: OFFLINE" : "Simulate: INTERNET LOSS"}</span>
          </button>
        </div>
      </div>

      {/* RENDER MODE 1: THE SMARTPHONE APP MOCKUP (DEFAULT) */}
      {viewMode === "mobile" ? (
        <div className="flex-1 flex justify-center items-center py-4 bg-slate-950/80 px-2 select-none">
          
          {/* Hardware Device Container bezel (disappears into standard fullscreen on mobile views) */}
          <div className="w-full max-w-sm h-[820px] rounded-[48px] border-[5px] border-slate-900 ring-12 ring-slate-800 bg-slate-950 shadow-2xl relative overflow-hidden flex flex-col">
            
            {/* 1. Dynamic Island Top Notch */}
            <div className={`absolute top-0.5 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-50 flex items-center justify-center transition-all ${
              simActive ? "ring-2 ring-red-500 animate-pulse bg-red-950" : ""
            }`}>
              {simActive ? (
                <div className="flex items-center gap-1 px-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-400 animate-ping"></span>
                  <span className="text-[8px] text-red-300 font-mono font-black tracking-tighter uppercase whitespace-nowrap">LEAK WARNING</span>
                </div>
              ) : (
                <div className="h-1.5 w-1.5 rounded-full bg-emerald-400"></div>
              )}
            </div>

            {/* 2. Top Carrier network Status bar */}
            <div className="h-10 bg-slate-950/95 flex items-center justify-between px-6 text-[10px] font-mono text-slate-400 select-none z-40 shrink-0">
              <div className="flex items-center gap-1">
                <span className="font-bold">{mobileTime}</span>
                <span className="p-0.5 bg-emerald-500/10 text-emerald-400 text-[8px] font-bold rounded scale-90">5G</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[8px]">SurakshaSense GSM</span>
                {connectionStatus === "connected" ? (
                  <Wifi className="h-3 w-3 text-emerald-400" />
                ) : connectionStatus === "connecting" ? (
                  <RefreshCw className="h-3 w-3 text-amber-400 animate-spin" />
                ) : (
                  <WifiOff className="h-3 w-3 text-rose-400 animate-pulse" />
                )}
                <div className="h-3 w-5 border border-slate-700 rounded-sm p-0.5 flex items-center">
                  <div className={`h-full w-full rounded-2xs ${connectionStatus === "connected" ? "bg-emerald-400" : "bg-rose-400 animate-pulse"}`}></div>
                </div>
              </div>
            </div>

            {/* 3. Smartphone App Header */}
            <header className="px-4 py-3 border-b border-slate-900 bg-slate-950/95 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-lg bg-emerald-500 flex items-center justify-center font-display font-black text-slate-950 text-xs">
                  SS
                </div>
                <div>
                  <h1 className="font-display font-extrabold text-[13px] text-white tracking-tight">
                    {lang === "EN" ? "SurakshaSense Mobile" : "सुरक्षासेन्स मोबाइल"}
                  </h1>
                  <span className="text-[8px] font-mono text-slate-500 block uppercase">
                    Nepal IoT Grid Hub
                  </span>
                </div>
              </div>

              {/* Top Bar Quick Switcher Group */}
              <div className="flex items-center gap-1.5">
                {/* Language switch */}
                <button
                  onClick={() => onChangeLanguage && onChangeLanguage(lang === "EN" ? "NE" : "EN")}
                  className="px-2 py-1 bg-slate-900 border border-slate-800 text-[9px] font-bold font-mono rounded text-slate-300"
                >
                  {lang === "EN" ? "नेपाली" : "EN"}
                </button>
                {/* Theme toggle */}
                <button
                  onClick={handleToggleTheme}
                  className="p-1 px-1.5 bg-slate-900 border border-slate-800 text-[9px] rounded text-slate-300"
                >
                  {theme === "dark" ? "☀️" : "🌙"}
                </button>
              </div>
            </header>

            {/* Persistent Mobile Offline Indicator Banner */}
            {connectionStatus !== "connected" && (
              <div className={`px-4 py-2 flex items-center justify-between text-[10px] animate-fade-in z-35 shrink-0 border-b ${
                connectionStatus === "connecting" 
                  ? "bg-amber-950/90 border-amber-800/40 text-amber-200" 
                  : "bg-rose-950/90 border-rose-800/50 text-rose-200"
              }`} id="mobile-offline-banner">
                <div className="flex items-center gap-1.5">
                  {connectionStatus === "connecting" ? (
                    <RefreshCw className="h-3 w-3 text-amber-400 animate-spin" />
                  ) : (
                    <WifiOff className="h-3.5 w-3.5 text-rose-400 animate-pulse" />
                  )}
                  <span className="font-mono font-semibold tracking-tight">
                    {connectionStatus === "connecting"
                      ? (lang === "EN" ? "Reconnecting..." : "पुनः जडान हुँदै...")
                      : (lang === "EN" ? "Offline Mode (Internet Loss)" : "अफलाइन मोड (नेटवर्क टुट्यो)")}
                  </span>
                </div>
                <button
                  onClick={handleManualReconnect}
                  disabled={connectionStatus === "connecting"}
                  className={`flex items-center gap-1 px-2 py-0.5 rounded-md text-[9px] font-mono font-black transition ${
                    connectionStatus === "connecting"
                      ? "bg-amber-900 text-amber-300 opacity-60 cursor-not-allowed"
                      : "bg-rose-500 text-slate-950 hover:bg-rose-400"
                  }`}
                  id="mobile-reconnect-btn"
                >
                  <RefreshCw className={`h-2 w-2 ${connectionStatus === "connecting" ? "animate-spin" : ""}`} />
                  <span>{connectionStatus === "connecting" ? (lang === "EN" ? "RETRYING" : "पर्खनुहोस्") : (lang === "EN" ? "RECONNECT" : "पुनः जडान")}</span>
                </button>
              </div>
            )}

            {/* 4. Identity Quick Bar Selector */}
            <div className="px-4 py-1.5 bg-slate-900/40 border-b border-slate-900 flex justify-between items-center text-[10px] shrink-0">
              <div className="flex items-center gap-1 text-slate-400">
                <Shield className="h-3.5 w-3.5 text-emerald-400" />
                <span className="font-bold">{lang === "EN" ? "Identity Mode:" : "पहुँच स्तर:"}</span>
              </div>
              <select
                value={simulatedRole}
                onChange={(e) => setSimulatedRole(e.target.value as UserRole)}
                className="bg-slate-950 text-emerald-400 border border-slate-800 font-mono px-1 py-0.5 rounded text-[10px] outline-none"
              >
                <option value={UserRole.SUPER_ADMIN}>Super Admin</option>
                <option value={UserRole.ORG_ADMIN}>Org Manager</option>
                <option value={UserRole.SAFETY_OFFICER}>Safety Officer</option>
                <option value={UserRole.TECHNICIAN}>Technician</option>
                <option value={UserRole.USER}>Resident/User</option>
              </select>
            </div>

            {/* Static Simulated Solenoid Warning */}
            <div className="px-4 py-1 bg-rose-500/10 text-[9px] font-mono flex items-center justify-between text-yellow-400 border-b border-slate-950 shrink-0">
              <span className="flex items-center gap-1">
                <div className={`h-1.5 w-1.5 rounded-full ${simActive ? "bg-red-500 animate-ping" : "bg-emerald-400"}`}></div>
                <span>Solenoid: {simActive ? "CLOSED/VALVE-INTERCEPT" : "FLOW SUCHARU"}</span>
              </span>
              <span>Grid: Zone Ward 4</span>
            </div>

            {/* 5. Mobile Dynamic Content Scroll Canvas (Scrollable) */}
            <div className="flex-1 overflow-y-auto p-4 pb-20 custom-app-scroller">
              
              {/* Dynamic Jumbotron Row Inside Mobile App */}
              <div className="mb-4">
                <div className={`p-4 rounded-xl border relative overflow-hidden ${
                  simActive ? "bg-red-950/20 border-red-500/30 text-slate-200" : "bg-slate-900/50 border-slate-800/80 text-white"
                }`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[8px] font-mono block text-emerald-400 tracking-widest uppercase">SurakshaSense Active Sentinel</span>
                      <h3 className="font-display font-black text-sm tracking-tight">
                        {simActive ? (lang === "EN" ? "CRITICAL HAZARD DETECTED" : "खतरा चेतावनी फेला पर्यो") : (lang === "EN" ? "Environment nominal" : "वातावरण सुरक्षित छ")}
                      </h3>
                    </div>
                    {/* Active buzzer bell */}
                    <div className={`p-2 rounded-full ${simActive ? "bg-red-500/20 text-red-400 animate-bounce" : "bg-emerald-500/10 text-emerald-400"}`}>
                      <Bell className="h-4 w-4" />
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-2 leading-relaxed">
                    {simActive 
                      ? "MQ-5 electrochemical sensor triggered. Shutoff Solenoid auto-actuated. High priority dispatch initiated."
                      : "Clean LPG arrays state monitored continuously across facility hubs."
                    }
                  </p>
                </div>
              </div>

              {/* RENDER THE ACTIVE SUB VIEW MODULARLY */}
              <div className="space-y-4">
                {activeTab === "executive" && (
                  <ExecutiveDashboard 
                    devices={devices} 
                    alerts={alerts} 
                    simActive={simActive} 
                    lang={lang} 
                    theme={theme} 
                    role={simulatedRole}
                    onToggleValve={handleValveToggle}
                  />
                )}

                {activeTab === "monitoring" && (
                  <LiveMonitoring 
                    devices={devices} 
                    simActive={simActive} 
                    lang={lang} 
                    theme={theme} 
                  />
                )}

                {activeTab === "ai" && (
                  <AiIntelligence 
                    simActive={simActive} 
                    lang={lang} 
                    theme={theme} 
                    onTriggerAiDiagnosis={handleAiDiagnosis}
                    aiDiagnosisOutput={aiAnalysis?.diagnosticReport}
                    isAiDiagnosing={aiLoading}
                  />
                )}

                {activeTab === "incident" && (
                  <IncidentCommand 
                    alerts={alerts} 
                    simActive={simActive} 
                    valveClosed={devices.some(d => d.valveLocked)} 
                    lang={lang} 
                    theme={theme} 
                    onToggleSimulation={handleSimulationToggle}
                    onToggleValve={handleValveToggle}
                    onResolveAlert={handleResolveAlert}
                  />
                )}

                {activeTab === "devices" && (
                  <DeviceManagement 
                    devices={devices} 
                    lang={lang} 
                    theme={theme} 
                    onRegisterDevice={handleRegisterDevice}
                  />
                )}

                {activeTab === "customers" && (
                  <CustomerManagement 
                    currentRole={simulatedRole} 
                    onChangeRole={setSimulatedRole} 
                    lang={lang} 
                    theme={theme} 
                  />
                )}

                {activeTab === "compliance" && (
                  <ComplianceCenter 
                    logs={auditLogs} 
                    lang={lang} 
                    theme={theme} 
                  />
                )}

                {activeTab === "emergency" && (
                  <EmergencyLayer 
                    lang={lang} 
                    theme={theme} 
                  />
                )}

                {activeTab === "billing" && (
                  <BillingModule 
                    lang={lang} 
                    theme={theme} 
                    invoices={invoices}
                    isOnline={isOnline && connectionStatus === "connected"}
                    onAddOfflineEvent={(type, desc, details, actor) => addOfflineEvent(type, desc, details, actor)}
                    onPaymentSuccess={() => {
                      fetchInitialState();
                    }}
                    role={simulatedRole}
                  />
                )}

                {activeTab === "smartcity" && (
                  <SmartCityCommand 
                    lang={lang} 
                    theme={theme} 
                  />
                )}

                {activeTab === "developer" && (
                  <DeveloperConsole />
                )}
              </div>

            </div>

            {/* 6. IOS-Style Premium Bottom Navigation Tab Bar */}
            <div className="absolute bottom-0 inset-x-0 h-16 border-t border-slate-900 bg-slate-950/95 backdrop-blur-md flex items-center justify-around px-2 z-40 shrink-0">
              <button 
                onClick={() => setActiveTab("executive")} 
                className={`flex flex-col items-center gap-1 cursor-pointer group transition py-1 ${
                  activeTab === "executive" ? "text-emerald-400" : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <Home className="h-4.5 w-4.5" />
                <span className="text-[8px] font-sans font-bold">Home</span>
              </button>

              <button 
                onClick={() => setActiveTab("monitoring")} 
                className={`flex flex-col items-center gap-1 cursor-pointer group transition py-1 ${
                  activeTab === "monitoring" ? "text-emerald-400" : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <Radio className="h-4.5 w-4.5" />
                <span className="text-[8px] font-sans font-bold">Live</span>
              </button>

              <button 
                onClick={() => setActiveTab("ai")} 
                className={`flex flex-col items-center gap-1 cursor-pointer group transition py-1 ${
                  activeTab === "ai" ? "text-emerald-400" : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <Sparkles className="h-4.5 w-4.5 animate-pulse" />
                <span className="text-[8px] font-sans font-bold">Risk AI</span>
              </button>

              <button 
                onClick={() => setActiveTab("incident")} 
                className={`flex flex-col items-center gap-1 cursor-pointer group transition py-1 ${
                  activeTab === "incident" ? "text-rose-400" : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <Flame className="h-4.5 w-4.5" />
                <span className="text-[8px] font-sans font-bold">Safe SOS</span>
              </button>

              <button 
                onClick={() => setShowMoreServices(true)} 
                className="flex flex-col items-center gap-1 cursor-pointer text-slate-500 hover:text-slate-300 py-1"
              >
                <Layers className="h-4.5 w-4.5 text-emerald-500" />
                <span className="text-[8px] font-sans font-bold text-emerald-400">Services</span>
              </button>
            </div>

            {/* iOS Bottom Home Bar Indicator line */}
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-800 rounded-full z-45 pointer-events-none"></div>

            {/* 7. iOS Action-Sheet Services bottom drawer overlay menu */}
            {showMoreServices && (
              <div className="absolute inset-0 bg-black/75 backdrop-blur-xs z-50 flex flex-col justify-end transition-all">
                {/* Click outside backdrop close layer */}
                <div className="absolute inset-0 z-10" onClick={() => setShowMoreServices(false)}></div>
                
                {/* Slide Up Content Panel box */}
                <div className={`p-4 rounded-t-[32px] border-t relative z-20 max-h-[85%] overflow-y-auto flex flex-col ${
                  theme === "dark" ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-200 text-slate-950"
                }`}>
                  
                  {/* Pull handle header indicator */}
                  <div className="w-12 h-1 bg-slate-700/60 rounded-full mx-auto mb-4 cursor-pointer" onClick={() => setShowMoreServices(false)}></div>
                  
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-extrabold block">
                      {lang === "EN" ? "SaaS Advanced Systems" : "SaaS प्राविधिक मोडहरू"}
                    </span>
                    <button 
                      onClick={() => setShowMoreServices(false)} 
                      className="p-1 rounded-full bg-slate-800 text-slate-400 hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Grid Layout of Advanced Operations links */}
                  <div className="grid grid-cols-2 gap-2 pb-6">
                    {menus.map((menu) => {
                      const hasPermission = menu.permissions.includes(simulatedRole);
                      const isSelected = activeTab === menu.id;

                      return (
                        <button
                          key={menu.id}
                          onClick={() => {
                            if (hasPermission) {
                              setActiveTab(menu.id);
                              setShowMoreServices(false);
                            }
                          }}
                          disabled={!hasPermission}
                          className={`flex flex-col p-3 rounded-xl border items-start gap-2 text-left transition ${
                            !hasPermission 
                              ? "opacity-25 cursor-not-allowed pointer-events-none" 
                              : isSelected 
                                ? "bg-emerald-500 border-emerald-400 text-slate-950" 
                                : theme === "dark" 
                                  ? "bg-slate-950/60 border-slate-800 hover:bg-slate-800 text-slate-300" 
                                  : "bg-slate-100 border-slate-250 hover:bg-slate-200 text-slate-800"
                          }`}
                        >
                          <div className={`p-1 rounded-md shrink-0 ${isSelected ? "bg-slate-950 text-emerald-450" : "bg-emerald-500/10 text-emerald-400"}`}>
                            {menu.icon}
                          </div>
                          <span className="text-[9.5px] font-sans font-black leading-tight tracking-tight">
                            {lang === "EN" ? menu.labelEN : menu.labelNE}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-2 text-center">
                    <p className="text-[9px] font-mono text-slate-500 uppercase tracking-wide">
                      Powered by SurakshaSense Nepal Client
                    </p>
                  </div>

                </div>
              </div>
            )}

          </div>

        </div>
      ) : (
        /* RENDER MODE 2: CLASSIC DESKTOP MULTI-COLUMN INTERFACE */
        <>
          <header className={`border-b transition duration-280 shrink-0 ${
            theme === "dark" ? "bg-slate-900/60 border-slate-850/80 backdrop-blur-md" : "bg-white border-slate-200 shadow-sm"
          }`}>
            <div className="max-w-7xl mx-auto px-5 py-3 flex flex-col md:flex-row justify-between items-center gap-4">
              
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-emerald-500 rounded-xl flex items-center justify-center font-display font-black text-slate-950 shadow-md transform hover:rotate-12 transition">
                  SG
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className={`font-display font-black text-lg tracking-tight ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
                      {translations.brand}
                    </span>
                    <span className="px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 font-mono font-bold text-[9px] rounded uppercase">
                      NEPAL
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">{translations.slogan}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {/* Persistent connection status indicator and retry button */}
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-[11px] font-mono font-bold border transition relative ${
                  connectionStatus === "connected"
                    ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                    : connectionStatus === "connecting"
                      ? "bg-amber-500/10 border-amber-500/20 text-amber-400"
                      : "bg-rose-500/15 border border-rose-500/25 text-rose-450 animate-pulse"
                }`} id="desktop-connection-status">
                  {connectionStatus === "connected" ? (
                    <Wifi className="h-3.5 w-3.5 text-emerald-400" />
                  ) : connectionStatus === "connecting" ? (
                    <RefreshCw className="h-3.5 w-3.5 text-amber-400 animate-spin" />
                  ) : (
                    <WifiOff className="h-3.5 w-3.5 text-rose-450 animate-bounce" />
                  )}
                  <span className="uppercase tracking-wider">
                    {connectionStatus === "connected"
                      ? (lang === "EN" ? "Online" : "अनलाइन")
                      : connectionStatus === "connecting"
                        ? (lang === "EN" ? "Reconnecting..." : "पुनः जडान हुँदै...")
                        : (lang === "EN" ? "Offline" : "अफलाइन")}
                  </span>

                  {offlineQueue.length > 0 && (
                    <>
                      <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
                      </span>
                      <span className="px-1 py-0.2 bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[8.5px] font-extrabold rounded font-mono uppercase tracking-tight animate-pulse shrink-0">
                        {offlineQueue.length} {lang === "EN" ? "Queued" : "बाँकी"}
                      </span>
                    </>
                  )}

                  {connectionStatus !== "connected" && (
                    <button
                      onClick={handleManualReconnect}
                      disabled={connectionStatus === "connecting"}
                      className={`ml-1 flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-black tracking-tighter uppercase transition ${
                        connectionStatus === "connecting"
                          ? "bg-amber-500/20 text-amber-300 cursor-not-allowed opacity-60"
                          : "bg-rose-500 text-slate-950 hover:bg-rose-400"
                      }`}
                      title="Perform direct manual API check & socket reset"
                      id="desktop-reconnect-btn"
                    >
                      <RefreshCw className={`h-2.5 w-2.5 ${connectionStatus === "connecting" ? "animate-spin" : ""}`} />
                      <span>{connectionStatus === "connecting" ? (lang === "EN" ? "RETRY" : "प्रयास") : (lang === "EN" ? "RECONNECT" : "पुनः जडान")}</span>
                    </button>
                  )}
                </div>

                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-[11px] font-mono font-bold ${
                  simActive 
                    ? "bg-rose-500/15 border border-rose-500/20 text-rose-400 animate-pulse" 
                    : "bg-emerald-500/10 border border-emerald-500/10 text-emerald-400"
                }`}>
                  <div className={`h-2 w-2 rounded-full ${simActive ? "bg-rose-500 animate-ping" : "bg-emerald-400"}`} />
                  <span>{simActive ? "CRITICAL HAZARD TRIGGER SIMULATED" : "AMBIENT ENVIRONMENT NOMINAL"}</span>
                </div>

                <button
                  onClick={() => onChangeLanguage && onChangeLanguage(lang === "EN" ? "NE" : "EN")}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-mono font-extrabold cursor-pointer transition ${
                    theme === "dark" ? "bg-slate-950/20 border-slate-800 text-slate-300 hover:bg-slate-800" : "bg-slate-100 border-slate-200 text-slate-750 hover:bg-slate-150"
                  }`}
                >
                  {translations.toggleLang}
                </button>

                <button
                  onClick={handleToggleTheme}
                  className={`p-2 rounded-lg border cursor-pointer transition ${
                    theme === "dark" ? "bg-slate-950/20 border-slate-800 text-amber-400 hover:bg-slate-800" : "bg-slate-100 border-slate-200 text-slate-750 hover:bg-slate-150"
                  }`}
                >
                  {theme === "dark" ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5 text-slate-700" />}
                </button>

                <button
                  onClick={onLogout}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold font-mono text-xs rounded-lg cursor-pointer transition"
                >
                  <LogOut className="h-4 w-4 shrink-0" />
                  <span>{translations.logout}</span>
                </button>
              </div>

            </div>
          </header>

          <main className="max-w-7xl mx-auto px-5 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 pb-20 flex-1">
            
            {/* Sidebar Columns block */}
            <aside className="lg:col-span-3 space-y-4">
              <div className={`p-4 rounded-xl border transition ${
                theme === "dark" ? "bg-slate-900/40 border-slate-850" : "bg-white border-slate-200 shadow-sm"
              }`}>
                <span className="text-[9px] font-mono text-slate-500 block uppercase tracking-wider mb-2.5">
                  {translations.activePrivilege}
                </span>
                <div className="flex items-center gap-2 mb-4 p-2 bg-slate-950/40 border border-slate-500/5 rounded-lg text-xs font-mono font-black text-emerald-400">
                  <Shield className="h-4 w-4 animate-pulse shrink-0" />
                  <span>{simulatedRole}</span>
                </div>

                <nav className="space-y-1" id="main-navigation-panel">
                  {menus.map((menu) => {
                    const isSelected = activeTab === menu.id;
                    const hasPermission = menu.permissions.includes(simulatedRole);

                    return (
                      <button
                        key={menu.id}
                        onClick={() => hasPermission && setActiveTab(menu.id)}
                        disabled={!hasPermission}
                        className={`w-full flex items-center justify-between p-2.5 rounded-lg text-left cursor-pointer transition text-xs font-bold leading-normal font-sans ${
                          !hasPermission 
                            ? "opacity-30 cursor-not-allowed pointer-events-none" 
                            : isSelected 
                              ? "bg-emerald-500 text-slate-950" 
                              : theme === "dark"
                                ? "hover:bg-slate-900 text-slate-300"
                                : "hover:bg-slate-100 text-slate-700"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="p-0.5 shrink-0">{menu.icon}</span>
                          <span>{lang === "EN" ? menu.labelEN : menu.labelNE}</span>
                        </div>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* Subcomponents view box */}
            <section className="lg:col-span-9 space-y-6">
              <div className="transition duration-300">
                {activeTab === "executive" && (
                  <ExecutiveDashboard 
                    devices={devices} 
                    alerts={alerts} 
                    simActive={simActive} 
                    lang={lang} 
                    theme={theme} 
                    role={simulatedRole}
                    onToggleValve={handleValveToggle}
                  />
                )}

                {activeTab === "monitoring" && (
                  <LiveMonitoring 
                    devices={devices} 
                    simActive={simActive} 
                    lang={lang} 
                    theme={theme} 
                  />
                )}

                {activeTab === "ai" && (
                  <AiIntelligence 
                    simActive={simActive} 
                    lang={lang} 
                    theme={theme} 
                    onTriggerAiDiagnosis={handleAiDiagnosis}
                    aiDiagnosisOutput={aiAnalysis?.diagnosticReport}
                    isAiDiagnosing={aiLoading}
                  />
                )}

                {activeTab === "incident" && (
                  <IncidentCommand 
                    alerts={alerts} 
                    simActive={simActive} 
                    valveClosed={devices.some(d => d.valveLocked)} 
                    lang={lang} 
                    theme={theme} 
                    onToggleSimulation={handleSimulationToggle}
                    onToggleValve={handleValveToggle}
                    onResolveAlert={handleResolveAlert}
                  />
                )}

                {activeTab === "devices" && (
                  <DeviceManagement 
                    devices={devices} 
                    lang={lang} 
                    theme={theme} 
                    onRegisterDevice={handleRegisterDevice}
                  />
                )}

                {activeTab === "customers" && (
                  <CustomerManagement 
                    currentRole={simulatedRole} 
                    onChangeRole={setSimulatedRole} 
                    lang={lang} 
                    theme={theme} 
                  />
                )}

                {activeTab === "compliance" && (
                  <ComplianceCenter 
                    logs={auditLogs} 
                    lang={lang} 
                    theme={theme} 
                  />
                )}

                {activeTab === "emergency" && (
                  <EmergencyLayer 
                    lang={lang} 
                    theme={theme} 
                  />
                )}

                {activeTab === "billing" && (
                  <BillingModule 
                    lang={lang} 
                    theme={theme} 
                    invoices={invoices}
                    isOnline={isOnline && connectionStatus === "connected"}
                    onAddOfflineEvent={(type, desc, details, actor) => addOfflineEvent(type, desc, details, actor)}
                    onPaymentSuccess={() => {
                      fetchInitialState();
                    }}
                    role={simulatedRole}
                  />
                )}

                {activeTab === "smartcity" && (
                  <SmartCityCommand 
                    lang={lang} 
                    theme={theme} 
                  />
                )}

                {activeTab === "developer" && (
                  <DeveloperConsole />
                )}
              </div>
            </section>

          </main>
        </>
      )}

    </div>
  );
}
