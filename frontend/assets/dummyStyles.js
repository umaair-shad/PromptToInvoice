// src/assets/dummyStyles.js
export const aiInvoiceModalStyles = {
  overlay: "fixed inset-0 !mt-0 z-[70] flex items-center justify-center p-4",
  backdrop: "fixed inset-0 bg-slate-950/60 backdrop-blur-xs",
  modal: "relative max-w-3xl w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-6 z-10",
  title: "inline-flex items-center gap-2 py-2 pb-4 text-slate-900 dark:text-white transition-all duration-200 font-semibold group",
  description: "text-sm text-slate-500 dark:text-slate-400 mt-1",
  closeButton: "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200",
  label: "block text-xs font-medium text-slate-600 dark:text-slate-300 mb-2",
  textarea: "w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 px-3.5 py-2.5 text-sm resize-vertical focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB]",
  error: "mt-3 text-sm text-rose-600 dark:text-rose-400",
  actions: "mt-4 flex justify-end gap-3",
  cancelButton: "px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800",
  generateButton: "px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold disabled:opacity-60"
};

// src/assets/dummyStyles.js
export const businessProfileStyles = {
  // Layout
  pageContainer: "space-y-8 font-sans",

  // Header
  headerContainer: "text-center lg:text-left",
  headerTitle: "text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white tracking-[-0.02em]",
  headerSubtitle: "mt-2 text-lg text-slate-500 dark:text-slate-400 max-w-3xl",

  // Cards/Sections
  cardContainer: "bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm",
  cardHeaderContainer: "flex items-center gap-3 mb-6",
  cardIconContainer: "p-2 rounded-lg",
  cardTitle: "text-xl whitespace-nowrap font-semibold text-slate-900 dark:text-white",

  // Grid
  gridCols1: "grid grid-cols-1 gap-6",
  gridCols2: "grid grid-cols-1 md:grid-cols-2 gap-6",
  gridCols2Lg: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8",
  gridColSpan2: "md:col-span-2",

  // Form Elements
  label: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5",
  input: "w-full rounded-[10px] border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-colors duration-150",
  textarea: "w-full rounded-[10px] border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-colors duration-150",

  // Upload Areas
  uploadArea: "border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-[14px] p-6 transition-colors duration-150 hover:border-[#2563EB]/50 group",
  uploadIconContainer: "w-16 h-16 mx-auto rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400",
  uploadSmallIconContainer: "w-12 h-12 mx-auto rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400",
  uploadTextTitle: "text-sm font-medium text-slate-900 dark:text-white",
  uploadTextSubtitle: "text-xs text-slate-500 dark:text-slate-400 mt-1",

  // Image Previews
  imagePreviewContainer: "text-center space-y-4",
  logoPreview: "w-40 h-32 mx-auto rounded-xl overflow-hidden flex items-center justify-center bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800",
  stampPreview: "w-32 h-24 mx-auto rounded-xl overflow-hidden flex items-center justify-center bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800",
  signaturePreview: "w-32 h-20 mx-auto rounded-xl overflow-hidden flex items-center justify-center bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800",

  // Buttons
  buttonGroup: "flex flex-wrap gap-2 justify-center sm:gap-3 md:gap-4",
  changeButton: "inline-flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 md:px-5 md:py-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/60 transition-all duration-200 cursor-pointer font-medium text-sm sm:text-base",

  removeButton: "inline-flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 md:px-5 md:py-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/50 transition-all duration-200 font-medium text-sm sm:text-base",


  // Tax Section
  taxContainer: "bg-slate-50 dark:bg-slate-800/50 rounded-[14px] p-6 border border-slate-200/80 dark:border-slate-800",
  taxInput: "w-32 rounded-[10px] border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 font-medium text-center",
  taxHelpText: "text-xs text-slate-500 dark:text-slate-400 mt-3",

  // Action Buttons
  actionContainer: "bg-white dark:bg-slate-900 rounded-[16px] p-6 border border-slate-200/80 dark:border-slate-800",
  actionInnerContainer: "flex flex-col sm:flex-row items-center justify-between gap-4",
  actionButtonGroup: "flex flex-wrap items-center gap-2 sm:gap-3 justify-center sm:justify-start",
  saveButton: "inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] text-white font-semibold text-sm sm:text-base hover:bg-[#1D4ED8] transition-colors duration-200 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed",
  resetButton: "inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors duration-200 font-medium text-sm sm:text-base",

  // Animation
  hoverScale: "group-hover:scale-105 transition-transform duration-300"
};

// Icon colors for different sections
export const iconColors = {
  business: "bg-blue-100 text-blue-600",
  branding: "bg-indigo-100 text-indigo-600",
  assets: "bg-purple-100 text-purple-600"
};

// For any custom styles that don't fit the pattern
export const customStyles = {
  inputPlaceholder: "text-gray-500",
  taxPercentage: "text-2xl font-bold text-gray-600"
};

// src/assets/dummyStyles.js (add these to the existing export)
export const aiReminderModalStyles = {
  overlay: "fixed inset-0 z-50 flex items-center justify-center p-4",
  backdrop: "absolute inset-0 bg-black opacity-30",
  modal: "relative max-w-2xl w-full bg-white rounded-2xl shadow-lg p-6 z-10",
  title: "text-lg font-semibold",
  description: "text-sm text-gray-500 mt-1",
  closeButton: "text-gray-400 hover:text-gray-600",
  label: "block text-sm font-medium text-gray-700",
  textarea: "mt-1 w-full text-gray-500 rounded-md border border-gray-200 px-3 py-2 text-sm",
  error: "mt-3 text-sm text-rose-600",
  previewHeader: "text-sm font-medium",
  previewHelper: "text-xs text-gray-500",
  previewBox: "mt-2 bg-gray-50 rounded-md p-3 min-h-[120px] text-sm whitespace-pre-wrap",
  previewPlaceholder: "text-gray-400",
  previewPlaceholderHighlight: "font-medium",
  actions: "mt-4 flex items-center justify-end gap-3",
  resetButton: "px-3 py-2 rounded-md border text-sm",
  copyButton: "px-3 py-2 rounded-md border text-sm",
  copyButtonEnabled: "bg-white hover:bg-gray-50",
  copyButtonDisabled: "opacity-50 cursor-not-allowed",
  generateButton: "px-4 py-2 rounded-md bg-indigo-600 text-white text-sm"
};

// Add to src/assets/dummyStyles.js (after the existing styles)

