import React, { useState, useEffect } from "react";
import { CreditCard, ShieldCheck, CheckCircle2, TrendingUp, Sparkles, DollarSign, Calendar, Landmark, Users, CheckSquare, RefreshCw } from "lucide-react";

interface BillingProps {
  lang: "EN" | "NE";
  theme: "dark" | "light";
  invoices?: any[];
  isOnline: boolean;
  onAddOfflineEvent: (type: string, description: string, details: string, actor: string) => void;
  onPaymentSuccess?: () => void;
  role?: string;
}

export default function BillingModule({ 
  lang, 
  theme, 
  invoices: serverInvoices, 
  isOnline, 
  onAddOfflineEvent, 
  onPaymentSuccess,
  role = "USER"
}: BillingProps) {
  const isDark = theme === "dark";
  const [isAnnual, setIsAnnual] = useState(false);
  
  // Super Admin view state & data
  const [adminTenants, setAdminTenants] = useState([
    { id: "ten-102", name: "Thamel Boutique Restaurant Hub", plan: "Business Pro Sentinel", status: "VERIFIED", paidVia: "eSewa Direct Wallet", date: "2026-06-08", amount: "NPR 15,000" },
    { id: "ten-204", name: "Hotel Pokhara Grand Oasis", plan: "Enterprise Safety Grid", status: "VERIFIED", paidVia: "Khalti Wallet Portal", date: "2026-06-07", amount: "NPR 45,000" },
    { id: "ten-303", name: "Hyatt Regency Kathmandu Kitchens", plan: "Enterprise Safety Grid", status: "AUDIT PENDING", paidVia: "IPS Connect Bank Gateway", date: "2026-06-06", amount: "NPR 45,000" },
    { id: "ten-401", name: "Nepal Bottling Plant (Chitwan Branch)", plan: "Starter Sentry Plan", status: "VERIFIED", paidVia: "Global IME Bank API", date: "2026-06-05", amount: "NPR 1,500" },
  ]);

  const handleVerifyTenantPayment = (tenantId: string) => {
    setAdminTenants(prev => prev.map(t => {
      if (t.id === tenantId) {
        return { ...t, status: "VERIFIED" };
      }
      return t;
    }));
    
    setPaymentToast({
      type: "success",
      msg: lang === "EN" 
        ? "Tenant payment successfully reconciled & licensed and registered in the Nepal Gas Security Ledger."
        : "ग्राहकको भुक्तानी सफलतापूर्वक जाँच र राष्ट्रिय ग्यास सुरक्षा रेजिस्ट्रीमा दर्ता गरियो।"
    });
  };
  
  // Local billing state
  const [payerName, setPayerName] = useState("Christina Rimal");
  const [selectedPlan, setSelectedPlan] = useState("Business Pro Sentinel");
  const [selectedWallet, setSelectedWallet] = useState("eSewa Gateway");
  const [customRefCode, setCustomRefCode] = useState(() => `TXN-${Math.floor(100000 + Math.random() * 900000)}-NP`);
  const [isProcessingPay, setIsProcessingPay] = useState(false);
  const [paymentToast, setPaymentToast] = useState<{ type: "success" | "error" | "info"; msg: string } | null>(null);

  // Fallback / merged list of invoices
  const [invoiceList, setInvoiceList] = useState<any[]>([]);

  // Load backend invoices if they change, otherwise fall back to local persistent records
  useEffect(() => {
    if (serverInvoices && serverInvoices.length > 0) {
      setInvoiceList(serverInvoices);
    } else {
      try {
        const saved = localStorage.getItem("suraksasense_local_invoices");
        if (saved) {
          setInvoiceList(JSON.parse(saved));
        } else {
          setInvoiceList([
            { id: "inv-2931", date: "2026-06-01", amount: "NPR 15,000", status: "PAID", plan: "Business Pro Sentinel", payer: "Christina Rimal", channel: "eSewa Gateway" },
            { id: "inv-2840", date: "2026-05-01", amount: "NPR 15,005", status: "PAID", plan: "Business Pro Sentinel", payer: "Christina Rimal", channel: "Khalti Wallet" }
          ]);
        }
      } catch (e) {
        // Fallback
      }
    }
  }, [serverInvoices]);

  // Persist local invoices when updated
  const saveLocalInvoices = (newList: any[]) => {
    setInvoiceList(newList);
    try {
      localStorage.setItem("suraksasense_local_invoices", JSON.stringify(newList));
    } catch(e){}
  };

  // Pre-calculate prices
  const getAmountForSelectedConfig = () => {
    if (selectedPlan === "Starter Sentry Plan") {
      return isAnnual ? "NPR 14,400" : "NPR 1,500";
    } else if (selectedPlan === "Business Pro Sentinel") {
      return isAnnual ? "NPR 144,000" : "NPR 15,000";
    } else {
      return isAnnual ? "NPR 432,050" : "NPR 45,000";
    }
  };

  // Submit payment handler
  const handleProcessPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!payerName.trim() || !customRefCode.trim()) {
      setPaymentToast({
        type: "error",
        msg: lang === "EN" ? "Please fill up all the billing fields." : "कृपया सबै भुक्तानी विवरणहरू भर्नुहोस्।"
      });
      return;
    }

    setIsProcessingPay(true);
    const amountToPay = getAmountForSelectedConfig();

    setTimeout(() => {
      if (!isOnline) {
        // App is offline - Buffering in Local Queue
        const newLocalInvoice = {
          id: `inv-${Math.floor(1000 + Math.random() * 9000)}`,
          date: new Date().toISOString().split('T')[0],
          amount: amountToPay,
          status: "PAID (LOCAL BUFFERED)",
          plan: selectedPlan,
          payer: payerName,
          channel: selectedWallet,
          isOfflinePending: true
        };

        const updatedList = [newLocalInvoice, ...invoiceList];
        saveLocalInvoices(updatedList);

        // Notify global offline sync queue
        onAddOfflineEvent(
          "payment",
          `NPR Safety License Payment processed offline via ${selectedWallet}. Amount: ${amountToPay}`,
          `Plan: ${selectedPlan} • Temp Ref: ${customRefCode} • Buffered until power or internet connectivity resumes.`,
          payerName
        );

        setPaymentToast({
          type: "info",
          msg: lang === "EN"
            ? "Offline Mode: Payment captured locally! Records will sync automatically upon reconnection."
            : "अफलाइन मोड: भुक्तानी स्थानीय रूपमा सुरक्षित गरियो! पुनर्स्थापना पछि सिंक्रोनाइज हुनेछ।"
        });
        
        setIsProcessingPay(false);
        setCustomRefCode(`TXN-${Math.floor(100000 + Math.random() * 900000)}-NP`);
        return;
      }

      // App is online - Dispatch live REST API call
      fetch("/api/billing/pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: amountToPay,
          plan: selectedPlan,
          payer: payerName,
          channel: selectedWallet,
          transactionRef: customRefCode
        })
      })
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setPaymentToast({
              type: "success",
              msg: lang === "EN" 
                ? `License payment of ${amountToPay} verified successfully!` 
                : `भुक्तानी दर्ता गरियो! रसिद र सुरक्षा लेखापरीक्षण रेकर्ड तयार छ।`
            });
            if (onPaymentSuccess) {
              onPaymentSuccess();
            }
          } else {
            throw new Error("Payment api failure");
          }
        })
        .catch(err => {
          console.error(err);
          // Fallback logic
          const newInvoice = {
            id: `inv-${Math.floor(1000 + Math.random() * 9000)}`,
            date: new Date().toISOString().split('T')[0],
            amount: amountToPay,
            status: "PAID",
            plan: selectedPlan,
            payer: payerName,
            channel: selectedWallet
          };
          saveLocalInvoices([newInvoice, ...invoiceList]);
          setPaymentToast({
            type: "success",
            msg: lang === "EN" ? "Payment logged to internal storage." : "भुक्तानी आन्तरिक रूपमा सुरक्षित गरियो।"
          });
        })
        .finally(() => {
          setIsProcessingPay(false);
          setCustomRefCode(`TXN-${Math.floor(100000 + Math.random() * 900000)}-NP`);
        });
    }, 800);
  };

  const content = {
    EN: {
      title: "SaaS Subscription Contracts & Gateways",
      subtitle: "Enterprise license agreements, pricing calculators, and chronological billing invoices",
      billingCycle: "Select Active Safety Billing Paradigm:",
      monthly: "Monthly billing",
      annual: "Annually contract (Save 20%)",
      revenueHeading: "SaaS Contract Parameters Summary",
      invoiceHeading: "Chronological Safety Transaction Records",
      starterTitle: "Starter Sentry Plan",
      businessTitle: "Business Pro Sentinel",
      enterpriseTitle: "Enterprise Safety Grid",
      activeLicense: "Current Active License State: Business Pro • 5 Monitored Site Limit",
      formHeading: "Submit Live Subscription Payment Portal",
      payerLabel: "Authorized Payer Name / Designation",
      planLabel: "Choose License Safety Plan",
      gatewayLabel: "Select Wallet / Payment Operator",
      formBtn: "Authenticate & Verify Payment Receive",
      formBtnProcessing: "Securing Transaction...",
      refLabel: "Verified Reference Code - TXN ID"
    },
    NE: {
      title: "साँस (SaaS) सब्सक्रिप्सन सम्झौता र भुक्तानी मार्ग",
      subtitle: "सुरक्षा लाइसेन्स सम्झौता, मूल्य निर्धारण क्यालकुलेटर, र कालक्रमिक भुक्तानी इनभ्वाइसहरू",
      billingCycle: "सक्रिय सुरक्षित भुक्तानी चक्र रोज्नुहोस्:",
      monthly: "महिना भुक्तानी ढाँचा",
      annual: "वार्षिक भुक्तानी (२०% बचत)",
      revenueHeading: "SaaS व्यापार सम्झौता मापदण्डहरू",
      invoiceHeading: "कारोबार र इनभ्वाइस विवरणहरू",
      starterTitle: "स्टार्टर सेन्ट्री प्लान",
      businessTitle: "बिजिनेस प्रो सेन्टिनेल",
      enterpriseTitle: "इन्टरप्राइज सेफ्टी ग्रिड",
      activeLicense: "सक्रिय लाइसेन्स स्थिति: बिजिनेस प्रो • ५ साइट अनुमति",
      formHeading: "भुक्तानी समाधान र रसिद ढोका",
      payerLabel: "अधिकृत भुक्तानीकर्ताको नाम / पद",
      planLabel: "सुरक्षा योजना छनौट गर्नुहोस्",
      gatewayLabel: "भुक्तानी च्यानल वा वालेट रोज्नुहोस्",
      formBtn: "भुक्तानी प्रमाणित गरी लेखा रेकर्ड राख्नुहोस्",
      formBtnProcessing: "कारोबार सुरक्षित गरिदैछ...",
      refLabel: "प्रमाणित कारोबार कोड - TXN ID"
    }
  }[lang];

  return (
    <div className="space-y-6" id="billing-module-container">
      
      {/* Title */}
      <div>
        <h2 className={`font-display font-black text-xl tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
          {content.title}
        </h2>
        <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`}>
          {content.subtitle}
        </p>
      </div>

      {/* ADMIN / LEDGER VERIFICATION DASHBOARD (ONLY FOR SUPER_ADMIN & ORG_ADMIN) */}
      {(role === "SUPER_ADMIN" || role === "ORG_ADMIN") && (
        <div className="space-y-4 p-5 rounded-2xl border border-slate-800 bg-slate-900/40 relative overflow-hidden" id="admin-billing-dashboard">
          <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none"></div>
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <h3 className="font-display font-extrabold text-sm text-emerald-400 flex items-center gap-2">
                <Landmark className="h-4.5 w-4.5" />
                <span>{lang === "EN" ? "Nepal Gas Safety Central SaaS Ledger Console" : "नेपाल ग्यास सुरक्षा केन्द्र SaaS लेजर कन्सोल"}</span>
              </h3>
              <p className="text-[10px] text-slate-400 font-mono">
                {lang === "EN" ? "Global Subscriber status monitoring, manual verification, and billing authorizations" : "ग्राहक स्थिति अनुगमन, म्यानुअल भुक्तानी प्रमाणिकरण र लाइसेन्स नियन्त्रण"}
              </p>
            </div>
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] uppercase font-mono font-bold animate-pulse">
              {lang === "EN" ? "Admin Mode Active" : "प्रशासक दृश्य सक्रिय"}
            </span>
          </div>

          {/* Metrics Cards with hover animations requested by user */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-2">
            <div className="p-3.5 bg-slate-950/70 border border-slate-800 rounded-xl space-y-1 hover:-translate-y-0.5 hover:border-emerald-500/30 hover:shadow-[0_4px_12px_rgba(16,185,129,0.05)] transition duration-300">
              <span className="text-[9px] uppercase font-mono text-slate-500">{lang === "EN" ? "Combined Monthly Volume" : "मासिक संचित भुक्तानी"}</span>
              <div className="flex items-baseline gap-1">
                <span className="text-lg font-black text-white">NPR 106,500</span>
                <span className="text-[10px] text-emerald-400 font-bold font-mono">▲ 14.2%</span>
              </div>
            </div>
            
            <div className="p-3.5 bg-slate-950/70 border border-slate-800 rounded-xl space-y-1 hover:-translate-y-0.5 hover:border-emerald-500/30 hover:shadow-[0_4px_12px_rgba(16,185,129,0.05)] transition duration-300">
              <span className="text-[9px] uppercase font-mono text-slate-500">{lang === "EN" ? "Verified License Stations" : "सक्रिय प्रमाणित स्टेशनहरू"}</span>
              <div className="flex items-baseline gap-1">
                <span className="text-lg font-black text-white">24 Active Monitored</span>
                <span className="text-[10px] text-slate-400 font-mono">5 Districts</span>
              </div>
            </div>

            <div className="p-3.5 bg-slate-950/70 border border-slate-800 rounded-xl space-y-1 hover:-translate-y-0.5 hover:border-emerald-500/30 hover:shadow-[0_4px_12px_rgba(16,185,129,0.05)] transition duration-300">
              <span className="text-[9px] uppercase font-mono text-slate-500">{lang === "EN" ? "Uptime SLA Guarantee" : "SLA ग्यारेन्टी दर"}</span>
              <div className="flex items-baseline gap-1">
                <span className="text-lg font-black text-white">99.98% / 24h</span>
                <span className="text-[10px] text-emerald-400 font-bold font-mono">100% Secure</span>
              </div>
            </div>
          </div>

          {/* Tenant Registry List */}
          <div className="mt-3 overflow-hidden border border-slate-800 rounded-xl font-mono text-[11px] text-slate-300">
            <div className="bg-slate-950 px-4 py-2 text-slate-400 font-bold border-b border-slate-800 uppercase tracking-wider text-[9px] flex justify-between">
              <span>{lang === "EN" ? "Registered enterprise clients" : "दर्ता भएका संस्थागत ग्राहक सूची"}</span>
              <span>{lang === "EN" ? "Manual approvals override" : "म्यानुअल प्रमाणीकरण"}</span>
            </div>

            <div className="divide-y divide-slate-800/60 max-h-[300px] overflow-y-auto">
              {adminTenants.map(t => (
                <div key={t.id} className="px-4 py-3 bg-slate-950/20 hover:bg-slate-950/50 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 transition">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-white font-bold">{t.name}</span>
                      <span className="px-1.5 py-0.5 bg-slate-900 border border-slate-800 text-slate-400 rounded text-[9px] font-semibold">{t.plan}</span>
                    </div>
                    <div className="text-[10px] text-slate-500 space-y-0.5 text-left">
                      <div>{lang === "EN" ? "Payment Platform:" : "भुक्तानी च्यानल:"} <span className="text-slate-400">{t.paidVia}</span> • {lang === "EN" ? "Date:" : "मिति:"} <span className="text-slate-400">{t.date}</span></div>
                      <div>{lang === "EN" ? "Reference Id:" : "कारोबार कोड:"} <span className="text-[10px] text-emerald-400 font-bold">[{t.id}]</span></div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 self-start sm:self-center">
                    <div className="text-left sm:text-right">
                      <span className="text-emerald-400 font-black block">{t.amount}</span>
                      <span className={`text-[9px] font-bold uppercase tracking-tight block ${
                        t.status === "VERIFIED" ? "text-emerald-500" : "text-amber-500 animate-pulse"
                      }`}>
                        {t.status}
                      </span>
                    </div>

                    {t.status === "AUDIT PENDING" ? (
                      <button
                        type="button"
                        onClick={() => handleVerifyTenantPayment(t.id)}
                        className="px-2.5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[10px] font-mono font-extrabold rounded-lg hover:scale-105 active:scale-95 transition cursor-pointer"
                      >
                        {lang === "EN" ? "Approve Receipt" : "स्वीकार गर्नुहोस्"}
                      </button>
                    ) : (
                      <span className="px-2.5 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-extrabold rounded-lg uppercase tracking-wider">
                        ✓ {lang === "EN" ? "Verified" : "प्रमाणित"}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {paymentToast && (
        <div className={`p-3.5 rounded-lg text-xs font-mono font-bold border flex items-center justify-between ${
          paymentToast.type === "success" 
            ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" 
            : paymentToast.type === "error" 
              ? "bg-rose-500/10 border-rose-500/20 text-rose-400" 
              : "bg-amber-500/10 border-amber-500/25 text-amber-400 animate-pulse"
        }`}>
          <span>{paymentToast.msg}</span>
          <button 
            onClick={() => setPaymentToast(null)}
            className="text-[10px] font-black uppercase hover:underline opacity-80 pl-2 cursor-pointer"
          >
            ✕ Close
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Invoice (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className={`p-5 rounded-xl border ${isDark ? "bg-slate-900/40 border-slate-850" : "bg-white border-slate-200"} space-y-4`}>
            
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
              <span className={`text-[10px] font-mono uppercase tracking-widest ${isDark ? "text-slate-500" : "text-slate-450"}`}>
                {content.billingCycle}
              </span>

              {/* Annual monthly switch toggle */}
              <div className="inline-flex bg-slate-950/60 p-1 rounded-lg border border-slate-500/10">
                <button
                  type="button"
                  onClick={() => setIsAnnual(false)}
                  className={`px-3 py-1 rounded text-[10px] font-mono cursor-pointer font-bold transition ${
                    !isAnnual ? "bg-emerald-500 text-slate-950" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {content.monthly}
                </button>
                <button
                  type="button"
                  onClick={() => setIsAnnual(true)}
                  className={`px-3 py-1 rounded text-[10px] font-mono cursor-pointer font-bold transition ${
                    isAnnual ? "bg-emerald-500 text-slate-950" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {content.annual}
                </button>
              </div>
            </div>

            {/* active plan details banner */}
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg flex items-center gap-3 text-xs text-emerald-400">
              <ShieldCheck className="h-5 w-5 animate-pulse shrink-0" />
              <div className="space-y-0.5">
                <span className="font-bold block">{content.activeLicense}</span>
                <span className="text-[10px] text-emerald-400/80 font-mono">
                  {isOnline 
                    ? (lang === "EN" ? "● Connected to Central Nepal Gateway Platform" : "● केन्द्रीय नेपाल नेटवर्कसँग जडान छ")
                    : (lang === "EN" ? "⚠️ Communication Offline - Power Instability Buffer Active" : "⚠️ सञ्चार विच्छेद - लोड-सेडिङ ब्याकअप सक्रिय")}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-center pt-2">
              <div className="p-3 bg-slate-950/40 border border-slate-500/5 rounded">
                <span className="text-slate-500 block text-[9px] uppercase font-mono">{content.starterTitle}</span>
                <span className="text-sm font-bold text-slate-200 block mt-1">
                  NPR {isAnnual ? "14,400" : "1,500"}
                </span>
                <span className="text-[9px] text-slate-500 font-mono">/{isAnnual ? "year" : "month"}</span>
              </div>

              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded">
                <span className="text-emerald-400 block text-[9px] uppercase font-mono">{content.businessTitle}</span>
                <span className="text-sm font-bold text-white block mt-1">
                  NPR {isAnnual ? "144,050" : "15,000"}
                </span>
                <span className="text-[9px] text-emerald-400/80 font-mono">/{isAnnual ? "year" : "month"}</span>
              </div>

              <div className="p-3 bg-slate-950/40 border border-slate-500/5 rounded">
                <span className="text-slate-500 block text-[9px] uppercase font-mono">{content.enterpriseTitle}</span>
                <span className="text-sm font-bold text-slate-200 block mt-1">
                  NPR {isAnnual ? "432,000" : "45,000"}
                </span>
                <span className="text-[9px] text-slate-500 font-mono">/{isAnnual ? "year" : "month"}</span>
              </div>
            </div>
          </div>

          {/* Interactive Secure Payment submission form */}
          <div className={`p-5 rounded-xl border ${isDark ? "bg-slate-900/40 border-slate-850" : "bg-white border-slate-200"}`}>
            <h3 className={`font-display font-extrabold text-sm mb-4 flex items-center gap-2 ${isDark ? "text-slate-200" : "text-slate-800"}`}>
              <CreditCard className="h-4.5 w-4.5 text-emerald-400" />
              <span>{content.formHeading}</span>
            </h3>

            <form onSubmit={handleProcessPayment} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-mono text-slate-500 mb-1.5">{content.payerLabel}</label>
                  <input
                    type="text"
                    value={payerName}
                    onChange={(e) => setPayerName(e.target.value)}
                    className="w-full text-xs font-mono bg-slate-950/50 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-500 transition"
                    placeholder="e.g. Ramesh Shrestha"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-mono text-slate-500 mb-1.5">{content.planLabel}</label>
                  <select
                    value={selectedPlan}
                    onChange={(e) => setSelectedPlan(e.target.value)}
                    className="w-full text-xs font-mono bg-slate-950/50 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-500 transition"
                  >
                    <option value="Starter Sentry Plan">{lang === "EN" ? "Starter Plan (NPR 1,500)" : "स्टार्टर प्लान (NPR 1,500)"}</option>
                    <option value="Business Pro Sentinel">{lang === "EN" ? "Business Pro Sentinel (NPR 15,000)" : "बिजिनेस प्रो सेन्टिनेल (NPR 15,000)"}</option>
                    <option value="Enterprise Safety Grid">{lang === "EN" ? "Enterprise Safety Grid (NPR 45,000)" : "इन्टरप्राइज सेफ्टी ग्रिड (NPR 45,000)"}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-mono text-slate-500 mb-1.5">{content.gatewayLabel}</label>
                  <select
                    value={selectedWallet}
                    onChange={(e) => setSelectedWallet(e.target.value)}
                    className="w-full text-xs font-mono bg-slate-950/50 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-500 transition"
                  >
                    <option value="eSewa Wallet Gateway">eSewa Mobile Wallet (नेपालको अग्रणी वालेट)</option>
                    <option value="Khalti Wallet Portal">Khalti Wallet (खल्ती वालेट)</option>
                    <option value="IPS Connect Bank Gateway">ConnectIPS Instant Clearing (कनेक्ट IPS)</option>
                    <option value="Global IME Bank API">Global IME Bank Direct Account</option>
                    <option value="Nepal Investment Bank Portal">Nepal Investment Mega Bank Voucher</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-mono text-slate-500 mb-1.5">{content.refLabel}</label>
                  <input
                    type="text"
                    value={customRefCode}
                    onChange={(e) => setCustomRefCode(e.target.value)}
                    className="w-full text-xs font-mono bg-slate-950/50 border border-slate-800 rounded-lg px-3 py-2 text-slate-400 focus:outline-none focus:border-emerald-500 transition"
                    placeholder="Auto Generated Ref ID"
                  />
                </div>
              </div>

              <div className="flex justify-between items-center bg-slate-950/60 p-3 rounded-lg border border-slate-500/10 mt-2">
                <span className="text-xs text-slate-400 font-mono tracking-tight">{lang === "EN" ? "Calculated Transaction Value:" : "कुल भुक्तानी मूल्य:"}</span>
                <span className="text-sm font-black text-emerald-400 font-mono">{getAmountForSelectedConfig()}</span>
              </div>

              <button
                type="submit"
                disabled={isProcessingPay}
                className={`w-full py-2.5 rounded-lg text-xs font-mono font-black uppercase tracking-wider transition ${
                  isProcessingPay
                    ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                    : "bg-emerald-500 text-slate-950 hover:bg-emerald-400 active:scale-98 cursor-pointer"
                }`}
              >
                {isProcessingPay ? content.formBtnProcessing : content.formBtn}
              </button>
            </form>
          </div>
        </div>

        {/* Chronological transaction history invoice list & summary (5 Cols) */}
        <div className="lg:col-span-12 xl:col-span-5 space-y-4">
          <div className={`p-5 rounded-xl border ${isDark ? "bg-slate-900/40 border-slate-850" : "bg-white border-slate-200"}`}>
            <h3 className={`font-display font-extrabold text-sm mb-4 ${isDark ? "text-slate-200" : "text-slate-800"}`}>
              {content.invoiceHeading}
            </h3>

            <div className="space-y-3 font-mono text-xs max-h-[380px] overflow-y-auto pr-1">
              {invoiceList.map(inv => (
                <div key={inv.id} className="p-3.5 bg-slate-950/70 border border-slate-500/10 rounded-lg flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-white block font-bold">{inv.plan}</span>
                      {inv.channel && (
                        <span className="px-1.5 py-0.5 bg-slate-900 border border-slate-800 text-slate-400 rounded text-[9px] font-semibold">{inv.channel}</span>
                      )}
                      {inv.isOfflinePending && (
                        <span className="px-1.5 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/25 rounded text-[8px] font-bold animate-pulse tracking-tight uppercase">PENDING SYNC</span>
                      )}
                    </div>
                    <div className="text-[10px] text-slate-500 space-y-0.5">
                      <div>Invoiced: <span className="text-slate-400">{inv.date}</span> • Ref: <span className="text-slate-400">{inv.id}</span></div>
                      {inv.payer && <div>{lang === "EN" ? "Payer:" : "भुक्तानीकर्ता:"} <span className="text-emerald-400 font-semibold">{inv.payer}</span></div>}
                    </div>
                  </div>
                  <div className="text-left sm:text-right shrink-0">
                    <span className="text-emerald-400 font-black block text-xs tracking-tight">{inv.amount}</span>
                    <span className={`text-[9px] uppercase font-bold block mt-0.5 ${inv.isOfflinePending ? "text-amber-400" : "text-slate-500"}`}>
                      {inv.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={`p-5 rounded-xl border flex flex-col justify-between h-auto ${
            isDark ? "bg-slate-900/40 border-slate-850 text-white" : "bg-white border-slate-200 text-slate-950"
          }`}>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-emerald-400 animate-pulse" />
                <h3 className="font-display font-extrabold text-sm tracking-tight">{content.revenueHeading}</h3>
              </div>

              <div className="p-3.5 bg-slate-950/60 border border-slate-500/10 rounded-lg space-y-3 font-mono">
                <div className="flex justify-between text-xs py-1.5 border-b border-slate-800">
                  <span className="text-slate-500">Contract State:</span>
                  <span className="text-emerald-400 font-bold uppercase">Active Active</span>
                </div>
                <div className="flex justify-between text-xs py-1.5 border-b border-slate-800">
                  <span className="text-slate-500">Scheduled Rate:</span>
                  <span className="text-white">NPR 15,000/mo</span>
                </div>
                <div className="flex justify-between text-xs py-1.5 border-b border-slate-800">
                  <span className="text-slate-500">Registered Sites:</span>
                  <span className="text-white">5 Controller Nodes</span>
                </div>
                <div className="flex justify-between text-xs py-1.5">
                  <span className="text-slate-500">Service Level SLA:</span>
                  <span className="text-emerald-400 font-bold">24-Hr Elite Support</span>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-500/10 text-[9px] font-mono text-slate-500 flex justify-between items-center">
              <span>Secure Nepal gas security ledger</span>
              <span>v2.1.0</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
