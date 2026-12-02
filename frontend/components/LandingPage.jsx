"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  Globe,
  Menu,
  MessageSquareText,
  Play,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import BrandMark from "@/components/BrandMark";
import ThemeToggle from "@/components/ThemeToggle";

const EXAMPLE_DRAFTS = [
  {
    id: "website",
    label: "Website design",
    prompt:
      "Designed a modern website for Acme Corp, 20 hours at $80/hour, plus $200 for hosting.",
    client: "Acme Corp",
    email: "hello@acme.com",
    number: "#INV-2026-104",
    date: "Oct 25, 2026",
    dueDate: "Nov 08, 2026",
    terms: "Net 14 days",
    currency: "USD",
    taxRate: 0,
    items: [
      { description: "Website Design", qty: 20, rate: 80 },
      { description: "Hosting", qty: 1, rate: 200 },
    ],
  },
  {
    id: "consulting",
    label: "Consulting hours",
    prompt:
      "Product strategy consulting for Northstar Ltd, 8 hours at $175/hour with 8% tax.",
    client: "Northstar Ltd",
    email: "finance@northstar.co",
    number: "#INV-2026-105",
    date: "Oct 26, 2026",
    dueDate: "Nov 09, 2026",
    terms: "Net 14 days",
    currency: "USD",
    taxRate: 8,
    items: [{ description: "Strategy Consulting", qty: 8, rate: 175 }],
  },
  {
    id: "retainer",
    label: "Monthly retainer",
    prompt:
      "Monthly design retainer for Bright Studio: UI systems $1,200 plus €350 priority support in EUR.",
    client: "Bright Studio",
    email: "accounts@brightstudio.eu",
    number: "#INV-2026-106",
    date: "Oct 28, 2026",
    dueDate: "Nov 11, 2026",
    terms: "Net 14 days",
    currency: "EUR",
    taxRate: 0,
    items: [
      { description: "UI Systems Retainer", qty: 1, rate: 1200 },
      { description: "Priority Support", qty: 1, rate: 350 },
    ],
  },
];

const VALUE_PILLARS = [
  {
    num: "01",
    icon: Sparkles,
    title: "Natural-language drafting",
    description:
      "Paste an email, client message, or rough shorthand. Line items, quantities, rates, and tax are structured automatically.",
  },
  {
    num: "02",
    icon: Building2,
    title: "Saved business identity",
    description:
      "Store your company name, logo, address, and EIN or VAT ID once. Every new invoice starts with your details in place.",
  },
  {
    num: "03",
    icon: Globe,
    title: "US & European currencies",
    description:
      "Bill cleanly in USD or EUR with accurate tax math, clear payment terms, and print-ready A4 or Letter formatting.",
  },
  {
    num: "04",
    icon: ShieldCheck,
    title: "Human review before sending",
    description:
      "Gemini creates the draft, never an unverified send. Edit any line item, client detail, or note before saving or exporting.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    icon: MessageSquareText,
    title: "Describe the work",
    body: "Write what you delivered, for whom, and at what rate—just like you would in a quick note.",
    example: "“20 hours at $80/hr for Acme Corp, plus $200 hosting”",
  },
  {
    step: "02",
    icon: SlidersHorizontal,
    title: "Review the structured draft",
    body: "Gemini AI extracts the client, line items, subtotal, and tax into a clean invoice layout.",
    example: "Website Design (20 × $80) + Hosting ($200) = $1,800.00",
  },
  {
    step: "03",
    icon: Send,
    title: "Save, export, and track",
    body: "Preview the client-facing document, print or download PDF, and track payment status in your workspace.",
    example: "Status: Draft → Sent → Paid",
  },
];

const PLANS = [
  {
    name: "Starter",
    monthly: 0,
    annual: 0,
    summary: "For freelancers sending a few invoices each month.",
    cta: "Start free",
    features: [
      "5 AI-generated invoices / month",
      "Natural-language draft editor",
      "Clean PDF & print preview",
      "USD & EUR currency support",
    ],
  },
  {
    name: "Professional",
    monthly: 29,
    annual: 24,
    summary: "For active freelancers and studios billing weekly.",
    cta: "Choose Professional",
    featured: true,
    features: [
      "Unlimited AI invoice drafts",
      "Saved business profile & logo",
      "EIN & VAT tax fields",
      "Priority email support",
    ],
  },
  {
    name: "Business",
    monthly: 79,
    annual: 64,
    summary: "For small teams managing shared client billing.",
    cta: "Get started",
    features: [
      "Everything in Professional",
      "Shared team workspace",
      "Custom payment terms & defaults",
      "Dedicated onboarding",
    ],
  },
];