export const createInvoiceStyles = {
  // Layout
  pageContainer: "space-y-8 font-sans",
  mainGrid: "grid lg:grid-cols-3 gap-8",
  leftColumn: "lg:col-span-2 space-y-8",
  rightColumn: "space-y-8",

  // Header
  headerContainer: "flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4",
  headerTitle: "text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white tracking-[-0.02em]",
  headerSubtitle: "mt-2 text-lg text-slate-500 dark:text-slate-400 max-w-3xl",
  headerButtonContainer: "flex items-center gap-3",

  // Cards/Sections
  cardContainer: "bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-6 md:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm w-full",
  cardSmallContainer: "bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm w-full",

  cardHeaderContainer: "flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 mb-4 sm:mb-6",


  cardHeaderWithButton: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 sm:mb-6",

  cardHeaderLeft: "flex items-center gap-2 sm:gap-3",

  cardIconContainer: "p-2 rounded-lg w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 flex items-center justify-center",

  cardTitle: "text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white",

  cardSubtitle: "text-lg sm:text-xl font-semibold text-slate-900 dark:text-white mb-3 sm:mb-4",



  // Grid
  gridCols1: "grid grid-cols-1  gap-6",
  gridCols2: "grid grid-cols-1 md:grid-cols-2 gap-6",
  gridCols3: "grid grid-cols-1 md:grid-cols-3 gap-6",
  currencyStatusGrid: "grid grid-cols-1 md:grid-cols-2 gap-6",
  gridCols2Lg: "grid grid-cols-1 lg:grid-cols-2 gap-8",
  gridColSpan2: "md:col-span-2 ",

  // Form Elements
  label: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5",
  labelWithMargin: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5",
  input: "w-full rounded-[10px] border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-colors duration-150",
  inputMedium: "w-full rounded-[10px] border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-colors duration-150 font-medium",
  inputCenter: "w-full rounded-[10px] border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-colors duration-150 text-center font-medium",
  textarea: "w-full rounded-[10px] border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-colors duration-150",
  inputSmall: "w-full rounded-xl border text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 px-4 py-3 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-colors duration-150 text-sm",

  // Buttons
  previewButton: "inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors duration-200 font-medium shadow-sm",
  saveButton: "inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] text-white font-semibold hover:bg-[#1D4ED8] transition-colors duration-200 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed",
  saveProfileButton: "inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/60 transition-all duration-200 text-sm font-medium",
  addItemButton: "inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-600 hover:text-slate-800 dark:hover:text-white transition-all duration-200 font-medium w-full justify-center group",

  // Currency & Status
  currencyContainer: "flex gap-3",
  currencyButton: "flex items-center gap-3 px-4 py-3 min-h-[68px] rounded-xl border-2 transition-all duration-200 flex-1",
  currencyButtonActive1: "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 shadow-sm",
  currencyButtonActive2: "border-blue-500 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 shadow-sm",
  currencyButtonInactive: "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600",
  statusContainer: "flex flex-wrap items-center gap-2.5 min-h-[68px]",
  statusButton: "relative overflow-hidden rounded-full transition-all duration-150 ease-out focus:outline-none",
  statusButtonActive: "opacity-100",
  statusButtonInactive: "opacity-90 hover:opacity-100",
  statusDropdown: "mt-2 sm:hidden w-full px-3 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200",
  currencyBadge: "text-sm text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-lg",

  // Desktop header (lg+)
  itemsTableHeader:
    "hidden lg:grid lg:grid-cols-12 gap-4 mb-4 px-2 text-sm font-medium text-slate-600 dark:text-slate-300 items-center min-w-0",

  // Row: mobile-first grid; becomes 12 cols at sm and above
  itemsTableRow:
    "grid grid-cols-6 sm:grid-cols-12 lg:grid-cols-12 gap-4 items-center group hover:bg-slate-50 dark:hover:bg-slate-800/40 p-3 rounded-xl transition-all duration-200 min-w-0",

  // Description input: truncate text on lg to avoid overflow
  itemsInput:
    "rounded-[10px] border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all duration-200 w-full min-w-0 overflow-hidden truncate text-sm sm:text-base",

  // Numeric inputs baseline styling (we keep them as text with inputMode for numeric keyboard)
  itemsNumberInput:
    "rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-3 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all duration-200 text-right w-full min-w-0 overflow-x-auto whitespace-nowrap text-sm sm:text-base",

  // Total: allow wrapping at break points (we add zero-width-space after commas to permit wraps)
  itemsTotal:
    "text-center font-medium text-slate-900 dark:text-white flex items-center justify-center min-w-0 max-w-full break-words text-left text-sm sm:text-base",

  // Remove button: visible & tap-friendly
  itemsRemoveButton:
    "flex items-center justify-center p-2 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-all duration-200 focus:outline-none",

  // per-field label: shown below lg (stacked labels)
  itemsFieldLabel: "block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1",


  itemsListWrapper: "space-y-4",

  itemRow: "min-w-0",

  itemColDescription:
    "col-span-6 sm:col-span-6 md:col-span-6 lg:col-span-3 min-w-0",

  itemColQuantity:
    "col-span-6 sm:col-span-2 md:col-span-2 lg:col-span-2 min-w-0",

  itemColUnitPrice:
    "col-span-6 sm:col-span-2 md:col-span-2 lg:col-span-3 min-w-0",

  itemColTotal:
    "col-span-6 sm:col-span-1 md:col-span-1 lg:col-span-3 min-w-0",

  itemColRemove:
    "col-span-6 sm:col-span-1 md:col-span-1 lg:col-span-1 flex justify-center min-w-0",

  // Upload Areas
  uploadArea: "border-4 border-dashed border-[#D8DED9] rounded-[14px] p-6 transition-colors duration-150 hover:border-[#1D4ED8]/40 group",
  uploadSmallArea: "border-4 border-dashed border-[#D8DED9] rounded-[14px] p-6 transition-colors duration-150 hover:border-[#1D4ED8]/40 group",
  imagePreviewContainer: "text-center space-y-4",
  logoPreview: "w-32 h-24 lg:w-28 lg:h-20  mx-auto  rounded-xl overflow-hidden flex items-center  justify-center ",
  stampPreview: "w-24 h-20 mx-auto  rounded-xl overflow-hidden flex items-center justify-center bg-white",
  signaturePreview: "w-24 h-16 mx-auto  rounded-xl overflow-hidden flex items-center justify-center bg-white",
  buttonGroup: "flex lg:flex-col xl:flex-row  gap-2 justify-center",
  changeButton: "inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 transition-all duration-200 cursor-pointer text-sm font-medium",
  removeButton: "inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 transition-all duration-200 text-sm font-medium",
  uploadIconContainer: "w-12 h-12 mx-auto rounded-full bg-gray-100 flex items-center justify-center text-gray-400",
  uploadSmallIconContainer: "w-10 h-10 mx-auto rounded-full bg-gray-100 flex items-center justify-center text-gray-400",
  uploadTextTitle: "text-sm font-medium text-gray-900",
  uploadTextSubtitle: "text-xs text-gray-500 mt-1",

  // Summary & Tax
  summaryRow: "flex items-center justify-between py-3 border-b border-slate-200 dark:border-slate-800",
  summaryLabel: "text-sm font-medium text-slate-600 dark:text-slate-400",
  summaryValue: "font-semibold text-slate-900 dark:text-white",
  taxRow: "flex items-center justify-between py-2",
  totalRow: "flex items-center justify-between py-3 border-t border-slate-200 dark:border-slate-800",
  totalLabel: "text-lg font-bold text-slate-900 dark:text-white",
  totalValue: "text-lg font-bold text-slate-900 dark:text-white",

  // Animation
  hoverScale: "group-hover:scale-105 transition-transform duration-300",
  iconHover: "group-hover:scale-110 transition-transform"
};

// Icon colors for different sections
export const createInvoiceIconColors = {
  invoice: "bg-blue-100 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400",
  billFrom: "bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400",
  billTo: "bg-purple-100 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400",
  items: "bg-amber-100 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400"
};

// For any custom styles that don't fit the pattern
export const createInvoiceCustomStyles = {
  inputPlaceholder: "text-gray-500",
  currencySymbol: "text-lg font-semibold"
};

