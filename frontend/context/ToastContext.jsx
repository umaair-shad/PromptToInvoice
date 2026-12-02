"use client";

import React, { createContext, useContext, useMemo } from "react";
import { Toaster, toast as sonnerToast } from "sonner";
import { useTheme } from "@/context/ThemeContext";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const { theme } = useTheme();

  const api = useMemo(
    () => ({
      show: (message, opts) => sonnerToast(String(message || ""), opts),
      success: (message, opts) => sonnerToast.success(String(message || ""), opts),
      error: (message, opts) => sonnerToast.error(String(message || ""), opts),
      info: (message, opts) => sonnerToast.info(String(message || ""), opts),
      showToast: (message, type = "info") => {
        const fn =
          type === "success"
            ? sonnerToast.success
            : type === "error"
              ? sonnerToast.error
              : sonnerToast.info;
        return fn(String(message || ""));
      },
      dismiss: (id) => sonnerToast.dismiss(id),
    }),
    []
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      <Toaster
        theme={theme === "dark" ? "dark" : "light"}
        position="bottom-right"
        duration={3500}
        toastOptions={{
          classNames: {
            toast:
              "!bg-white dark:!bg-slate-900 !text-slate-900 dark:!text-slate-100 !border !border-slate-200 dark:!border-slate-800 !shadow-lg !rounded-xl !text-[13px] !font-medium !px-4 !py-3",
            title: "!font-semibold",
            description: "!text-slate-500 dark:!text-slate-400",
            success: "!border-l-4 !border-l-emerald-500",
            error: "!border-l-4 !border-l-rose-500",
            info: "!border-l-4 !border-l-[#2563EB]",
          },
        }}
      />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
