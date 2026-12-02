"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, RotateCw } from "lucide-react";
import { AuthShell } from "@/components/AuthLayout";

export default function VerifyEmailPage() {
  const [resent, setResent] = useState(false);

  return (
    <AuthShell
      title="Check your"
      accentTitle="email"
      subtitle="We've sent a verification link to your email address."
    >
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Verify your email</h2>
          <p className="mt-1 text-sm text-slate-500">
            Click the link in your email to verify your account. If you don&apos;t see it,
            check your spam folder.
          </p>
        </div>

        <div className="rounded-xl bg-[#F3F7FD] border border-blue-100 px-4 py-3.5 flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-slate-700">
            Didn&apos;t receive the email?
          </span>
          <button
            type="button"
            onClick={() => setResent(true)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>{resent ? "Email resent" : "Resend email"}</span>
          </button>
        </div>

        {resent && (
          <div className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Verification email request sent.</span>
          </div>
        )}

        <div className="pt-1 text-center">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to sign in</span>
          </Link>
        </div>
      </div>
    </AuthShell>
  );
}