// src/assets/dummyStyles.js (add these to the existing export)
export const appShellStyles = {
  root: "min-h-screen bg-[#F4F6F9] dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-200",
  layout: "lg:flex min-h-screen",
  sidebar: "hidden lg:flex lg:flex-col bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800 transition-[width] duration-200 ease-out",
  sidebarCollapsed: "lg:w-[72px]",
  sidebarExpanded: "lg:w-[240px]",
  sidebarGradient: "hidden",
  sidebarContainer: "pb-4 h-full flex flex-col relative z-10 overflow-y-auto",
  logoContainer: "mb-8 flex items-center h-10 px-1",
  logoContainerCollapsed: "justify-center px-0",
  logoLink: "inline-flex items-center gap-2.5 min-w-0",
  logoImage: "h-9 w-9 object-contain rounded-xl shrink-0",
  logoTextContainer: "min-w-0",
  logoText: "font-bold text-[17px] tracking-[-0.02em] text-slate-900 dark:text-white",
  logoUnderline: "hidden",
  collapseButton: "ml-auto p-2 rounded-[10px] border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-colors duration-150",
  nav: "space-y-1",
  sidebarLink: "group relative flex items-center gap-3 px-3.5 h-10 rounded-[10px] text-[13px] font-medium transition-colors duration-150 overflow-hidden whitespace-nowrap",
  sidebarLinkCollapsed: "px-3.5",
  sidebarLinkActive: "bg-[#EFF6FF] dark:bg-blue-950/70 text-[#1D4ED8] dark:text-blue-300 font-semibold",
  sidebarLinkInactive: "text-slate-600 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/80",
  sidebarIcon: "shrink-0 transition-colors duration-150",
  sidebarIconActive: "text-[#1D4ED8] dark:text-blue-300",
  sidebarIconInactive: "text-slate-400 dark:text-slate-300 group-hover:text-slate-700 dark:group-hover:text-white",
  sidebarText: "truncate transition-all duration-200",
  sidebarActiveIndicator: "hidden",
  userSection: "mt-auto pt-4 px-3 border-t border-slate-200/80 dark:border-slate-800",
  userDivider: "",
  userDividerCollapsed: "",
  userDividerExpanded: "",
  logoutButton: "w-full flex items-center gap-3 px-3 h-10 rounded-[10px] text-[13px] font-medium text-[#DC2626] dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors duration-150",
  logoutIcon: "w-[18px] h-[18px] shrink-0",
  collapseSection: "hidden",
  collapseButtonInner: "",
  collapseButtonCollapsed: "",
  mobileOverlay: "lg:hidden fixed inset-0 z-[60]",
  mobileBackdrop: "absolute inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity duration-200",
  mobileSidebar: "absolute inset-y-0 left-0 w-[280px] bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-4 overflow-auto shadow-2xl",
  mobileHeader: "mb-6 flex items-center justify-between px-1",
  mobileLogoLink: "inline-flex items-center gap-2.5",
  mobileLogoImage: "h-9 w-9 object-contain rounded-xl",
  mobileLogoText: "font-bold text-[17px] tracking-[-0.02em] text-slate-900 dark:text-white",
  mobileCloseButton: "p-2 rounded-[10px] border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-150",
  mobileCloseIcon: "w-5 h-5 text-slate-500 dark:text-slate-300",
  mobileNav: "space-y-1",
  mobileNavLink: "flex items-center gap-3 px-3 h-10 rounded-[10px] text-[13px] font-medium transition-colors duration-150",
  mobileNavLinkActive: "bg-[#EFF6FF] dark:bg-blue-950/70 text-[#1D4ED8] dark:text-blue-300 font-semibold",
  mobileNavLinkInactive: "text-slate-600 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800",
  mobileLogoutSection: "mt-6 pt-4 border-t border-slate-200 dark:border-slate-800",
  mobileLogoutButton: "w-full flex items-center gap-3 px-3 h-10 rounded-[10px] text-[13px] font-medium text-[#DC2626] dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors duration-150",
  header: "flex flex-col sm:flex-row sm:items-center justify-between px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800 sticky top-0 z-20 transition-shadow duration-150 min-h-[64px]",
  headerScrolled: "shadow-[0_8px_24px_-18px_rgb(6_10_8/0.35)]",
  headerNotScrolled: "",
  headerTopSection: "flex items-center justify-between sm:justify-start w-full sm:w-auto py-3 sm:py-0",
  headerContent: "flex items-center gap-3 min-w-0",
  mobileMenuButton: "lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[10px] border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-150",
  mobileMenuIcon: "w-5 h-5 text-slate-700 dark:text-slate-200",
  desktopCollapseButton: "hidden lg:flex items-center justify-center w-9 h-9 rounded-[10px] border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-colors duration-150",
  welcomeContainer: "flex flex-col min-w-0",
  welcomeTitle: "text-[15px] sm:text-base font-semibold text-slate-900 dark:text-white tracking-[-0.01em] truncate",
  welcomeName: "text-[#1D4ED8] dark:text-blue-400",
  welcomeSubtitle: "text-xs text-slate-500 dark:text-slate-400 mt-0.5 hidden sm:block",
  mobileUserAvatar: "lg:hidden flex items-center gap-2",
  mobileAvatar: "w-8 h-8 rounded-[10px] bg-[#EFF6FF] dark:bg-blue-950/60 flex items-center justify-center text-[#1D4ED8] dark:text-blue-400 text-xs font-bold",
  headerActions: "flex items-center justify-between sm:justify-end gap-3 pb-3 sm:pb-0 border-t border-slate-200/80 dark:border-slate-800 sm:border-t-0 pt-3 sm:pt-0",
  ctaButton: "inline-flex items-center justify-center gap-2 px-4 h-9 rounded-xl bg-[#2563EB] text-white text-[13px] font-semibold hover:bg-[#1D4ED8] transition-colors duration-150 shadow-sm",
  ctaIcon: "w-4 h-4",
  ctaArrow: "hidden",
  userSectionDesktop: "hidden lg:flex items-center gap-3 pl-3 border-l border-slate-200/80 dark:border-slate-800",
  userInfo: "text-right",
  userName: "text-[13px] font-semibold text-slate-900 dark:text-white",
  userEmail: "text-[11px] text-slate-500 dark:text-slate-400",
  userAvatarContainer: "relative",
  userAvatar: "w-9 h-9 rounded-[10px] bg-[#EFF6FF] dark:bg-blue-950/70 flex items-center justify-center text-[#1D4ED8] dark:text-blue-400 text-xs font-bold cursor-default",
  userAvatarBorder: "hidden",
  userStatus: "hidden",
  main: "p-4 sm:p-6 lg:p-8",
  mainContainer: "max-w-[1400px] mx-auto",
};

// Add to src/assets/dummyStyles.js (after the existing styles)