const FAQS = [
  {
    q: "Do I need accounting or invoicing experience?",
    a: "No. Describe the work in plain English—PromptToInvoice structures the client details, line items, tax, and payment terms into a ready-to-review invoice.",
  },
  {
    q: "Can I edit the invoice after Gemini generates it?",
    a: "Yes, always. Generation creates an editable draft. You can adjust descriptions, quantities, rates, tax percentages, currency, and notes before saving or printing.",
  },
  {
    q: "Does it support both US and European businesses?",
    a: "Yes. You can bill in USD or EUR, store your EIN or VAT registration number in your business profile, and export clean A4 or Letter invoices.",
  },
  {
    q: "Do I need a credit card to try PromptToInvoice?",
    a: "No. The Starter plan is free with no card required so you can test the full prompt-to-invoice workflow right away.",
  },
];

function formatMoney(amount, currency = "USD") {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `$${Number(amount || 0).toFixed(2)}`;
  }
}

function formatUnitRate(amount, currency = "USD") {
  const symbol = currency === "EUR" ? "€" : "$";
  return Number.isInteger(amount) ? `${symbol}${amount}` : formatMoney(amount, currency);
}

function parseCustomPrompt(text, fallback) {
  const matchedPreset = EXAMPLE_DRAFTS.find(
    (d) => d.prompt.trim().toLowerCase() === text.trim().toLowerCase()
  );
  if (matchedPreset) return matchedPreset;

  const currency = /\b(eur|euro|€)\b/i.test(text) ? "EUR" : "USD";
  const taxMatch = text.match(/(\d+(?:\.\d+)?)\s*%\s*tax/i);
  const taxRate = taxMatch ? parseFloat(taxMatch[1]) : 0;

  const clientMatch = text.match(/\bfor\s+([A-Z][A-Za-z0-9&.\s]{1,28}?)(?:,|\.|\bat\b|\bwith\b|$)/);
  const client = clientMatch ? clientMatch[1].trim() : fallback.client;

  const items = [];
  const hourlyMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:hours?|hrs?)\s*(?:at|@)\s*[$€]?(\d+(?:\.\d+)?)/i);
  if (hourlyMatch) {
    items.push({
      description: "Consulting / Design Services",
      qty: parseFloat(hourlyMatch[1]),
      rate: parseFloat(hourlyMatch[2]),
    });
  }

  const plusMatch = text.match(/(?:plus|\+|and)\s*[$€]?(\d+(?:\.\d+)?)\s*(?:for\s+)?([a-zA-Z\s]{2,24})?/i);
  if (plusMatch) {
    items.push({
      description: plusMatch[2] ? plusMatch[2].trim().replace(/^\w/, (c) => c.toUpperCase()) : "Additional Fee",
      qty: 1,
      rate: parseFloat(plusMatch[1]),
    });
  }

  if (items.length === 0) {
    const anyAmount = text.match(/[$€](\d+(?:,\d{3})*(?:\.\d+)?)/);
    const rate = anyAmount ? parseFloat(anyAmount[1].replace(/,/g, "")) : 500;
    items.push({
      description: "Project Deliverable",
      qty: 1,
      rate,
    });
  }

  return {
    ...fallback,
    client,
    email: `billing@${client.toLowerCase().replace(/[^a-z0-9]/g, "") || "client"}.com`,
    currency,
    taxRate,
    items,
  };
}

