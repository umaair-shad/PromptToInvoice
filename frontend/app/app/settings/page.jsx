"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  CreditCard,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { PLAN_LIST, getPlanConfig } from "@/lib/plans";
import { SettingsSkeleton } from "@/components/Skeletons";

function SettingsContent() {
  const searchParams = useSearchParams();
  const { user, isLoaded, updatePlan, changePassword } = useAuth();
  const { showToast } = useToast();

  const currentPlan = getPlanConfig(user?.plan);
  const [billing, setBilling] = useState(
    searchParams.get("billing") === "annual"
      ? "annual"
      : user?.billingInterval === "annual"
        ? "annual"
        : "monthly"
  );
  const [updatingPlan, setUpdatingPlan] = useState("");

  const [pwForm, setPwForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPw, setShowPw] = useState(false);
  const [pwError, setPwError] = useState("");
  const [pwSuccess, setPwSuccess] = useState("");
  const [pwSubmitting, setPwSubmitting] = useState(false);

  const requestedPlan = searchParams.get("plan");

  if (!isLoaded) {
    return <SettingsSkeleton />;
  }

  const handleSelectPlan = async (planId) => {
    if (updatingPlan) return;
    setUpdatingPlan(planId);
    const res = await updatePlan(planId, billing);
    setUpdatingPlan("");
    if (res.ok) {
      const cfg = getPlanConfig(planId);
      showToast(`Switched to ${cfg.name} plan (${billing})`, "success");
    } else {
      showToast(res.error || "Could not update plan", "error");
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPwError("");
    setPwSuccess("");

    if (pwForm.newPassword.length < 8) {
      setPwError("New password must be at least 8 characters.");
      return;
    }
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      setPwError("New passwords do not match.");
      return;
    }

    setPwSubmitting(true);
    const res = await changePassword({
      currentPassword: pwForm.currentPassword,
      newPassword: pwForm.newPassword,
    });
    setPwSubmitting(false);

    if (res.ok) {
      setPwSuccess("Your password has been updated.");
      setPwForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
      showToast("Password updated successfully", "success");
    } else {
      setPwError(res.error || "Failed to update password");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-[24px] sm:text-[28px] font-bold tracking-[-0.03em] text-[#0A0F0C] dark:text-white">
            Account &amp; Plan Settings
          </h1>
          <p className="text-sm text-[#5F6A64] dark:text-slate-400 mt-1">
            Manage your subscription plan, unlocked features, and account password.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 self-start sm:self-auto px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-[#E6EAE7] dark:border-slate-800">
          <Sparkles className="w-4 h-4 text-[#1D4ED8] dark:text-blue-400" />
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Active plan:
          </span>
          <span
            className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${currentPlan.badgeClass}`}
          >
            {currentPlan.name}
          </span>
        </div>
      </div>

      {/* Account Summary */}
      <section className="bg-white dark:bg-slate-900 rounded-[16px] border border-[#E6EAE7] dark:border-slate-800 p-5 sm:p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-[10px] bg-[#EFF6FF] dark:bg-blue-950/60 text-[#1D4ED8] dark:text-blue-400 flex items-center justify-center">
            <User className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-[15px] font-semibold text-[#0A0F0C] dark:text-white">
              Profile Details
            </h2>
            <p className="text-xs text-[#5F6A64] dark:text-slate-400">
              Signed-in workspace account information
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="rounded-xl bg-[#F8FAF9] dark:bg-slate-800/60 border border-[#E6EAE7] dark:border-slate-800 p-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#7C8781] dark:text-slate-400">
              Full Name
            </div>
            <div className="mt-1 text-sm font-semibold text-[#0A0F0C] dark:text-white">
              {user?.name || "—"}
            </div>
          </div>
          <div className="rounded-xl bg-[#F8FAF9] dark:bg-slate-800/60 border border-[#E6EAE7] dark:border-slate-800 p-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#7C8781] dark:text-slate-400">
              Email Address
            </div>
            <div className="mt-1 text-sm font-semibold text-[#0A0F0C] dark:text-white truncate">
              {user?.email || "—"}
            </div>
          </div>
          <div className="rounded-xl bg-[#F8FAF9] dark:bg-slate-800/60 border border-[#E6EAE7] dark:border-slate-800 p-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#7C8781] dark:text-slate-400">
              Current Plan
            </div>
            <div className="mt-1 text-sm font-semibold text-[#1D4ED8] dark:text-blue-400 capitalize">
              {currentPlan.name} ({user?.billingInterval || "monthly"})
            </div>
          </div>
        </div>
      </section>

      {/* Plan Selection */}
      <section className="bg-white dark:bg-slate-900 rounded-[16px] border border-[#E6EAE7] dark:border-slate-800 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-[10px] bg-[#EFF6FF] dark:bg-blue-950/60 text-[#1D4ED8] dark:text-blue-400 flex items-center justify-center">
              <CreditCard className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-[15px] font-semibold text-[#0A0F0C] dark:text-white">
                Workspace Plan &amp; Features
              </h2>
              <p className="text-xs text-[#5F6A64] dark:text-slate-400">
                Switch plans anytime—no payment gateway required during preview.
              </p>
            </div>
          </div>

          <div
            className="inline-flex items-center p-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 self-start sm:self-auto"
            role="group"
            aria-label="Billing interval"
          >
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                billing === "monthly"
                  ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling("annual")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors inline-flex items-center gap-1.5 ${
                billing === "annual"
                  ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              <span>Annual</span>
              <span className="text-[10px] font-bold text-[#2563EB] dark:text-blue-400">
                -20%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PLAN_LIST.map((plan) => {
            const isCurrent = currentPlan.id === plan.id;
            const isHighlighted = requestedPlan?.toLowerCase() === plan.id && !isCurrent;
            const price = billing === "annual" ? plan.annualPrice : plan.monthlyPrice;

            return (
              <div
                key={plan.id}
                className={`rounded-2xl border p-5 flex flex-col justify-between transition-all ${
                  isCurrent
                    ? "border-[#1D4ED8] bg-[#EFF6FF]/40 dark:bg-blue-950/30 ring-1 ring-[#1D4ED8]"
                    : isHighlighted
                      ? "border-blue-300 dark:border-blue-700 bg-blue-50/20 dark:bg-slate-800/70"
                      : "border-[#E6EAE7] dark:border-slate-800 bg-[#FAFBFD] dark:bg-slate-800/40"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-[#0A0F0C] dark:text-white">
                      {plan.name}
                    </h3>
                    {isCurrent ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#1D4ED8] text-white">
                        Active
                      </span>
                    ) : (
                      plan.featured && (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
                          Popular
                        </span>
                      )
                    )}
                  </div>
                  <p className="mt-1.5 text-xs text-[#5F6A64] dark:text-slate-400">
                    {plan.summary}
                  </p>
                  <div className="mt-4 flex items-baseline gap-1 tabular-nums">
                    <span className="text-3xl font-extrabold text-[#0A0F0C] dark:text-white">
                      ${price}
                    </span>
                    <span className="text-xs text-[#5F6A64] dark:text-slate-400">
                      /month
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                    {plan.highlights.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-blue-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  disabled={isCurrent || updatingPlan === plan.id}
                  onClick={() => handleSelectPlan(plan.id)}
                  className={`mt-6 w-full py-2.5 px-4 rounded-xl text-xs font-semibold transition-colors ${
                    isCurrent
                      ? "bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-default"
                      : "bg-[#1D4ED8] hover:bg-[#1E40AF] text-white shadow-sm disabled:opacity-60"
                  }`}
                >
                  {isCurrent
                    ? "Current Plan"
                    : updatingPlan === plan.id
                      ? "Switching..."
                      : `Switch to ${plan.name}`}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Change Password */}
      <section className="bg-white dark:bg-slate-900 rounded-[16px] border border-[#E6EAE7] dark:border-slate-800 p-5 sm:p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-9 h-9 rounded-[10px] bg-[#EFF6FF] dark:bg-blue-950/60 text-[#1D4ED8] dark:text-blue-400 flex items-center justify-center">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-[15px] font-semibold text-[#0A0F0C] dark:text-white">
              Security &amp; Password
            </h2>
            <p className="text-xs text-[#5F6A64] dark:text-slate-400">
              Update your account password anytime
            </p>
          </div>
        </div>

        {pwError && (
          <div
            role="alert"
            className="mb-4 flex items-start gap-2.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 px-3.5 py-3 text-xs text-red-700 dark:text-red-300"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{pwError}</span>
          </div>
        )}

        {pwSuccess && (
          <div
            role="status"
            className="mb-4 flex items-start gap-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 px-3.5 py-3 text-xs text-emerald-700 dark:text-emerald-300"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{pwSuccess}</span>
          </div>
        )}

        <form onSubmit={handlePasswordSubmit} className="max-w-lg space-y-4">
          <div>
            <label
              htmlFor="currentPassword"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Current password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="currentPassword"
                type={showPw ? "text" : "password"}
                required
                value={pwForm.currentPassword}
                onChange={(e) =>
                  setPwForm((p) => ({ ...p, currentPassword: e.target.value }))
                }
                placeholder="Enter current password"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-[#D8DED9] dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-blue-500/15"
              />
              <button
                type="button"
                onClick={() => setShowPw((s) => !s)}
                aria-label={showPw ? "Hide passwords" : "Show passwords"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
              >
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="newPassword"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                New password
              </label>
              <input
                id="newPassword"
                type={showPw ? "text" : "password"}
                required
                minLength={8}
                value={pwForm.newPassword}
                onChange={(e) =>
                  setPwForm((p) => ({ ...p, newPassword: e.target.value }))
                }
                placeholder="Min. 8 characters"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8DED9] dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-blue-500/15"
              />
            </div>
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Confirm new password
              </label>
              <input
                id="confirmPassword"
                type={showPw ? "text" : "password"}
                required
                minLength={8}
                value={pwForm.confirmPassword}
                onChange={(e) =>
                  setPwForm((p) => ({ ...p, confirmPassword: e.target.value }))
                }
                placeholder="Repeat new password"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8DED9] dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-blue-500/15"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={pwSubmitting}
            className="px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-60 text-white text-xs font-semibold shadow-sm transition-colors"
          >
            {pwSubmitting ? "Updating..." : "Update password"}
          </button>
        </form>
      </section>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <Suspense fallback={<SettingsSkeleton />}>
      <SettingsContent />
    </Suspense>
  );
}