export const dashboardStyles = {
  pageContainer: "space-y-6",
  headerContainer: "flex flex-col gap-1",
  headerTitle: "text-[24px] sm:text-[28px] font-bold tracking-[-0.03em] text-slate-900 dark:text-white",
  headerSubtitle: "text-sm text-slate-500 dark:text-slate-400",
  kpiGrid: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4",
  mainGrid: "grid grid-cols-1 xl:grid-cols-[280px_minmax(0,1fr)] gap-4",
  sidebarColumn: "space-y-4",
  contentColumn: "min-w-0",
  cardContainer: "bg-white dark:bg-slate-900 rounded-[16px] border border-slate-200/80 dark:border-slate-800",
  cardContainerOverflow: "bg-white dark:bg-slate-900 rounded-[16px] border border-slate-200/80 dark:border-slate-800 overflow-hidden",
  quickStatsCard: "bg-[#0F172A] dark:bg-slate-900 dark:border dark:border-slate-800 rounded-[16px] p-5 text-white",
  quickStatsTitle: "text-[13px] font-semibold text-white/90 mb-4",
  quickStatsRow: "flex justify-between items-center py-1.5 text-[13px]",
  quickStatsLabel: "text-white/65",
  quickStatsValue: "font-semibold text-white admin-num",
  quickActionsContainer: "space-y-1",
  quickActionButton: "w-full flex items-center gap-3 px-3 h-11 rounded-[10px] text-[13px] font-medium transition-colors duration-150",
  quickActionIconContainer: "w-8 h-8 rounded-[8px] flex items-center justify-center shrink-0",
  quickActionText: "font-medium",
  quickActionBlue: "text-[#1D4ED8] dark:text-blue-400 hover:bg-[#EFF6FF] dark:hover:bg-blue-950/50",
  quickActionGray: "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800",
  tableHeader: "px-5 py-4 border-b border-slate-200/80 dark:border-slate-800",
  tableHeaderContent: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3",
  tableTitle: "text-[14px] font-semibold text-slate-900 dark:text-white",
  tableSubtitle: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
  tableActionButton: "inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1D4ED8] dark:text-blue-400 hover:text-[#1E40AF] dark:hover:text-blue-300 transition-colors duration-150",
  tableContainer: "overflow-x-auto",
  table: "w-full min-w-[640px]",
  tableHead: "bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200/80 dark:border-slate-800",
  tableHeaderCell: "px-5 py-3 text-left text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-[0.05em]",
  tableHeaderCellRight: "px-5 py-3 text-right text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-[0.05em]",
  tableBody: "divide-y divide-slate-200/80 dark:divide-slate-800",
  tableRow: "hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors duration-150 cursor-pointer group",
  tableCell: "px-5 py-3.5",
  clientAvatar: "w-9 h-9 rounded-[10px] bg-[#EFF6FF] dark:bg-blue-950/70 flex items-center justify-center text-[#1D4ED8] dark:text-blue-400 font-semibold text-[13px] shrink-0",
  clientInfo: "text-[13px] font-medium text-slate-900 dark:text-white group-hover:text-[#1D4ED8] dark:group-hover:text-blue-400 transition-colors duration-150",
  clientSubInfo: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
  amountCell: "text-[13px] font-semibold text-slate-900 dark:text-white admin-num",
  dateCell: "text-[13px] text-slate-500 dark:text-slate-400 admin-num",
  actionButton: "inline-flex items-center gap-1.5 px-3 h-8 text-[12px] font-medium text-slate-600 dark:text-slate-300 hover:text-[#1D4ED8] dark:hover:text-blue-400 hover:bg-[#EFF6FF] dark:hover:bg-blue-950/50 rounded-[8px] transition-colors duration-150",
  emptyState: "px-6 py-14 text-center",
  emptyStateIcon: "w-12 h-12 mx-auto text-slate-300 dark:text-slate-600",
  emptyStateText: "text-slate-500 dark:text-slate-400 space-y-3 mt-4",
  emptyStateMessage: "font-medium text-[14px] text-slate-700 dark:text-slate-200",
  emptyStateAction: "inline-flex items-center text-[13px] font-medium text-[#1D4ED8] dark:text-blue-400 hover:text-[#1E40AF]",
  quickActionIconBlue: "bg-[#EFF6FF] dark:bg-blue-950/70 text-[#1D4ED8] dark:text-blue-400",
  quickActionIconGray: "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300",
};

// Add to src/assets/dummyStyles.js (after the existing styles)

export const invoicesStyles = {
  pageContainer: "space-y-6",
  headerContainer: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
  headerTitle: "text-[24px] sm:text-[28px] font-bold tracking-[-0.03em] text-slate-900 dark:text-white",
  headerSubtitle: "text-sm text-slate-500 dark:text-slate-400 mt-1",
  headerActions: "flex items-center gap-2",
  aiButton: "inline-flex items-center justify-center gap-2 px-4 h-10 rounded-[10px] border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-[13px] font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-150",
  createButton: "inline-flex items-center justify-center gap-2 px-4 h-10 rounded-[10px] bg-[#2563EB] text-white text-[13px] font-semibold hover:bg-[#1D4ED8] transition-colors duration-150 shadow-sm",
  statsGrid: "grid grid-cols-2 xl:grid-cols-4 gap-4",
  statCard: "bg-white dark:bg-slate-900 rounded-[16px] p-5 border border-slate-200/80 dark:border-slate-800",
  statValue: "text-[26px] font-bold tracking-[-0.02em] text-slate-900 dark:text-white admin-num",
  statLabel: "text-[11px] font-semibold uppercase tracking-[0.05em] text-slate-500 dark:text-slate-400 mt-1.5",
  filtersCard: "bg-white dark:bg-slate-900 rounded-[16px] p-5 border border-slate-200/80 dark:border-slate-800",
  filtersHeader: "flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 mb-5",
  filtersHeaderLeft: "flex items-center gap-3",
  filtersIconContainer: "w-9 h-9 rounded-[10px] bg-[#EFF6FF] dark:bg-blue-950/70 text-[#1D4ED8] dark:text-blue-400 flex items-center justify-center",
  filtersTitle: "text-[14px] font-semibold text-slate-900 dark:text-white",
  filtersCount: "text-xs text-slate-500 dark:text-slate-400",
  filtersCountNumber: "font-semibold text-slate-900 dark:text-white admin-num",
  filtersGrid: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4",
  searchContainer: "xl:col-span-2",
  filterLabel: "block text-[11px] font-semibold uppercase tracking-[0.05em] text-slate-500 dark:text-slate-400 mb-1.5",
  searchInputContainer: "relative",
  searchIcon: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400",
  searchInput: "w-full h-11 rounded-[10px] border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 pl-10 pr-4 text-[13px] text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-colors duration-150",
  selectInput: "w-full h-11 rounded-[10px] border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 text-[13px] text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-colors duration-150",
  dateRangeContainer: "xl:col-span-2",
  dateRangeFlex: "flex flex-col sm:flex-row sm:items-center gap-2",
  dateInput: "w-full sm:flex-1 h-11 rounded-[10px] border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 text-[13px] text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-colors duration-150",
  dateSeparator: "flex items-center justify-center shrink-0",
  dateSeparatorText: "text-slate-400 text-xs",
  filtersFooter: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-5 pt-5 border-t border-slate-200/80 dark:border-slate-800",
  perPageContainer: "flex items-center gap-2",
  perPageLabel: "text-xs text-slate-500 dark:text-slate-400",
  perPageSelect: "h-9 rounded-[8px] border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2 text-[13px] text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB]",
  resetButton: "inline-flex items-center gap-2 px-3 h-9 rounded-[8px] border border-slate-200 dark:border-slate-700 text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors duration-150",
  tableCard: "bg-white dark:bg-slate-900 rounded-[16px] border border-slate-200/80 dark:border-slate-800 overflow-hidden",
  tableHeader: "px-5 py-4 border-b border-slate-200/80 dark:border-slate-800",
  tableHeaderContent: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2",
  tableTitle: "text-[14px] font-semibold text-slate-900 dark:text-white",
  tableSubtitle: "text-xs text-slate-500 dark:text-slate-400",
  tableSubtitleBold: "font-semibold text-slate-900 dark:text-white admin-num",
  tableContainer: "overflow-x-auto",
  table: "w-full min-w-[860px]",
  tableHead: "bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200/80 dark:border-slate-800",
  tableHeaderCell: "px-5 py-3 text-left text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-[0.05em] cursor-pointer hover:text-slate-800 dark:hover:text-slate-200 transition-colors duration-150 select-none",
  tableHeaderCellRight: "px-5 py-3 text-right text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-[0.05em]",
  tableHeaderInner: "inline-flex items-center gap-1.5",
  tableBody: "divide-y divide-slate-200/80 dark:divide-slate-800",
  tableRow: "hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors duration-150 group",
  clientCell: "px-5 py-3.5",
  clientContainer: "flex items-center gap-3 min-w-0",
  clientAvatar: "w-9 h-9 rounded-[10px] bg-[#EFF6FF] dark:bg-blue-950/70 flex items-center justify-center text-[#1D4ED8] dark:text-blue-400 font-semibold text-[13px] shrink-0",
  clientInfo: "text-[13px] font-medium text-slate-900 dark:text-white truncate",
  clientId: "text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 admin-num",
  clientEmail: "text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate hidden lg:block",
  amountCell: "px-5 py-3.5 text-[13px] font-semibold text-slate-900 dark:text-white admin-num",
  statusCell: "px-5 py-3.5",
  dateCell: "px-5 py-3.5 text-[13px] text-slate-500 dark:text-slate-400 admin-num whitespace-nowrap",
  actionsCell: "px-5 py-3.5 text-right",
  actionsContainer: "flex items-center justify-end gap-1",
  viewButton: "inline-flex items-center gap-1.5 px-3 h-8 text-[12px] font-medium text-slate-600 dark:text-slate-300 hover:text-[#1D4ED8] dark:hover:text-blue-400 hover:bg-[#EFF6FF] dark:hover:bg-blue-950/50 rounded-[8px] transition-colors duration-150",
  sendButton: "inline-flex items-center gap-1.5 px-3 h-8 text-[12px] font-medium text-[#1D4ED8] dark:text-blue-400 hover:bg-[#EFF6FF] dark:hover:bg-blue-950/50 rounded-[8px] transition-colors duration-150",
  buttonIcon: "w-3.5 h-3.5",
  emptyState: "px-6 py-14 text-center",
  emptyStateIconContainer: "w-12 h-12 mx-auto bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center",
  emptyStateIcon: "w-6 h-6 text-slate-400",
  emptyStateText: "text-slate-500 dark:text-slate-400 space-y-2 mt-4",
  emptyStateTitle: "font-medium text-[14px] text-slate-700 dark:text-slate-200",
  emptyStateMessage: "text-[13px] max-w-md mx-auto",
  emptyStateAction: "inline-flex items-center text-[13px] font-medium text-[#1D4ED8] dark:text-blue-400 hover:text-[#1E40AF]",
  paginationContainer: "px-5 py-4 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-200/80 dark:border-slate-800",
  pagination: "flex flex-col sm:flex-row items-center justify-between gap-3",
  paginationText: "text-xs text-slate-500 dark:text-slate-400",
  paginationControls: "flex items-center gap-2",
  paginationButton: "inline-flex items-center gap-1.5 px-3 h-9 rounded-[8px] border border-slate-200 dark:border-slate-700 text-[13px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150",
  paginationNumbers: "flex items-center gap-1",
  paginationNumber: "w-9 h-9 rounded-[8px] text-[13px] font-medium transition-colors duration-150",
  paginationNumberActive: "bg-[#2563EB] text-white",
  paginationNumberInactive: "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800",
};

