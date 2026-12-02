export const PLAN_LIST = [
  {
    id: "starter",
    name: "Starter",
    monthlyPrice: 0,
    annualPrice: 0,
    maxInvoicesPerMonth: 5,
    summary: "For freelancers sending a few invoices each month.",
    badgeClass:
      "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
    features: {
      aiDrafting: true,
      customBranding: false,
      taxIds: false,
      sharedWorkspace: false,
    },
    highlights: [
      "5 AI-generated invoices / month",
      "Natural-language draft editor",
      "Clean PDF & print preview",
      "USD & EUR currency support",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    monthlyPrice: 29,
    annualPrice: 24,
    maxInvoicesPerMonth: Infinity,
    summary: "For active freelancers and studios billing weekly.",
    featured: true,
    badgeClass:
      "bg-blue-50 text-[#1D4ED8] border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800",
    features: {
      aiDrafting: true,
      customBranding: true,
      taxIds: true,
      sharedWorkspace: false,
    },
    highlights: [
      "Unlimited AI invoice drafts",
      "Saved business profile & logo",
      "EIN & VAT tax fields",
      "Priority email support",
    ],
  },
  {
    id: "business",
    name: "Business",
    monthlyPrice: 79,
    annualPrice: 64,
    maxInvoicesPerMonth: Infinity,
    summary: "For small teams managing shared client billing.",
    badgeClass:
      "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800",
    features: {
      aiDrafting: true,
      customBranding: true,
      taxIds: true,
      sharedWorkspace: true,
    },
    highlights: [
      "Everything in Professional",
      "Shared team workspace",
      "Custom payment terms & defaults",
      "Dedicated onboarding",
    ],
  },
];

export function getPlanConfig(planId) {
  const key = String(planId || "starter").toLowerCase();
  return PLAN_LIST.find((p) => p.id === key) || PLAN_LIST[0];
}
