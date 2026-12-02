"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, Eye, EyeOff, Lock, Mail, Sparkles, User } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { AuthLoadingState, AuthShell, AuthSuccessState } from "@/components/AuthLayout";
import { PLAN_LIST, getPlanConfig } from "@/lib/plans";

function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { register, isSignedIn, isLoaded } = useAuth();

  const initialPlan = getPlanConfig(searchParams.get("plan")).id;
  const initialBilling =
    searchParams.get("billing") === "annual" ? "annual" : "monthly";

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [selectedPlan, setSelectedPlan] = useState(initialPlan);
  const [billingInterval] = useState(initialBilling);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [created, setCreated] = useState(false);

  useEffect(() => {
    if (isLoaded && isSignedIn && !created) {
      router.replace("/app/dashboard");
    }
  }, [isLoaded, isSignedIn, created, router]);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setSubmitting(true);
    const result = await register({
      ...form,
      plan: selectedPlan,
      billingInterval,
    });
    setSubmitting(false);
    if (result.ok) {
      setCreated(true);
    } else {
      setError(result.error || "Registration failed");
    }
  };

  if (created) {
    const planInfo = getPlanConfig(selectedPlan);
    return (
      <AuthSuccessState
        title="Welcome to PromptToInvoice!"
        subtitle={`Your ${planInfo.name} workspace has been successfully created.`}
        ctaLabel="Go to Dashboard"
        onContinue={() => router.replace("/app/dashboard")}
      />
    );
  }

  return (
    <AuthShell
      title="Create your"
      accentTitle="account"
      subtitle="Start creating professional invoices with the help of AI."
      highlights={[
        "AI-powered invoice generation",
        "Manage clients and invoices",
        "Track payments in real-time",
      ]}
    >
      <div className="space-y-5">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Create your account
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Get started in just a few steps
          </p>
        </div>

        {/* Plan Selector */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#2563EB] dark:text-blue-400" />
              Selected plan
            </span>
            <span className="text-[11px] text-slate-400">No card required</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {PLAN_LIST.map((plan) => {
              const active = selectedPlan === plan.id;
              const price =
                billingInterval === "annual" ? plan.annualPrice : plan.monthlyPrice;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`px-2.5 py-2 rounded-xl border text-left transition-all ${active
                      ? "border-[#2563EB] bg-blue-50/70 dark:bg-blue-950/50 text-slate-900 dark:text-white ring-1 ring-[#2563EB]"
                      : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 hover:border-slate-300"
                    }`}
                >
                  <div className="text-xs font-semibold truncate">{plan.name}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                    ${price}/mo
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 px-3.5 py-3 text-xs text-red-700 dark:text-red-300"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600 dark:text-red-400" />
            <span>{error}</span>
          </div>
        )}

        <form className="space-y-4" onSubmit={onSubmit}>
          <div>
            <label
              htmlFor="name"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Full name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder="John Doe"
                value={form.name}
                onChange={onChange}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 transition-all"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Email address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@company.com"
                value={form.email}
                onChange={onChange}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 transition-all"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                minLength={8}
                placeholder="Create a password (min. 8 characters)"
                value={form.password}
                onChange={onChange}
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 px-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-sm font-semibold shadow-sm transition-colors"
          >
            {submitting ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="text-center text-[11px] text-slate-400 leading-relaxed">
          By continuing, you agree to our{" "}
          <Link href="/#about" className="text-[#2563EB] dark:text-blue-400 hover:underline">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/#about" className="text-[#2563EB] dark:text-blue-400 hover:underline">
            Privacy Policy
          </Link>
          .
        </p>

        <div className="text-center text-xs text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-100 dark:border-slate-800">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#2563EB] dark:text-blue-400 hover:text-[#1D4ED8]"
          >
            Sign in
          </Link>
        </div>
      </div>
    </AuthShell>
  );
}

export default function Signup() {
  return (
    <Suspense
      fallback={
        <AuthLoadingState
          title="Loading sign up..."
          subtitle="Preparing your account setup."
        />
      }
    >
      <SignupForm />
    </Suspense>
  );
}