// Add to src/assets/dummyStyles.js (after the existing styles)

export const featuresStyles = {
  // Section
  section: "relative py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden",

  // Background Elements
  backgroundBlob1: "absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob",
  backgroundBlob2: "absolute top-0 right-0 w-72 h-72 bg-emerald-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000",
  backgroundBlob3: "absolute -bottom-8 left-20 w-72 h-72 bg-amber-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000",

  // Container
  container: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",

  // Header
  headerContainer: "text-center max-w-3xl mx-auto mb-20",
  badge: "inline-flex items-center px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 mb-6",
  badgeDot: "hidden",
  badgeText: "text-sm font-medium text-slate-700",
  title: "text-2xl md:text-5xl lg:text-5xl xl:text-5xl font-bold text-[#0A0F0C] tracking-[-0.02em]",
  titleGradient: "bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent",
  subtitle: "mt-6 text-md md:text-xl lg:text-xl xl:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto",

  // Features Grid
  featuresGrid: "mt-16 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8 relative",

  // Feature Card
  featureCard: "group relative bg-white rounded-2xl p-8 border border-white/60 shadow-sm hover:shadow-2xl transition-all duration-500 ease-out hover:-translate-y-2 overflow-hidden",
  featureCardGradient: "absolute inset-0 bg-gradient-to-br from-blue-50/50 to-emerald-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
  featureCardBorder: "absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500 to-emerald-500 opacity-0 group-hover:opacity-5 transition-opacity duration-500",
  featureCardContent: "relative flex items-start gap-6",
  featureCardIconContainer: "flex-shrink-0 w-10 h-10 lg:w-8 lg:h-8 xl:w-10 xl:h-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 text-white shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300",
  featureCardTextContainer: "flex-1",
  featureCardTitle: "text-sm whitespace-nowrap md:text-lg lg:text-sm xl:text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300",
  featureCardDescription: "mt-3 text-sm text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300",
  featureCardCta: "mt-4 flex items-center text-blue-500 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300",
  featureCardCtaText: "text-sm font-medium",
  featureCardCtaIcon: "w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform duration-300",

  // Bottom CTA
  bottomCtaContainer: "mt-16 text-center",
  bottomCtaButton: "group inline-flex items-center px-7 py-3.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded-xl shadow-sm hover:shadow-md transition-all duration-200",
  bottomCtaButtonText: "Explore All Features",
  bottomCtaButtonIcon: "w-5 h-5 ml-2 transition-transform duration-200 group-hover:translate-x-0.5"
};

