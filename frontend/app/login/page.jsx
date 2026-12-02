"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { AuthLoadingState, AuthShell } from "@/components/AuthLayout";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, isSignedIn, isLoaded } = useAuth();

  const redirectTo = searchParams.get("from") || "/app/dashboard";
  const reason = searchParams.get("reason");

  const [form, setForm] = useState({ email: "", password: "" });
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [needsVerification, setNeedsVerification] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [redirecting, setRedirecting] = useState(false);

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      router.replace(redirectTo);
    }
  }, [isLoaded, isSignedIn, redirectTo, router]);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setNeedsVerification(false);
    setSubmitting(true);
    const result = await login(form);
    if (result.ok) {
      setRedirecting(true);
      router.replace(redirectTo);
    } else {
      setSubmitting(false);
      setNeedsVerification(result.code === "EMAIL_NOT_VERIFIED");
      setError(result.error || "Invalid email or password");
    }
  };

  if (redirecting || (isLoaded && isSignedIn)) {
    return (
      <AuthLoadingState
        title="Signing you in..."
        subtitle="Please wait while we redirect you to your dashboard."
      />
    );
  }

  return (
    <AuthShell
      title="Welcome back to"
      accentTitle="PromptToInvoice"
      subtitle="Turn your ideas into professional invoices with the power of AI."
      highlights={[
        "Generate invoices in seconds",
        "Track payments effortlessly",
        "Grow your business",
      ]}
    >
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Sign in to your account</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Enter your credentials to continue
          </p>
        </div>

        {(reason === "session_expired" || reason === "unauthorized") && !error && (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-3 text-xs text-amber-800"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
            <span>
              {reason === "session_expired"
                ? "Your session expired or you are signed out. Please sign in to continue."
                : "Please sign in to access your workspace."}
            </span>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="flex flex-col gap-1.5 rounded-xl bg-red-50 border border-red-200 px-3.5 py-3 text-xs text-red-700"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              <span>{error}</span>
            </div>
            {needsVerification && form.email && (
              <Link
                href={`/verify-email?email=${encodeURIComponent(form.email.trim())}`}
                className="pl-6 font-semibold text-[#2563EB] hover:underline"
              >
                Resend verification email →
              </Link>
            )}
          </div>
        )}

        <form className="space-y-4" onSubmit={onSubmit}>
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
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 transition-all"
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
                autoComplete="current-password"
                required
                placeholder="Enter your password"
                value={form.password}
                onChange={onChange}
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 transition-all"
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

          <div className="flex items-center justify-between text-xs pt-0.5">
            <label className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-300 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-[#2563EB] focus:ring-[#2563EB]"
              />
              <span>Remember me</span>
            </label>
            <Link
              href="/forgot-password"
              className="font-medium text-[#2563EB] dark:text-blue-400 hover:text-[#1D4ED8]"
            >
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 px-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-sm font-semibold shadow-sm transition-colors"
          >
            {submitting ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="text-center text-xs text-slate-500 dark:text-slate-400 pt-1">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="font-semibold text-[#2563EB] dark:text-blue-400 hover:text-[#1D4ED8]">
            Create account
          </Link>
        </div>
      </div>
    </AuthShell>
  );
}

export default function Login() {
  return (
    <Suspense
      fallback={
        <AuthLoadingState
          title="Loading sign in..."
          subtitle="Preparing your secure sign-in screen."
        />
      }
    >
      <LoginForm />
    </Suspense>
  );
}
