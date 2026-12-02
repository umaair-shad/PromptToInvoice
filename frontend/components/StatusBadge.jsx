"use client";

import React from "react";
import { Check } from "lucide-react";

const config = {
  paid: {
    cls: "bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-700",
    dot: "bg-blue-600 dark:bg-blue-400",
  },
  unpaid: {
    cls: "bg-amber-50 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-700",
    dot: "bg-amber-600 dark:bg-amber-400",
  },
  overdue: {
    cls: "bg-red-50 dark:bg-red-950/70 text-red-700 dark:text-red-300 border-red-300 dark:border-red-700",
    dot: "bg-red-600 dark:bg-red-400",
  },
  draft: {
    cls: "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600",
    dot: "bg-slate-600 dark:bg-slate-400",
  },
  default: {
    cls: "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600",
    dot: "bg-slate-600 dark:bg-slate-400",
  },
};

const sizeClasses = {
  small: "px-2 h-6 text-[11px] gap-1.5",
  default: "px-2.5 h-7 text-[11px] gap-1.5",
  large: "px-3 h-8 text-xs gap-2",
};

export default function StatusBadge({
  status = "",
  size = "default",
  showIcon = true,
  selected = false,
}) {
  const key = (status || "draft").toLowerCase();
  const c = config[key] || config.default;

  return (
    <span
      className={`inline-flex items-center rounded-full border font-semibold tracking-[0.01em] whitespace-nowrap transition-colors ${
        sizeClasses[size] || sizeClasses.default
      } ${c.cls}`}
    >
      {selected ? (
        <Check className="w-3 h-3 shrink-0" strokeWidth={2.75} aria-hidden="true" />
      ) : (
        showIcon && <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${c.dot}`} aria-hidden="true" />
      )}
      <span className="capitalize">{status || "draft"}</span>
    </span>
  );
}