// src/assets/dummyStyles.js (add these to the existing export)
export const heroStyles = {
  // Section
  section: "relative min-h-screen pb-16 flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20",

  // Background Elements
  bgElement1: "absolute top-1/4 -left-10 w-72 h-72 rounded-full blur-3xl opacity-60 bg-gradient-to-r from-blue-200/40 to-cyan-300/40 animate-float-slow",
  bgElement2: "absolute bottom-1/4 -right-10 w-96 h-96 rounded-full blur-3xl opacity-50 bg-gradient-to-r from-violet-200/30 to-fuchsia-300/30 animate-float-medium",
  bgElement3: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-3xl opacity-20 bg-gradient-to-r from-emerald-200/20 to-teal-300/20",

  // Grid Pattern
  gridPattern: "absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.8)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]",

  // Container
  container: "relative max-w-7xl mx-auto px-6 py-24 lg:py-32",
  grid: "grid lg:grid-cols-2 gap-16 lg:gap-24 items-center",

  // Content Column
  content: "space-y-8 lg:space-y-10",
  contentInner: "space-y-6",

  // Badge
  badge: "inline-flex items-center px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100",
  badgeDot: "hidden",
  badgeText: "text-sm font-medium text-blue-700",

  // Heading
  heading: "text-4xl lg:text-6xl xl:text-7xl font-bold leading-tight tracking-tight",
  headingLine1: "bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent",
  headingLine2: "bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent",
  headingLine3: "text-gray-600",

  // Description
  description: "text-xl lg:text-2xl text-gray-600 leading-relaxed max-w-2xl",
  descriptionHighlight: "font-semibold text-gray-700",

  // CTA Buttons
  ctaContainer: "flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-6",
  primaryButton: "group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-blue-700 text-white font-semibold shadow-sm hover:bg-blue-800 hover:shadow-md transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300",
  primaryButtonOverlay: "hidden",
  primaryButtonText: "relative",
  primaryButtonIcon: "w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5",
  secondaryButton: "group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white border border-slate-300 text-slate-700 font-semibold shadow-sm hover:bg-slate-50 hover:border-slate-400 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-200",
  secondaryButtonIcon: "w-5 h-5 transition-transform duration-200 group-hover:translate-y-0.5",

  // Feature Highlights
  featuresGrid: "grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 pt-6 lg:pt-8",
  featureItem: "flex items-center gap-3 group",
  featureIcon: "w-12 h-12 rounded-xl bg-white border border-gray-200/60 flex items-center justify-center text-xl shadow-lg group-hover:scale-110 transition-transform duration-300",
  featureText: "",
  featureLabel: "font-semibold text-gray-900",
  featureDesc: "text-sm text-gray-600",

  demoColumn: "relative w-full",
  demoFloating1:
    "hidden sm:block absolute -top-6 -left-6 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br from-blue-100 to-cyan-100 blur-xl opacity-60 animate-float-slow pointer-events-none",
  demoFloating2:
    "hidden sm:block absolute -bottom-8 -right-8 w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 rounded-2xl bg-gradient-to-br from-violet-100 to-purple-100 blur-xl opacity-40 animate-float-medium pointer-events-none",
  demoContainer: "relative group w-full",

  // Main Demo Card
  demoCard:
    "bg-white rounded-2xl sm:rounded-3xl shadow-lg sm:shadow-2xl border border-gray-200/60 p-4 sm:p-6 md:p-8 transform transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-3xl w-full",
  cardHeader:
    "flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 sm:pb-6 border-b border-gray-200/60 gap-3",
  cardLogoContainer: "flex items-center gap-2 sm:gap-3",
  cardLogo:
    "w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xs sm:text-sm",
  cardClient: "flex flex-col",
  cardClientName: "font-bold text-gray-900 text-base sm:text-lg",
  cardClientGst: "text-xs sm:text-sm text-gray-500",
  cardInvoiceInfo: "text-right mt-3 sm:mt-0",
  cardInvoiceLabel: "text-xs font-semibold text-gray-500 uppercase tracking-wider",
  cardInvoiceNumber: "font-bold text-gray-900 text-base sm:text-lg",
  cardStatus:
    "text-xs sm:text-sm text-emerald-600 font-medium bg-emerald-50 px-2 py-1 rounded-full mt-1",

  // Invoice Items
  itemsContainer: "py-6 space-y-4",
  itemRow:
    "flex justify-between items-center group/item hover:bg-gray-50/50 p-2 sm:p-3 rounded-lg transition-colors duration-200",
  itemDot:
    "w-2 h-2 sm:w-2 sm:h-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 group-hover/item:scale-150 transition-transform duration-300",
  itemDescription: "text-gray-700 font-medium text-sm sm:text-base",
  itemAmount: "font-semibold text-gray-900 text-sm sm:text-base",

  // Calculation Breakdown
  calculationContainer: "space-y-3 pt-4 border-t border-gray-200/60",
  calculationRow: "flex justify-between text-sm sm:text-base",
  calculationLabel: "text-gray-600 text-sm sm:text-base",
  calculationValue: "font-medium text-gray-900 text-sm sm:text-base",
  totalRow:
    "flex justify-between text-lg sm:text-xl font-bold pt-3 border-t border-gray-200/60",
  totalLabel: "text-gray-900",
  totalValue:
    "bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent text-lg sm:text-xl font-bold",

  // Action Buttons
  actionButtons: "flex flex-col sm:flex-row gap-3 pt-6",
  previewButton:
    "flex-1 px-4 py-3 rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 group/btn text-sm sm:text-base",
  previewButtonText:
    "group-hover/btn:translate-x-1 transition-transform duration-200 inline-block",
  sendButton:
    "flex-1 px-4 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 group/btn text-sm sm:text-base",
  sendButtonText:
    "group-hover/btn:translate-x-1 transition-transform duration-200 inline-block",

  // AI Indicator
  aiIndicator:
    "absolute -bottom-6 left-1/2 -translate-x-1/2 xl:translate-y-8 lg:translate-y-8 md:translate-y-3 translate-y-13 bg-white rounded-2xl px-4 py-2 sm:px-4 sm:py-3 shadow-lg border border-gray-200/60 text-sm sm:text-base",
  aiIndicatorContent: "flex items-center gap-2 text-sm sm:text-base text-gray-600",
  aiIndicatorDot: "w-2 h-2 rounded-full bg-emerald-400 animate-pulse",
  aiIndicatorText: "font-medium text-gray-900 text-sm sm:text-base",

  // Decorative Accents
  cornerAccent1:
    "hidden sm:block absolute -top-2 -right-2 w-5 h-5 sm:w-6 sm:h-6 border-t-2 border-r-2 border-blue-500 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500",
  cornerAccent2:
    "hidden sm:block absolute -bottom-2 -left-2 w-5 h-5 sm:w-6 sm:h-6 border-b-2 border-l-2 border-indigo-500 rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500",

  // Card Background
  cardBackground:
    "absolute inset-0 -z-10 bg-gradient-to-br from-blue-50/30 to-indigo-100/20 rounded-2xl sm:rounded-3xl blur-xl transform scale-100 sm:scale-105",

  // Scroll Indicator
  scrollIndicator: "absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 translate-y-18 sm:translate-y-20",
  scrollContainer: "flex flex-col items-center pt-10 gap-2 text-gray-400",
  scrollText: "text-sm font-medium",
  scrollBar: "w-5 h-8 sm:w-6 sm:h-10 border-2 border-gray-300 rounded-full flex justify-center",
  scrollDot: "w-1 h-3 bg-gray-400 rounded-full mt-2 animate-bounce"
};

// Add to src/assets/dummyStyles.js (after the existing styles)

