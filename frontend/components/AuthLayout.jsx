"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import ThemeToggle from "@/components/ThemeToggle";

export function AuthShell({
  title,
  accentTitle,
  subtitle,
  highlights = [],
  children,
}) {
  return (
    <div className="relative min-h-screen bg-[#F3F7FD] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col justify-between overflow-hidden antialiased transition-colors duration-200">
      {/* Subtle bottom atmospheric wave */}
      <svg
        viewBox="0 0 1440 320"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 right-0 w-full h-56 sm:h-72 text-[#DCE8FA]/70 dark:text-blue-950/30"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,192L80,208C160,224,320,256,480,245.3C640,235,800,181,960,170.7C1120,160,1280,192,1360,208L1440,224L1440,320L0,320Z"
        />
      </svg>

      {/* Top Brand Header */}
      <header className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 pt-6 sm:pt-8 flex items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-2.5 group">
          <BrandMark size="md" />
          <span className="text-[18px] font-bold tracking-tight text-slate-900 dark:text-white">
            PromptToInvoice
          </span>
        </Link>
        <ThemeToggle />
      </header>

      {/* Main Split Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-5 sm:px-8 py-10 sm:py-12">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 space-y-5">
            <h1 className="text-3xl sm:text-[40px] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#0B1221] dark:text-white">
              {title}{" "}
              {accentTitle && (
                <span className="text-[#2563EB] dark:text-blue-400 block sm:inline">{accentTitle}</span>
              )}
            </h1>

            {subtitle && (
              <p className="text-[15px] sm:text-[16px] leading-relaxed text-slate-600 dark:text-slate-300 max-w-md">
                {subtitle}
              </p>
            )}

            {highlights.length > 0 && (
              <ul className="space-y-3 pt-2">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-[14px] font-medium text-slate-700 dark:text-slate-200"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#2563EB] dark:text-blue-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            <div className="w-full max-w-[440px] rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.08)] p-7 sm:p-9">
              {children}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export function AuthLoadingState({
  title = "Signing you in...",
  subtitle = "Please wait a moment.",
}) {
  return (
    <div className="min-h-screen bg-[#FAFBFD] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex items-center justify-center px-5 antialiased transition-colors duration-200">
      <div className="text-center max-w-xs space-y-3">
        <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-400">
          <Loader2 className="w-6 h-6 animate-spin" />
        </div>
        <h1 className="text-base font-semibold text-slate-900 dark:text-white">{title}</h1>
        {subtitle && (
          <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
        )}
      </div>
    </div>
  );
}

export function AuthSuccessState({
  title = "Welcome to PromptToInvoice!",
  subtitle = "Your account has been successfully created.",
  ctaLabel = "Go to Dashboard",
  onContinue,
}) {
  return (
    <AuthShell
      title="You're all set"
      accentTitle="to invoice."
      subtitle="Your workspace is ready. Start describing your work and generate your first invoice."
    >
      <div className="text-center py-4 space-y-5">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div className="space-y-1.5">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>
        </div>
        <button
          type="button"
          onClick={onContinue}
          className="w-full py-3 px-5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </AuthShell>
  );
}
