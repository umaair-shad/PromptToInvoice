"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, ArrowLeft, CheckCircle2, ExternalLink, RotateCw } from "lucide-react";
import { AuthLoadingState, AuthShell, AuthSuccessState } from "@/components/AuthLayout";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";

function VerifyEmailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { verifyEmail, resendVerification } = useAuth();
  const toast = useToast();

  const token = searchParams.get("token") || "";
  const email = searchParams.get("email") || "";

  const [verifying, setVerifying] = useState(Boolean(token));
  const [verified, setVerified] = useState(false);
  const [verifyError, setVerifyError] = useState("");
  const [resending, setResending] = useState(false);
  const [resent, setResent] = useState(false);
  const [resendError, setResendError] = useState("");
  const [devVerifyUrl, setDevVerifyUrl] = useState("");

  useEffect(() => {
    let cancelled = false;
    try {
      const saved = sessionStorage.getItem("pti_dev_verify_url");
      if (saved) {
        sessionStorage.removeItem("pti_dev_verify_url");
        queueMicrotask(() => {
          if (!cancelled) setDevVerifyUrl(saved);
        });
      }
    } catch {}
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    (async () => {
      const result = await verifyEmail(token);
      if (cancelled) return;
      setVerifying(false);
      if (result.ok) {
        setVerified(true);
        toast.success("Email verified! Welcome to PromptToInvoice.");
      } else {
        setVerifyError(result.error || "Verification link is invalid or expired.");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [token, verifyEmail, toast]);

  const handleResend = async () => {
    if (!email) {
      setResendError("No email address provided. Please sign in or sign up again.");
      return;
    }
    setResendError("");
    setResending(true);
    const result = await resendVerification(email);
    setResending(false);
    if (result.ok) {
      setResent(true);
      if (result.verifyUrl) setDevVerifyUrl(result.verifyUrl);
      toast.success("Verification email sent.");
    } else {
      const msg = result.error || "Could not resend verification email";
      setResendError(msg);
      toast.error(msg);
    }
  };

  if (verifying) {
    return (
      <AuthLoadingState
        title="Verifying your email..."
        subtitle="Please wait while we activate your PromptToInvoice workspace."
      />
    );
  }

  if (verified) {
    return (
      <AuthSuccessState
        title="Email verified!"
        subtitle="Your PromptToInvoice account is now active."
        ctaLabel="Go to Dashboard"
        onContinue={() => router.replace("/app/dashboard")}
      />
    );
  }

  if (token && verifyError) {
    return (
      <AuthShell
        title="Verification"
        accentTitle="failed"
        subtitle="We couldn't verify your email with this link."
      >
        <div className="space-y-6">
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 px-3.5 py-3 text-xs text-red-700 dark:text-red-300"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600 dark:text-red-400" />
            <span>{verifyError}</span>
          </div>

          <div className="pt-1 text-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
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
      title="Check your"
      accentTitle="email"
      subtitle={
        email
          ? `We've sent a verification link to ${email}.`
          : "We've sent a verification link to your email address."
      }
    >
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Verify your email
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Click the link in your email to verify your account. If you don&apos;t see it,
            check your spam folder.
          </p>
        </div>

        <div className="rounded-xl bg-[#F3F7FD] dark:bg-slate-800/70 border border-blue-100 dark:border-slate-700 px-4 py-3.5 flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
            Didn&apos;t receive the email?
          </span>
          <button
            type="button"
            disabled={resending}
            onClick={handleResend}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] dark:text-blue-400 hover:text-[#1D4ED8] disabled:opacity-60"
          >
            <RotateCw className={`w-3.5 h-3.5 ${resending ? "animate-spin" : ""}`} />
            <span>{resending ? "Sending..." : resent ? "Email resent" : "Resend email"}</span>
          </button>
        </div>

        {resendError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 px-3.5 py-2.5 text-xs text-red-700 dark:text-red-300"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{resendError}</span>
          </div>
        )}

        {resent && (
          <div className="flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 rounded-xl px-3.5 py-2.5">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>A fresh verification link has been sent to {email}.</span>
          </div>
        )}

        {devVerifyUrl && (
          <div className="rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 px-3.5 py-3 text-xs space-y-1.5">
            <div className="font-semibold text-blue-900 dark:text-blue-200">
              Development Verification Link
            </div>
            <a
              href={devVerifyUrl}
              className="inline-flex items-center gap-1 text-[#2563EB] dark:text-blue-400 hover:underline break-all"
            >
              <span>Verify account now</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
          </div>
        )}

        <div className="pt-1 text-center">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to sign in</span>
          </Link>
        </div>
      </div>
    </AuthShell>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <AuthLoadingState
          title="Loading verification..."
          subtitle="Preparing your email verification screen."
        />
      }
    >
      <VerifyEmailContent />
    </Suspense>
  );
}