export const invoicePreviewStyles = {
  // Layout
  pageContainer: "space-y-6",
  container: "max-w-5xl mx-auto",
  noPrint: "no-print",

  // Header Actions
  headerContainer: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
  headerTitle: "text-[24px] sm:text-[28px] font-bold tracking-[-0.03em] text-slate-900 dark:text-white",
  headerSubtitle: "mt-1 text-sm text-slate-500 dark:text-slate-400",
  headerInvoiceNumber: "font-semibold text-[#2563EB] dark:text-blue-400",
  headerActions: "flex flex-wrap items-center gap-2.5",
  sendReminderButton: "inline-flex items-center justify-center gap-2 px-4 h-10 rounded-[10px] border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-[13px] font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-150",
  editInvoiceButton: "inline-flex items-center justify-center gap-2 px-4 h-10 rounded-[10px] border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-[13px] font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-150",
  printButton: "inline-flex items-center justify-center gap-2 px-4 h-10 rounded-[10px] bg-[#2563EB] text-white text-[13px] font-semibold hover:bg-[#1D4ED8] transition-colors duration-150 shadow-sm",

  // Invoice Preview Card (always crisp white paper for print fidelity)
  printArea: "print-preview-container bg-white text-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.08)] p-6 sm:p-10 overflow-hidden",
  printHeader: "print-preview-header flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-8 border-b border-slate-200/80",
  companyInfo: "print-preview-company-info space-y-1.5 max-w-sm",
  logo: "print-preview-logo max-h-14 w-auto object-contain mb-3",
  invoiceFromLabel: "text-[11px] font-semibold text-slate-400 uppercase tracking-[0.08em]",
  companyName: "text-lg font-bold text-slate-900",
  companyAddress: "text-[13px] text-slate-600 print-preview-address leading-relaxed",
  companyContact: "flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-slate-500 pt-1",
  invoiceInfo: "print-preview-invoice-info sm:text-right",
  invoiceTitle: "text-2xl font-extrabold tracking-tight text-slate-900",
  invoiceNumber: "text-sm font-semibold text-[#2563EB] mt-0.5 mb-4 tabular-nums",
  invoiceDetails: "space-y-1.5 text-[13px] tabular-nums",
  invoiceDetailRow: "flex sm:justify-end gap-4",
  invoiceDetailLabel: "text-slate-500 font-medium",
  invoiceDetailValue: "font-semibold text-slate-900 min-w-[90px] sm:text-right",

  // Status Colors
  statusPaid: "text-blue-700",
  statusUnpaid: "text-amber-700",
  statusOverdue: "text-red-600",
  statusDraft: "text-slate-600",

  // Sections
  section: "print-preview-section py-6",
  flexContainer: "print-preview-flex flex flex-col sm:flex-row justify-between gap-6",
  billToLabel: "text-[11px] font-semibold text-slate-400 uppercase tracking-[0.08em] mb-2",
  clientName: "font-bold text-slate-900 text-base",
  clientDetails: "space-y-1",
  clientText: "text-[13px] text-slate-600",
  paymentDetailsLabel: "text-[11px] font-semibold text-slate-400 uppercase tracking-[0.08em] mb-2",
  paymentDetails: "space-y-1.5 text-[13px]",
  paymentDetailRow: "flex sm:justify-end gap-4",
  paymentDetailLabel: "text-slate-500",
  paymentDetailValue: "font-semibold text-slate-900",

  // Table
  table: "print-preview-table w-full border-collapse",
  tableHeader: "text-[11px] font-semibold text-slate-500 uppercase tracking-[0.06em]",
  tableCell: "py-3.5 text-[13px] font-medium text-slate-800",
  tableCellRight: "text-right",
  tableCellBold: "font-semibold",

  // Notes
  notesLabel: "text-[11px] font-semibold text-slate-400 uppercase tracking-[0.08em] mb-2",
  notesContent: "text-[13px] text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-100 leading-relaxed",

  // Signature & Stamp
  signatureLabel: "text-[11px] font-semibold text-slate-400 uppercase tracking-[0.08em] mb-2",
  signatureContainer: "text-center inline-block",
  signatureImage: "print-preview-signature max-h-14 w-auto object-contain mx-auto",
  signatureName: "text-xs font-semibold text-slate-800 border-t border-slate-200 pt-1.5 mt-2 px-4",
  signatureTitle: "text-[11px] text-slate-500 mt-0.5",
  stampLabel: "text-[11px] font-semibold text-slate-400 uppercase tracking-[0.08em] mb-2",
  stampContainer: "text-center",
  stampImage: "print-preview-stamp max-h-16 w-auto object-contain mx-auto",
  placeholderContainer: "h-16 flex items-center justify-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl px-4",

  // Totals
  totalsContainer: "print-preview-totals w-full sm:w-72 ml-auto",
  totalsRow: "flex items-center justify-between gap-4 py-1",
  totalsLabel: "text-[13px] font-medium text-slate-600 whitespace-nowrap",
  totalsValue: "text-[13px] font-semibold text-slate-900 tabular-nums whitespace-nowrap",
  totalDivider: "mt-2 px-3.5 py-2.5 rounded-xl bg-[#EFF6FF] border border-blue-100",
  totalAmountLabel: "text-sm font-bold text-slate-900 whitespace-nowrap",
  totalAmountValue: "text-base font-extrabold text-[#1D4ED8] tabular-nums whitespace-nowrap",

  // Footer
  footer: "print-preview-section border-t border-slate-200/80 pt-6 mt-2",
  footerText: "text-center text-xs text-slate-500",
  footerSubText: "text-center text-[11px] text-slate-400 mt-1.5",

  // Empty State
  emptyStateContainer: "max-w-4xl mx-auto",
  emptyStateCard: "bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm text-center",
  emptyStateIconContainer: "w-16 h-16 mx-auto bg-rose-100 dark:bg-rose-950/50 rounded-full flex items-center justify-center text-rose-600 dark:text-rose-400 mb-4",
  emptyStateIcon: "w-8 h-8",
  emptyStateTitle: "text-xl font-semibold text-slate-900 dark:text-white",
  emptyStateMessage: "text-slate-600 dark:text-slate-400 mt-2 max-w-md mx-auto",
  emptyStateButton: "inline-flex items-center justify-center gap-2 px-5 h-10 rounded-[10px] bg-[#2563EB] text-white text-[13px] font-semibold hover:bg-[#1D4ED8] transition-colors duration-150 shadow-sm"
};
// src/assets/dummyStyles.js (add these to the existing export)
export const pricingStyles = {
  // Section
  section: "relative py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden",

  // Background Elements
  bgElement1: "absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob",
  bgElement2: "absolute top-0 right-0 w-72 h-72 bg-indigo-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000",
  bgElement3: "absolute -bottom-8 left-20 w-72 h-72 bg-violet-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000",

  // Container
  container: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",

  // Header Section
  headerContainer: "text-center max-w-3xl mx-auto mb-16",
  badge: "inline-flex items-center px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 mb-6",
  badgeDot: "hidden",
  badgeText: "text-sm font-medium text-slate-700",
  title: "text-2xl md:text-5xl lg:text-5xl xl:text-5xl font-bold text-[#0A0F0C] tracking-[-0.02em] mb-6",
  titleGradient: "bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent",
  description: "text-md md:text-xl lg:text-xl xl:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto mb-8",

  // Billing Toggle
  billingToggle: "inline-flex items-center bg-white rounded-2xl p-2 border border-gray-200/60 shadow-sm",
  billingButton: "px-6 py-3 rounded-xl font-semibold transition-all duration-300",
  billingButtonActive: "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg",
  billingButtonInactive: "text-gray-600 hover:text-gray-900",
  billingBadge: "ml-2 text-sm line-clamp-2 md:line-clamp-0 lg:line-clamp-0 xl:line-clamp-0 bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full",

  // Pricing Grid
  grid: "grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-10 lg:gap-6 relative",

  // Additional Info
  additionalInfo: "mt-16 text-center",
  featuresCard: "bg-white rounded-2xl p-8 border border-gray-200/60 shadow-sm max-w-2xl mx-auto",
  featuresTitle: "text-2xl font-bold text-gray-900 mb-4",
  featuresGrid: "grid sm:grid-cols-2 gap-4 text-gray-600",
  featureItem: "flex items-center gap-3",
  featureDot: "w-2 h-2 rounded-full bg-blue-500",

  // FAQ CTA
  faqCta: "mt-12 text-center",
  faqText: "text-gray-600 mb-6",
  contactLink: "text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-300"
};

export const pricingCardStyles = {
  // Card Container
  card: "group relative bg-white rounded-3xl p-8 border transition-all duration-500 ease-out hover:-translate-y-2 overflow-hidden",
  cardPopular: "border-blue-300/60 border-4 shadow-2xl scale-105 overflow-visible z-10",
  cardRegular: "border-white/60 border-4 shadow-sm hover:shadow-2xl overflow-hidden",

  // Popular Badge
  popularBadge: "absolute -top-4 left-1/2 -translate-x-1/2 z-40",
  popularBadgeContent: "bg-gradient-to-r from-amber-500 to-orange-600 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg",

  // Gradient Overlay
  gradientOverlay: "absolute inset-0 bg-gradient-to-br from-blue-50/30 to-indigo-50/20 opacity-60 z-0 pointer-events-none rounded-3xl",

  // Animated Border
  animatedBorder: "absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-5 transition-opacity duration-500 z-10",

  // Content
  content: "relative z-20",

  // Header
  header: "text-center mb-8",
  title: "text-2xl font-bold",
  titlePopular: "text-gray-900",
  titleRegular: "text-gray-800",
  description: "text-gray-600 mt-2",

  // Price
  priceContainer: "text-center mb-8",
  priceWrapper: "flex items-baseline justify-center gap-1",
  price: "text-4xl lg:text-5xl font-bold",
  pricePopular: "bg-gradient-to-r from-rose-600 to-indigo-600 bg-clip-text",
  priceRegular: "text-gray-900",
  period: "text-gray-500 text-lg",
  annualBadge: "text-sm text-emerald-600 font-medium bg-emerald-50 px-3 py-1 rounded-full mt-2 inline-block",

  // Features
  featuresList: "space-y-4 mb-8",
  featureItem: "flex items-center gap-3 text-gray-600",
  featureIcon: "w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0",
  featureIconPopular: "bg-blue-100 text-blue-600",
  featureIconRegular: "bg-gray-100 text-gray-500",
  featureText: "text-sm lg:text-base",

  // CTA Button
  ctaButton: "w-full py-4 px-6 rounded-3xl font-semibold transition-all cursor-pointer duration-300 group/btn",
  ctaButtonPopular: "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-indigo-700 transform ",
  ctaButtonRegular: "bg-white border border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50",
  ctaButtonText: "inline-block transition-transform duration-300",
  ctaButtonTextPopular: "group-hover/btn:translate-x-1",
  ctaButtonTextRegular: "group-hover/btn:translate-y-0.5",

  // Decorative Accents
  cornerAccent1: "absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-blue-500 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-30",
  cornerAccent2: "absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-indigo-500 rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-30"
};

