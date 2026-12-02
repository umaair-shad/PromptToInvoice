"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, CheckCircle2, ExternalLink, Mail, RotateCw } from "lucide-react";
import { AuthShell } from "@/components/AuthLayout";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";

export default function ForgotPasswordPage() {
  const { forgotPassword } = useAuth();
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [resent, setResent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [devResetUrl, setDevResetUrl] = useState("");

  const requestReset = async () => {
    setError("");
    setSubmitting(true);
    const result = await forgotPassword(email.trim());
    setSubmitting(false);
    if (!result.ok) {
      const msg = result.error || "Could not send reset link";
      setError(msg);
      toast.error(msg);
      return;
    }
    toast.success("Password reset link sent to your email.");
    if (result.resetUrl) {
      setDevResetUrl(result.resetUrl);
    }
    if (sent) setResent(true);
    else setSent(true);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    await requestReset();
  };

  if (sent) {
    return (
      <AuthShell
        title="Check your"
        accentTitle="email"
        subtitle={`We've prepared a password reset link for ${email}.`}
      >
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Verify your email
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Click the link in your email to reset your password. If you don&apos;t see
              it, check your spam folder.
            </p>
          </div>

          {devResetUrl && (
            <div className="rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 p-4 space-y-2">
              <div className="text-xs font-semibold text-[#1D4ED8] dark:text-blue-300">
                Local Dev Mode (No SMTP configured)
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Use this direct reset link to test the password reset flow:
              </p>
              <Link
                href={devResetUrl.replace(/^https?:\/\/[^/]+/, "")}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] dark:text-blue-400 hover:underline break-all"
              >
                <span>Open password reset page</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </Link>
            </div>
          )}

          <div className="rounded-xl bg-[#F3F7FD] dark:bg-slate-800/70 border border-blue-100 dark:border-slate-700 px-4 py-3.5 flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Didn&apos;t receive the email?
            </span>
            <button
              type="button"
              disabled={submitting}
              onClick={requestReset}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] dark:text-blue-400 hover:text-[#1D4ED8] disabled:opacity-50"
            >
              <RotateCw className={`w-3.5 h-3.5 ${submitting ? "animate-spin" : ""}`} />
              <span>{resent ? "Link resent" : "Resend email"}</span>
            </button>
          </div>

          {resent && (
            <div className="flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 rounded-xl px-3.5 py-2.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>A fresh reset link has been generated for {email}.</span>
            </div>
          )}

          <div className="pt-1 text-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to sign in</span>
            </Link>
          </div>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Reset your"
      accentTitle="password"
      subtitle="No worries! Enter your email address and we'll send you a reset link."
    >
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Forgot your password?
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            We&apos;ll send you a link to reset your password.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 px-3.5 py-3 text-xs text-red-700 dark:text-red-300"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
            <span>{error}</span>
          </div>
        )}

        <form className="space-y-4" onSubmit={onSubmit}>
          <div>
            <label
              htmlFor="reset-email"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Email address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="reset-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 px-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-sm font-semibold shadow-sm transition-colors"
          >
            {submitting ? "Sending..." : "Send reset link"}
          </button>
        </form>

        <div className="text-center pt-1">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to sign in</span>
          </Link>
        </div>
      </div>
    </AuthShell>
  );
}
