"use client";

import React from "react";

function Block({ className = "" }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-slate-200/80 dark:bg-slate-800 ${className}`}
      aria-hidden="true"
    />
  );
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading dashboard">
      {/* 3 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="bg-white dark:bg-slate-900 rounded-[16px] border border-slate-200/80 dark:border-slate-800 p-5 space-y-3"
          >
            <Block className="h-9 w-9 rounded-[10px]" />
            <Block className="h-3 w-24" />
            <Block className="h-7 w-32" />
            <Block className="h-3 w-28" />
          </div>
        ))}
      </div>

      {/* Sidebar + Recent Invoices */}
      <div className="grid grid-cols-1 xl:grid-cols-[280px_minmax(0,1fr)] gap-4">
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-[16px] border border-slate-200/80 dark:border-slate-800 p-5 space-y-3">
            <Block className="h-4 w-28 mb-2" />
            <Block className="h-3.5 w-full" />
            <Block className="h-3.5 w-full" />
            <Block className="h-3.5 w-4/5" />
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-[16px] border border-slate-200/80 dark:border-slate-800 p-5 space-y-2.5">
            <Block className="h-4 w-24 mb-2" />
            <Block className="h-10 w-full rounded-[10px]" />
            <Block className="h-10 w-full rounded-[10px]" />
            <Block className="h-10 w-full rounded-[10px]" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-[16px] border border-slate-200/80 dark:border-slate-800 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
            <Block className="h-4 w-32" />
            <Block className="h-4 w-20" />
          </div>
          <div className="divide-y divide-slate-200/80 dark:divide-slate-800">
            {[0, 1, 2, 3, 4].map((row) => (
              <div key={row} className="px-5 py-3.5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Block className="w-9 h-9 rounded-[10px] shrink-0" />
                  <div className="space-y-1.5">
                    <Block className="h-3.5 w-32" />
                    <Block className="h-3 w-20" />
                  </div>
                </div>
                <Block className="h-4 w-20" />
                <Block className="h-6 w-16 rounded-full" />
                <Block className="h-4 w-20 hidden sm:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function InvoicesStatsSkeleton() {
  return (
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-4" aria-busy="true" aria-label="Loading invoice stats">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="bg-white dark:bg-slate-900 rounded-[16px] p-5 border border-slate-200/80 dark:border-slate-800 space-y-2.5"
        >
          <Block className="h-7 w-14" />
          <Block className="h-3 w-24" />
        </div>
      ))}
    </div>
  );
}

export function InvoicesTableRowsSkeleton({ rows = 5 }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, idx) => (
        <tr key={idx} className="animate-pulse">
          <td className="px-5 py-3.5">
            <div className="flex items-center gap-3">
              <Block className="w-9 h-9 rounded-[10px] shrink-0" />
              <div className="space-y-1.5">
                <Block className="h-3.5 w-32" />
                <Block className="h-3 w-24" />
              </div>
            </div>
          </td>
          <td className="px-5 py-3.5">
            <Block className="h-3.5 w-20" />
          </td>
          <td className="px-5 py-3.5">
            <Block className="h-6 w-16 rounded-full" />
          </td>
          <td className="px-5 py-3.5">
            <Block className="h-3.5 w-24" />
          </td>
          <td className="px-5 py-3.5 text-right">
            <div className="flex justify-end gap-2">
              <Block className="h-8 w-16 rounded-[8px]" />
              <Block className="h-8 w-16 rounded-[8px]" />
            </div>
          </td>
        </tr>
      ))}
    </>
  );
}

export function ClientsTableSkeleton({ rows = 5 }) {
  return (
    <div className="divide-y divide-slate-200/80 dark:divide-slate-800" aria-busy="true" aria-label="Loading clients">
      {Array.from({ length: rows }).map((_, idx) => (
        <div key={idx} className="px-5 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Block className="w-9 h-9 rounded-[10px] shrink-0" />
            <div className="space-y-1.5">
              <Block className="h-3.5 w-32" />
              <Block className="h-3 w-40" />
            </div>
          </div>
          <Block className="h-3.5 w-28 hidden sm:block" />
          <Block className="h-3.5 w-24 hidden md:block" />
          <Block className="h-3.5 w-20 hidden lg:block" />
          <div className="flex items-center gap-2">
            <Block className="h-8 w-14 rounded-[8px]" />
            <Block className="h-8 w-16 rounded-[8px]" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function InvoicePreviewSkeleton() {
  return (
    <div className="max-w-5xl mx-auto space-y-6" aria-busy="true" aria-label="Loading invoice preview">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <Block className="h-7 w-44" />
          <Block className="h-4 w-36" />
        </div>
        <div className="flex items-center gap-2.5">
          <Block className="h-10 w-28 rounded-[10px]" />
          <Block className="h-10 w-36 rounded-[10px]" />
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-10 space-y-8">
        <div className="flex flex-col sm:flex-row justify-between gap-6 pb-8 border-b border-slate-200/80 dark:border-slate-800">
          <div className="space-y-2.5">
            <Block className="h-12 w-28" />
            <Block className="h-5 w-40" />
            <Block className="h-3.5 w-52" />
          </div>
          <div className="space-y-2 sm:items-end flex flex-col">
            <Block className="h-7 w-24" />
            <Block className="h-4 w-28" />
            <Block className="h-3.5 w-36" />
            <Block className="h-3.5 w-36" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Block className="h-3 w-16" />
            <Block className="h-5 w-36" />
            <Block className="h-3.5 w-48" />
          </div>
          <div className="space-y-2 sm:items-end flex flex-col">
            <Block className="h-3 w-24" />
            <Block className="h-4 w-28" />
          </div>
        </div>

        <div className="space-y-3">
          <Block className="h-8 w-full" />
          <Block className="h-10 w-full" />
          <Block className="h-10 w-full" />
          <Block className="h-10 w-full" />
        </div>

        <div className="flex justify-end">
          <div className="w-full sm:w-72 space-y-2">
            <Block className="h-4 w-full" />
            <Block className="h-4 w-full" />
            <Block className="h-10 w-full rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function BusinessProfileSkeleton() {
  return (
    <div className="space-y-8" aria-busy="true" aria-label="Loading business profile">
      <div className="space-y-2">
        <Block className="h-8 w-56" />
        <Block className="h-4 w-80" />
      </div>

      {[0, 1].map((card) => (
        <div
          key={card}
          className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 space-y-6"
        >
          <Block className="h-6 w-48" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Block className="h-3.5 w-28" />
              <Block className="h-10 w-full rounded-[10px]" />
            </div>
            <div className="space-y-2">
              <Block className="h-3.5 w-28" />
              <Block className="h-10 w-full rounded-[10px]" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Block className="h-3.5 w-24" />
              <Block className="h-20 w-full rounded-[10px]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function CreateInvoiceSkeleton() {
  return (
    <div className="space-y-8" aria-busy="true" aria-label="Loading invoice editor">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-2">
          <Block className="h-8 w-52" />
          <Block className="h-4 w-72" />
        </div>
        <div className="flex gap-3">
          <Block className="h-10 w-28 rounded-xl" />
          <Block className="h-10 w-36 rounded-xl" />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4">
            <Block className="h-6 w-40" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Block className="h-10 w-full rounded-[10px]" />
              <Block className="h-10 w-full rounded-[10px]" />
              <Block className="h-10 w-full rounded-[10px]" />
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4">
            <Block className="h-6 w-36" />
            <Block className="h-12 w-full rounded-xl" />
            <Block className="h-12 w-full rounded-xl" />
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4 h-fit">
          <Block className="h-6 w-36" />
          <Block className="h-4 w-full" />
          <Block className="h-4 w-full" />
          <Block className="h-10 w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export function SettingsSkeleton() {
  return (
    <div className="space-y-6 max-w-5xl" aria-busy="true" aria-label="Loading settings">
      <div className="space-y-2">
        <Block className="h-8 w-40" />
        <Block className="h-4 w-64" />
      </div>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4"
        >
          <Block className="h-5 w-36" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Block className="h-10 w-full rounded-[10px]" />
            <Block className="h-10 w-full rounded-[10px]" />
          </div>
        </div>
      ))}
    </div>
  );
}