// Add to src/assets/dummyStyles.js (after the existing styles)


export const loginStyles = {
  root: "min-h-screen bg-[#F4F6F5] flex items-center justify-center px-4 py-10",
  container: "w-full max-w-md",
  formContainer: "bg-white rounded-[16px] border border-[#E6EAE7] shadow-[0_10px_30px_-20px_rgba(15,23,42,0.25)] p-6 sm:p-8",
  title: "text-[28px] font-bold tracking-[-0.02em] text-[#0A0F0C]",
  subtitle: "mt-1 text-sm text-[#5F6A64]",
  error: "mt-4 mb-2 rounded-[10px] border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700",
  form: "mt-6 space-y-4",
  formGroup: "space-y-1.5",
  label: "block text-sm font-medium text-[#38423C]",
  input: "w-full h-11 rounded-[10px] border border-[#D8DED9] bg-white px-3.5 text-sm text-[#0A0F0C] placeholder:text-[#7C8781] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8] transition-colors duration-150",
  passwordContainer: "relative",
  passwordInput: "w-full h-11 rounded-[10px] border border-[#D8DED9] bg-white px-3.5 pr-16 text-sm text-[#0A0F0C] placeholder:text-[#7C8781] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8] transition-colors duration-150",
  passwordToggle: "absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 text-xs font-medium text-[#5F6A64] hover:text-[#1D4ED8] rounded-md",
  submitButton: "w-full h-11 rounded-[10px] bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#1E40AF] transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed",
  signupContainer: "mt-6 text-center text-sm text-[#5F6A64]",
  signupLink: "font-medium text-[#1D4ED8] hover:text-[#1E40AF]",
};

export const authStyles = {
  // Layout
  pageContainer: "min-h-screen bg-white text-gray-800 antialiased",
  authContainer: "flex items-center justify-center py-24 px-6",
  authCard: "w-full max-w-md bg-white rounded-2xl shadow-lg border border-gray-100 p-8",

  // Header
  authTitle: "text-2xl font-semibold mb-1",
  authSubtitle: "text-sm text-gray-500 mb-6",

  // Error Message
  errorContainer: "mb-4 text-sm text-red-700 bg-red-50 border border-red-100 p-3 rounded",

  // Form
  form: "space-y-4",
  formField: "block text-sm font-medium text-[#38423C] mb-1.5",
  input: "w-full rounded-md border border-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-200",
  passwordContainer: "relative",
  passwordInput: "w-full rounded-md border border-gray-200 px-3 py-2 pr-10 outline-none focus:ring-2 focus:ring-indigo-200",
  passwordToggle: "absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-md text-gray-500 hover:text-gray-700 focus:outline-none",

  // Button
  submitButton: "w-full inline-flex justify-center items-center px-4 py-2 rounded-md bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition",
  submitButtonDisabled: "disabled:opacity-50 disabled:cursor-not-allowed",

  // Footer Link
  footerContainer: "mt-6 text-center text-sm text-gray-600",
  footerLink: "text-indigo-600 hover:underline",

  // Icons
  eyeIcon: "w-5 h-5",
  eyeOffIcon: "w-5 h-5"
};

// src/assets/dummyStyles.js (add these to the existing export)
export const navbarStyles = {
  // Header
  header: "fixed w-full z-30 bg-white border-b border-gray-100",
  container: "max-w-7xl mx-auto px-6",
  nav: "flex items-center justify-between h-16",

  // Logo Section
  logoSection: "flex items-center gap-4",
  logoLink: "inline-flex items-center",
  logoImage: "h-12 w-12 object-contain",
  logoText: "font-semibold text-lg tracking-tight",

  // Desktop Navigation
  desktopNav: "hidden md:flex items-center space-x-6 ml-6",
  navLink: "text-sm hover:text-indigo-600 transition",
  navLinkInactive: "text-gray-600 hover:text-indigo-600 transition",

  // Desktop Auth Buttons
  authSection: "hidden md:flex items-center gap-4",
  signInButton: "text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors duration-200 px-4 py-2 rounded-lg hover:bg-slate-100",
  signUpButton: "group inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-blue-700 text-white font-semibold shadow-sm hover:bg-blue-800 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300",
  signUpOverlay: "hidden",
  signUpText: "relative",
  signUpIcon: "w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5",

  // Mobile Menu Button
  mobileMenuButton: "md:hidden p-3 rounded-2xl bg-white border border-gray-200/60 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105",
  mobileMenuIcon: "relative w-6 h-6",
  mobileMenuLine1: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-0.5 bg-gray-700 rounded-full transition-all duration-300",
  mobileMenuLine1Open: "rotate-45 translate-y-0",
  mobileMenuLine1Closed: "-translate-y-1",
  mobileMenuLine2: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-0.5 bg-gray-700 rounded-full transition-all duration-300",
  mobileMenuLine2Open: "opacity-0",
  mobileMenuLine2Closed: "opacity-100",
  mobileMenuLine3: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-0.5 bg-gray-700 rounded-full transition-all duration-300",
  mobileMenuLine3Open: "-rotate-45 translate-y-0",
  mobileMenuLine3Closed: "translate-y-1",

  // Mobile Menu
  mobileMenu: "md:hidden border-t border-gray-100 bg-white/95",
  mobileMenuContainer: "px-6 py-4 space-y-3",
  mobileNavLink: "block text-gray-700",
  mobileAuthSection: "pt-2",
  mobileSignIn: "block text-gray-700 py-2",
  mobileSignUp: "block mt-2 px-4 py-2.5 rounded-lg bg-blue-700 text-white text-center font-medium hover:bg-blue-800 transition-colors"
};

// Add to src/assets/dummyStyles.js (after the existing styles)

export const kpiCardStyles = {
  cardContainer: "bg-white dark:bg-slate-900 rounded-[16px] p-5 border border-slate-200/80 dark:border-slate-800 transition-all duration-150 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-[0_10px_30px_-20px_rgb(6_10_8/0.35)]",
  animatedBackground: "hidden",
  cornerAccent: "hidden",
  cardContent: "flex items-start justify-between gap-4",
  leftContent: "min-w-0 flex-1",
  cardHeader: "flex items-center gap-2 mb-3",
  iconContainer: "w-9 h-9 rounded-[10px] flex items-center justify-center shrink-0",
  iconColors: {
    emerald: "bg-[#EFF6FF] dark:bg-blue-950/70 text-[#1D4ED8] dark:text-blue-400",
    blue: "bg-[#EFF6FF] dark:bg-blue-950/70 text-[#1D4ED8] dark:text-blue-400",
    amber: "bg-[#FFFBEB] dark:bg-amber-950/60 text-[#B45309] dark:text-amber-400",
  },
  trendBadge: "inline-flex items-center gap-1 px-2 h-5 rounded-full text-[10px] font-semibold",
  trendUp: "bg-[#EFF6FF] dark:bg-blue-950/70 text-[#1D4ED8] dark:text-blue-400",
  trendDown: "bg-[#FEF2F2] dark:bg-red-950/60 text-[#DC2626] dark:text-red-400",
  cardTitle: "text-[11px] font-semibold uppercase tracking-[0.05em] text-slate-500 dark:text-slate-400 mb-1.5",
  valueContainer: "flex items-baseline gap-2",
  value: "text-[26px] font-bold tracking-[-0.02em] text-slate-900 dark:text-white admin-num",
  metricBadge: "px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-600 dark:text-slate-300",
  cardHint: "mt-2 text-[12px] text-slate-500 dark:text-slate-400",
  rightContent: "shrink-0",
  animatedDots: "hidden",
  dot1: "",
  dot2: "",
  dot3: "",
  hoverBorder: "hidden",
};
