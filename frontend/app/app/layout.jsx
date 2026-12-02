"use client";

import React, { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import AppShell from "@/components/AppShell";
import { AuthLoadingState } from "@/components/AuthLayout";

export default function AppLayout({ children }) {
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.replace(
        `/login?from=${encodeURIComponent(pathname)}&reason=session_expired`
      );
    }
  }, [isLoaded, isSignedIn, pathname, router]);

  if (!isLoaded) {
    return (
      <AuthLoadingState
        title="Loading your workspace..."
        subtitle="Verifying your session and preparing your invoices."
      />
    );
  }

  if (!isSignedIn) {
    return (
      <AuthLoadingState
        title="Redirecting to sign in..."
        subtitle="Please sign in to access your PromptToInvoice workspace."
      />
    );
  }

  return <AppShell>{children}</AppShell>;
}
