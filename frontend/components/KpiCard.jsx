"use client";

import React from "react";
import { kpiCardStyles } from "@/assets/dummyStyles";

const MetricIcons = {
  default: ({ className = "w-5 h-5" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 7h16M4 12h16M4 17h10" strokeLinecap="round" />
    </svg>
  ),
  revenue: ({ className = "w-5 h-5" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18M16 7H9.5a3 3 0 1 0 0 6h5a3 3 0 1 1 0 6H8" />
    </svg>
  ),
  growth: ({ className = "w-5 h-5" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 17l6-6 4 4 6-8" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 7h6v6" />
    </svg>
  ),
  document: ({ className = "w-5 h-5" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 3h7l5 5v13H7z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 3v5h5M10 12h4M10 16h4" />
    </svg>
  ),
  clock: ({ className = "w-5 h-5" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="9" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
    </svg>
  ),
};

export default function KpiCard({ title, value, hint, iconType = "default", trend, className = "" }) {
  const Icon = MetricIcons[iconType] || MetricIcons.default;
  const iconTone = kpiCardStyles.iconColors?.[iconType] || kpiCardStyles.iconColors?.emerald || "bg-[#EFF6FF] text-[#1D4ED8]";

  const trendClass =
    trend === undefined
      ? ""
      : trend >= 0
        ? kpiCardStyles.trendUp
        : kpiCardStyles.trendDown;

  return (
    <article className={`${kpiCardStyles.cardContainer} ${className}`.trim()}>
      <div className={kpiCardStyles.cardContent}>
        <div className={kpiCardStyles.leftContent}>
          <div className={kpiCardStyles.cardHeader}>
            <div className={`${kpiCardStyles.iconContainer} ${iconTone}`}>
              <Icon className="w-[18px] h-[18px]" />
            </div>
            {trend !== undefined && (
              <span className={`${kpiCardStyles.trendBadge} ${trendClass}`}>
                {trend >= 0 ? "↑" : "↓"} {Math.abs(trend)}%
              </span>
            )}
          </div>

          <div className={kpiCardStyles.cardTitle}>{title}</div>
          <div className={kpiCardStyles.valueContainer}>
            <div className={kpiCardStyles.value}>{value}</div>
          </div>
          {hint ? <div className={kpiCardStyles.cardHint}>{hint}</div> : null}
        </div>
      </div>
    </article>
  );
}