export default function LandingPage() {
  const router = useRouter();
  const { isSignedIn, isLoaded } = useAuth();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const [promptText, setPromptText] = useState(EXAMPLE_DRAFTS[0].prompt);
  const [activeDraft, setActiveDraft] = useState(EXAMPLE_DRAFTS[0]);
  const [isGenerating, setIsGenerating] = useState(false);

  const [billing, setBilling] = useState("monthly");
  const [openFaq, setOpenFaq] = useState(0);

  const dropdownRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setFeaturesOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setFeaturesOpen(false);
        setDemoModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const goPrimary = () => {
    router.push(isSignedIn ? "/app/create-invoice" : "/signup");
  };

  const goWorkspace = () => {
    router.push(isSignedIn ? "/app/dashboard" : "/login?from=%2Fapp%2Fdashboard");
  };

  const handleSelectExample = (example) => {
    setPromptText(example.prompt);
    setIsGenerating(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setActiveDraft(example);
      setIsGenerating(false);
    }, 260);
  };

  const handleGenerate = () => {
    if (!promptText.trim() || isGenerating) return;
    setIsGenerating(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setActiveDraft((prev) => parseCustomPrompt(promptText, prev));
      setIsGenerating(false);
    }, 340);
  };

  const subtotal = activeDraft.items.reduce((sum, item) => sum + item.qty * item.rate, 0);
  const taxAmount = (subtotal * activeDraft.taxRate) / 100;
  const total = subtotal + taxAmount;

  return (
    <div className="min-h-screen bg-[#FAFBFD] dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased selection:bg-blue-100 selection:text-blue-900 dark:selection:bg-blue-900/50 dark:selection:text-blue-100 transition-colors duration-200">
      {/* Top Navigation */}
      <header
        className={`sticky top-0 z-50 transition-all duration-200 ${scrolled
          ? "bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 shadow-[0_4px_20px_-12px_rgba(15,23,42,0.12)]"
          : "bg-[#FAFBFD]/85 dark:bg-slate-950/85 backdrop-blur-sm border-b border-transparent"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-2.5 group" aria-label="PromptToInvoice home">
            <BrandMark size="md" />
            <span className="text-[19px] font-bold tracking-tight text-slate-900 dark:text-white">
              PromptToInvoice
            </span>
          </Link>

          {/* Center Nav */}
          <nav className="hidden md:flex items-center gap-8 text-[14px] font-medium text-slate-600 dark:text-slate-300" aria-label="Primary">
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setFeaturesOpen((v) => !v)}
                className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white transition-colors py-1"
                aria-expanded={featuresOpen}
              >
                <span>Features</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${featuresOpen ? "rotate-180" : ""}`} />
              </button>
              {featuresOpen && (
                <div className="absolute left-0 top-full mt-2 w-60 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg p-2 z-50">
                  <a
                    href="#features"
                    onClick={() => setFeaturesOpen(false)}
                    className="block px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                  >
                    <div className="font-semibold">AI Invoice Drafting</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">Natural language to line items</div>
                  </a>
                  <a
                    href="#workflow"
                    onClick={() => setFeaturesOpen(false)}
                    className="block px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                  >
                    <div className="font-semibold">How It Works</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">3-step review &amp; export flow</div>
                  </a>
                </div>
              )}
            </div>
            <a href="#pricing" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Pricing
            </a>
            <a href="#faq" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              FAQ
            </a>
            <a href="#about" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              About
            </a>
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
            {isLoaded && !isSignedIn && (
              <Link
                href="/login"
                className="text-[14px] font-medium text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                Sign In
              </Link>
            )}
            <button
              type="button"
              onClick={goWorkspace}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14px] font-semibold shadow-sm transition-colors"
            >
              <span>Open Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (placed outside sticky/backdrop-blur header so fixed inset-0 covers full viewport) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[70] md:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed top-0 right-0 bottom-0 w-72 max-w-[85vw] bg-white dark:bg-slate-950 shadow-2xl p-6 flex flex-col justify-between border-l border-slate-200 dark:border-slate-800 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <BrandMark size="sm" />
                  <span className="font-bold text-slate-900 dark:text-white">PromptToInvoice</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex flex-col gap-2 text-[15px] font-medium text-slate-700 dark:text-slate-200">
                <a href="#features" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900">
                  Features
                </a>
                <a href="#workflow" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900">
                  How It Works
                </a>
                <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900">
                  Pricing
                </a>
                <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900">
                  FAQ
                </a>
                <a href="#about" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900">
                  About
                </a>
              </nav>
            </div>
            <div className="flex flex-col gap-3 pt-6 border-t border-slate-200 dark:border-slate-800">
              {isLoaded && !isSignedIn && (
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 text-center rounded-full border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900"
                >
                  Sign In
                </Link>
              )}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  goWorkspace();
                }}
                className="w-full py-2.5 text-center rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold"
              >
                Open Workspace →
              </button>
            </div>
          </div>
        </div>
      )}

      <main>
        {/* HERO SECTION — Matches reference image composition */}
        <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28">
          {/* Subtle atmospheric light-blue wash */}
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(ellipse 65% 55% at 75% 40%, rgba(219, 234, 254, 0.55) 0%, rgba(250, 251, 253, 0) 70%)",
            }}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Column: Copy & CTAs */}
              <div className="lg:col-span-5 space-y-6">
                <h1 className="text-[38px] sm:text-[46px] xl:text-[52px] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B1221] dark:text-white">
                  Turn a simple{" "}
                  <br className="hidden sm:inline" />
                  description into a{" "}
                  <span className="text-[#2563EB] dark:text-blue-400 whitespace-nowrap">
                    professional{" "}
                    <span className="relative inline-block">
                      invoice.
                      <svg
                        viewBox="0 0 185 14"
                        fill="none"
                        className="absolute -bottom-2 left-0 w-full h-3 text-[#2563EB] dark:text-blue-400"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M2 10.5C45 3.5 118 2 183 8.5"
                          stroke="currentColor"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </span>
                </h1>

                <p className="text-[16px] sm:text-[17px] leading-relaxed text-slate-600 dark:text-slate-300 max-w-lg pt-1">
                  Describe your work in natural language and let Gemini AI create a
                  polished, accurate invoice in seconds.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <button
                    type="button"
                    onClick={goPrimary}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[15px] font-semibold shadow-[0_8px_20px_-6px_rgba(37,99,235,0.45)] transition-all"
                  >
                    <span>Create Your First Invoice</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setDemoModalOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200/90 dark:border-slate-700 text-[15px] font-medium shadow-xs transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Watch Demo</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-[13px] font-medium text-slate-600 dark:text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-[#2563EB] dark:text-blue-400" />
                    Powered by Gemini
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-[#2563EB] dark:text-blue-400" />
                    Multi-Currency
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-[#2563EB] dark:text-blue-400" />
                    Secure &amp; Reliable
                  </span>
                </div>
              </div>

              {/* Right Column: Interactive Product Preview Window */}
              <div className="lg:col-span-7 relative">
                {/* Subtle accent burst lines top-right */}
                <svg
                  viewBox="0 0 36 36"
                  fill="none"
                  className="hidden sm:block absolute -top-5 -right-4 w-8 h-8 text-[#2563EB]"
                  aria-hidden="true"
                >
                  <path d="M12 18L20 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M18 22L30 14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M20 27L32 25" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                </svg>

                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12)] overflow-hidden">
                  {/* macOS Window Chrome */}
                  <div className="h-9 px-4 bg-[#F8FAFC] dark:bg-slate-800/80 border-b border-slate-200/80 dark:border-slate-800 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                  </div>

                  {/* Two-Column App Interior */}
                  <div className="grid grid-cols-1 md:grid-cols-12">
                    {/* Left: Prompt Input Pane */}
                    <div className="md:col-span-5 p-5 bg-[#FAFBFD] dark:bg-slate-900/70 border-b md:border-b-0 md:border-r border-slate-200/80 dark:border-slate-800 flex flex-col justify-between gap-4">
                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                          <BrandMark size="sm" />
                          <span className="text-[14px] font-bold text-slate-900 dark:text-white tracking-tight">
                            PromptToInvoice
                          </span>
                        </div>

                        <div>
                          <label
                            htmlFor="hero-prompt-input"
                            className="block text-[13px] font-semibold text-slate-900 dark:text-slate-100 mb-2"
                          >
                            Describe your work...
                          </label>
                          <div className="relative rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-blue-500/15 transition-all p-3">
                            <textarea
                              id="hero-prompt-input"
                              rows={4}
                              maxLength={500}
                              value={promptText}
                              onChange={(e) => setPromptText(e.target.value)}
                              className="w-full resize-none border-0 bg-transparent text-[13px] leading-relaxed text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none"
                              placeholder="Describe client, deliverables, hours, rate, and any tax..."
                            />
                            <div className="text-right text-[11px] text-slate-400 font-medium tabular-nums">
                              {promptText.length}/500
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={handleGenerate}
                          disabled={isGenerating}
                          className="w-full py-2.5 px-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-70 text-white text-[13px] font-semibold inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>{isGenerating ? "Generating..." : "Generate Invoice"}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="pt-1">
                        <div className="text-[12px] font-medium text-slate-600 dark:text-slate-400 mb-2">
                          Example prompts:
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {EXAMPLE_DRAFTS.map((example) => {
                            const active = activeDraft.id === example.id && promptText === example.prompt;
                            return (
                              <button
                                key={example.id}
                                type="button"
                                onClick={() => handleSelectExample(example)}
                                className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${active
                                  ? "bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-800 text-[#2563EB] dark:text-blue-400"
                                  : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 hover:text-slate-900 dark:hover:text-white"
                                  }`}
                              >
                                {example.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Right: Structured Invoice Document */}
                    <div
                      className={`md:col-span-7 p-5 sm:p-6 bg-white dark:bg-slate-900 transition-opacity duration-200 ${isGenerating ? "opacity-50" : "opacity-100"
                        }`}
                      aria-live="polite"
                    >
                      {/* Invoice Header */}
                      <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-800">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 h-8 rounded-lg bg-[#EFF6FF] dark:bg-blue-950/70 flex items-center justify-center text-[#1E3A8A] dark:text-blue-400">
                            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
                              <path d="M12 3L3 20h18L12 3zm0 6.2L16.2 17H7.8L12 9.2z" />
                            </svg>
                          </span>
                          <span className="font-bold text-[15px] text-slate-900 dark:text-white">
                            {activeDraft.client}
                          </span>
                        </div>
                        <div className="text-right">
                          <div className="text-[13px] font-extrabold tracking-wider text-slate-900 dark:text-white">
                            INVOICE
                          </div>
                          <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                            {activeDraft.number}
                          </div>
                        </div>
                      </div>

                      {/* Bill To & Dates */}
                      <div className="grid grid-cols-2 gap-4 py-4 text-[12px]">
                        <div>
                          <div className="font-semibold text-slate-900 dark:text-slate-100 mb-0.5">Bill To:</div>
                          <div className="text-slate-700 dark:text-slate-200 font-medium">{activeDraft.client}</div>
                          <div className="text-slate-500 dark:text-slate-400">{activeDraft.email}</div>
                        </div>
                        <div className="text-right space-y-0.5 tabular-nums">
                          <div>
                            <span className="font-semibold text-slate-800 dark:text-slate-200">Date: </span>
                            <span className="text-slate-600 dark:text-slate-400">{activeDraft.date}</span>
                          </div>
                          <div>
                            <span className="font-semibold text-slate-800 dark:text-slate-200">Due Date: </span>
                            <span className="text-slate-600 dark:text-slate-400">{activeDraft.dueDate}</span>
                          </div>
                        </div>
                      </div>

                      {/* Line Items Table */}
                      <div className="mt-1">
                        <div className="grid grid-cols-12 gap-2 pb-2 border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                          <div className="col-span-5">Description</div>
                          <div className="col-span-2 text-center">Qty</div>
                          <div className="col-span-2 text-right">Rate</div>
                          <div className="col-span-3 text-right">Amount</div>
                        </div>
                        <div className="divide-y divide-slate-100 dark:divide-slate-800">
                          {activeDraft.items.map((item, idx) => (
                            <div
                              key={`${item.description}-${idx}`}
                              className="grid grid-cols-12 gap-2 py-2.5 text-[12px] text-slate-700 dark:text-slate-300 tabular-nums items-center"
                            >
                              <div className="col-span-5 font-medium text-slate-800 dark:text-slate-100 truncate">
                                {item.description}
                              </div>
                              <div className="col-span-2 text-center text-slate-600 dark:text-slate-400">{item.qty}</div>
                              <div className="col-span-2 text-right text-slate-600 dark:text-slate-400">
                                {formatUnitRate(item.rate, activeDraft.currency)}
                              </div>
                              <div className="col-span-3 text-right font-medium text-slate-900 dark:text-white">
                                {formatMoney(item.qty * item.rate, activeDraft.currency)}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Totals */}
                      <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5 text-[12px] tabular-nums">
                        <div className="flex justify-end gap-8 text-slate-600 dark:text-slate-400">
                          <span>Subtotal</span>
                          <span className="w-24 text-right font-medium text-slate-800 dark:text-slate-200">
                            {formatMoney(subtotal, activeDraft.currency)}
                          </span>
                        </div>
                        <div className="flex justify-end gap-8 text-slate-600 dark:text-slate-400">
                          <span>Tax ({activeDraft.taxRate}%)</span>
                          <span className="w-24 text-right font-medium text-slate-800 dark:text-slate-200">
                            {formatMoney(taxAmount, activeDraft.currency)}
                          </span>
                        </div>
                        <div className="mt-2 px-3 py-2 rounded-lg bg-[#EFF6FF] dark:bg-blue-950/60 flex items-center justify-end gap-8">
                          <span className="font-bold text-slate-900 dark:text-white">Total</span>
                          <span className="w-24 text-right font-bold text-[#0B1221] dark:text-blue-200 text-[13px]">
                            {formatMoney(total, activeDraft.currency)}
                          </span>
                        </div>
                      </div>

                      {/* Payment Terms */}
                      <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px]">
                        <div className="font-semibold text-slate-900 dark:text-slate-200">Payment Terms:</div>
                        <div className="text-slate-500 dark:text-slate-400 mt-0.5">{activeDraft.terms}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCT VALUE — Icon-rich 2x2 Feature Grid */}
        <section id="features" className="py-20 sm:py-28 bg-white dark:bg-slate-900 border-t border-slate-200/70 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
              <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-800/60 text-xs font-semibold uppercase tracking-[0.1em] text-[#2563EB] dark:text-blue-400">
                  Why PromptToInvoice
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                  Invoicing built for how freelancers actually work.
                </h2>
                <p className="text-[16px] leading-relaxed text-slate-600 dark:text-slate-300">
                  You already know what you delivered. Instead of clicking through twelve
                  form fields, describe the engagement once and review a client-ready
                  document.
                </p>
                <div className="pt-2">
                  <div className="inline-flex items-center gap-3 px-4 py-3 rounded-2xl bg-gradient-to-r from-blue-50/90 to-indigo-50/70 dark:from-blue-950/50 dark:to-indigo-950/40 border border-blue-100 dark:border-blue-800/60 text-sm text-slate-700 dark:text-slate-200">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB] animate-pulse shrink-0" />
                    <span>Average draft ready in under <strong>5 seconds</strong></span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {VALUE_PILLARS.map((pillar) => {
                  const PillarIcon = pillar.icon;
                  return (
                    <div
                      key={pillar.num}
                      className="group rounded-2xl p-6 bg-gradient-to-b from-white to-slate-50/80 dark:from-slate-900 dark:to-slate-950/70 border border-slate-200/90 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 shadow-[0_6px_24px_-14px_rgba(15,23,42,0.12)] hover:shadow-[0_14px_32px_-14px_rgba(37,99,235,0.2)] transition-all duration-200"
                    >
                      <div className="flex items-center mb-4">
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#EFF6FF] to-[#E0E7FF] dark:from-blue-950/80 dark:to-indigo-950/80 border border-blue-100 dark:border-blue-800/60 flex items-center justify-center text-[#2563EB] dark:text-blue-400 group-hover:scale-105 transition-transform">
                          <PillarIcon className="w-5 h-5" />
                        </div>
                      </div>
                      <h3 className="text-[17px] font-semibold text-slate-900 dark:text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-slate-600 dark:text-slate-300">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS — Connected 3-Step Visual Pipeline */}
        <section id="workflow" className="py-20 sm:py-28 bg-[#FAFBFD] dark:bg-slate-950 border-t border-slate-200/70 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-800/60 text-xs font-semibold uppercase tracking-[0.1em] text-[#2563EB] dark:text-blue-400">
                How it works
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                From rough note to sent invoice in three steps.
              </h2>
            </div>

            <div className="relative mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {WORKFLOW_STEPS.map((item) => {
                const StepIcon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="relative rounded-2xl p-6 sm:p-7 bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.14)] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white flex items-center justify-center shadow-[0_8px_18px_-6px_rgba(37,99,235,0.5)]">
                          <StepIcon className="w-5 h-5" />
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-mono font-semibold text-slate-600 dark:text-slate-300">
                          Step {item.step}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.body}
                      </p>
                    </div>
                    <div className="mt-5 px-3.5 py-2.5 rounded-xl bg-[#F4F7FC] dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 text-xs font-mono text-slate-600 dark:text-slate-300">
                      {item.example}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ABOUT / TRUST BAND */}
        <section id="about" className="py-16 sm:py-20 bg-[#F4F7FC] dark:bg-slate-900/60 border-t border-slate-200/70 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2563EB] dark:text-blue-400">
                Built for US &amp; Europe
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Focused financial clarity without bloated accounting software.
              </h2>
              <p className="mt-3 text-slate-600 dark:text-slate-300 text-[15px] leading-relaxed">
                PromptToInvoice pairs Gemini AI drafting with a calm workspace for business
                profiles, invoice statuses, and clean client PDFs.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-6 sm:gap-10 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 pt-6 lg:pt-0 lg:pl-10">
              <div>
                <div className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tabular-nums">USD / EUR</div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">Multi-currency ready</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tabular-nums">EIN / VAT</div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">Regional tax IDs</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tabular-nums">100%</div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">Editable before send</div>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING — Balanced Architectural Comparison */}
        <section id="pricing" className="py-20 sm:py-28 bg-white dark:bg-slate-900 border-t border-slate-200/70 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2563EB] dark:text-blue-400">
                  Pricing
                </span>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Simple, transparent plans.
                </h2>
                <p className="mt-2 text-[15px] text-slate-600 dark:text-slate-300">
                  Start free. Upgrade only when your invoicing volume grows.
                </p>
              </div>

              <div
                className="inline-flex items-center p-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 self-start sm:self-auto"
                role="group"
                aria-label="Billing interval"
              >
                <button
                  type="button"
                  onClick={() => setBilling("monthly")}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${billing === "monthly" ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs" : "text-slate-600 dark:text-slate-300"
                    }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setBilling("annual")}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors inline-flex items-center gap-1.5 ${billing === "annual" ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs" : "text-slate-600 dark:text-slate-300"
                    }`}
                >
                  <span>Annual</span>
                  <span className="text-[10px] font-bold text-[#2563EB] dark:text-blue-400">-20%</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
              {PLANS.map((plan) => {
                const price = billing === "annual" ? plan.annual : plan.monthly;
                return (
                  <div
                    key={plan.name}
                    className={`rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 ${plan.featured
                      ? "bg-gradient-to-br from-[#2563EB] via-[#1D4ED8] to-[#1E3A8A] text-white shadow-[0_24px_54px_-16px_rgba(37,99,235,0.5)] ring-1 ring-blue-400/30"
                      : "bg-gradient-to-b from-white to-slate-50/90 dark:from-slate-900 dark:to-slate-950/90 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-blue-200 dark:hover:border-slate-700"
                      }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3
                          className={`text-lg font-bold ${plan.featured ? "text-white" : "text-slate-900 dark:text-white"
                            }`}
                        >
                          {plan.name}
                        </h3>
                        {plan.featured && (
                          <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-[11px] font-semibold text-white border border-white/25">
                            Most Popular
                          </span>
                        )}
                      </div>
                      <p
                        className={`mt-2 text-sm min-h-[40px] ${plan.featured ? "text-blue-100" : "text-slate-600 dark:text-slate-300"
                          }`}
                      >
                        {plan.summary}
                      </p>
                      <div className="mt-6 flex items-baseline gap-1 tabular-nums">
                        <span
                          className={`text-4xl font-extrabold tracking-tight ${plan.featured ? "text-white" : "text-slate-900 dark:text-white"
                            }`}
                        >
                          ${price}
                        </span>
                        <span
                          className={`text-sm ${plan.featured ? "text-blue-200" : "text-slate-500 dark:text-slate-400"
                            }`}
                        >
                          /month
                        </span>
                      </div>

                      <ul
                        className={`mt-6 pt-6 border-t space-y-3 text-sm ${plan.featured
                          ? "border-white/15 text-blue-50"
                          : "border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                          }`}
                      >
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <Check
                              className={`w-4 h-4 shrink-0 mt-0.5 ${plan.featured ? "text-blue-200" : "text-[#2563EB] dark:text-blue-400"
                                }`}
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8">
                      <button
                        type="button"
                        onClick={() => {
                          const planKey = plan.name.toLowerCase();
                          router.push(
                            isSignedIn
                              ? `/app/settings?plan=${planKey}&billing=${billing}`
                              : `/signup?plan=${planKey}&billing=${billing}`
                          );
                        }}
                        className={`w-full py-3 px-4 rounded-full text-sm font-semibold transition-all ${plan.featured
                          ? "!bg-white hover:!bg-blue-50 !text-[#1D4ED8] shadow-sm"
                          : "bg-gradient-to-r from-slate-900 to-slate-800 dark:from-slate-800 dark:to-slate-700 hover:from-[#2563EB] hover:to-[#1D4ED8] text-white"
                          }`}
                      >
                        {plan.cta}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ — Aligned to max-w-7xl grid */}
        <section id="faq" className="py-20 sm:py-24 bg-[#FAFBFD] dark:bg-slate-950 border-t border-slate-200/70 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
              <div className="lg:col-span-4">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2563EB] dark:text-blue-400">
                  FAQ
                </span>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Common questions.
                </h2>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
                  Everything you need to know about drafting, editing, and exporting invoices.
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q} className="py-5">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 text-left"
                      >
                        <span className="text-[16px] font-semibold text-slate-900 dark:text-white">{item.q}</span>
                        <span className="text-slate-400 text-xl leading-none shrink-0">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                      {isOpen && (
                        <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 pr-8">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-20 sm:py-24 bg-white dark:bg-slate-900 border-t border-slate-200/70 dark:border-slate-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Your next invoice should take seconds, not twenty minutes.
            </h2>
            <p className="mt-4 text-[16px] text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
              Create your free PromptToInvoice account and turn your next project note into a
              client-ready invoice.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={goPrimary}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[15px] font-semibold shadow-sm transition-colors"
              >
                <span>Create Your First Invoice</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href="/login"
                className="px-6 py-3.5 rounded-full border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-[15px] font-medium transition-colors"
              >
                Sign In
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* MINIMAL FOOTER */}
      <footer className="bg-[#FAFBFD] dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-8 border-b border-slate-200/80 dark:border-slate-800">
            <div className="max-w-xs">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <BrandMark size="sm" />
                <span className="font-bold text-slate-900 dark:text-white">PromptToInvoice</span>
              </Link>
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Natural-language AI invoicing for freelancers and small businesses across the US
                and Europe.
              </p>
            </div>

            <div className="flex flex-wrap gap-12 sm:gap-16 text-sm">
              <div>
                <div className="font-semibold text-slate-900 dark:text-white mb-3">Product</div>
                <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                  <li>
                    <a href="#features" className="hover:text-slate-900 dark:hover:text-white">
                      Features
                    </a>
                  </li>
                  <li>
                    <a href="#workflow" className="hover:text-slate-900 dark:hover:text-white">
                      How It Works
                    </a>
                  </li>
                  <li>
                    <a href="#pricing" className="hover:text-slate-900 dark:hover:text-white">
                      Pricing
                    </a>
                  </li>
                  <li>
                    <a href="#faq" className="hover:text-slate-900 dark:hover:text-white">
                      FAQ
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <div className="font-semibold text-slate-900 dark:text-white mb-3">Workspace</div>
                <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                  <li>
                    <Link href="/app/dashboard" className="hover:text-slate-900 dark:hover:text-white">
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link href="/app/invoices" className="hover:text-slate-900 dark:hover:text-white">
                      Invoices
                    </Link>
                  </li>
                  <li>
                    <Link href="/app/create-invoice" className="hover:text-slate-900 dark:hover:text-white">
                      Create Invoice
                    </Link>
                  </li>
                  <li>
                    <Link href="/app/business" className="hover:text-slate-900 dark:hover:text-white">
                      Business Profile
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
            <span>© 2026 PromptToInvoice. All rights reserved.</span>
          </div>
        </div>
      </footer>

      {/* Interactive Demo Modal */}
      {demoModalOpen && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="PromptToInvoice Workflow Demo"
        >
          <div className="w-full max-w-2xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BrandMark size="sm" />
                <span className="font-semibold text-slate-900">How PromptToInvoice Works</span>
              </div>
              <button
                type="button"
                onClick={() => setDemoModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                aria-label="Close demo"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-slate-600">
                Try the live interactive preview right in the hero section: type any work
                description—including client name, hours, rate, or fixed fees—and click{" "}
                <strong className="text-slate-900">Generate Invoice</strong>.
              </p>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm space-y-2">
                <div className="font-semibold text-slate-900">Example input:</div>
                <div className="font-mono text-xs text-slate-700">
                  “Designed a modern website for Acme Corp, 20 hours at $80/hour, plus $200 for
                  hosting.”
                </div>
                <div className="pt-2 border-t border-slate-200 text-xs text-slate-600">
                  Output: Client <strong className="text-slate-800">Acme Corp</strong> · 2 line
                  items · Subtotal <strong className="text-slate-800">$1,800.00</strong> · Net 14
                  days
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setDemoModalOpen(false)}
                  className="px-4 py-2 rounded-full border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDemoModalOpen(false);
                    goPrimary();
                  }}
                  className="px-5 py-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold"
                >
                  Try it in Workspace →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
