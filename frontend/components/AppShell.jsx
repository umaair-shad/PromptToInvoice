"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { appShellStyles } from "@/assets/dummyStyles";
import { useAuth } from "@/context/AuthContext";
import BrandMark from "@/components/BrandMark";
import ThemeToggle from "@/components/ThemeToggle";
import { getPlanConfig } from "@/lib/plans";

const navItems = [
  {
    to: "/app/dashboard",
    label: "Dashboard",
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="3" width="7" height="7" rx="2" />
        <rect x="3" y="14" width="7" height="7" rx="2" />
        <rect x="14" y="14" width="7" height="7" rx="2" />
      </svg>
    ),
  },
  {
    to: "/app/invoices",
    label: "Invoices",
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 3h7l5 5v13H7z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 3v5h5M10 12h4M10 16h4" />
      </svg>
    ),
  },
  {
    to: "/app/create-invoice",
    label: "Create invoice",
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round" d="M12 8v8M8 12h8" />
      </svg>
    ),
  },
  {
    to: "/app/clients",
    label: "Clients",
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
        <circle cx="9" cy="8" r="3.2" />
        <path strokeLinecap="round" d="M3.5 19.5c0-3 2.5-5.2 5.5-5.2s5.5 2.2 5.5 5.2" />
        <path strokeLinecap="round" d="M16.5 11a2.6 2.6 0 0 0 0-5.2M19.5 19.5c0-2.1-.9-3.8-2.3-4.8" />
      </svg>
    ),
  },
  {
    to: "/app/business",
    label: "Business profile",
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 21h16M6 21V7l6-4 6 4v14" />
        <path strokeLinecap="round" d="M9 10h.01M15 10h.01M9 14h6" />
      </svg>
    ),
  },
  {
    to: "/app/settings",
    label: "Settings & Plan",
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
        <circle cx="12" cy="12" r="3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.79 1 1.44 1.09H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
      </svg>
    ),
  },
];

function LogoutIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H3" />
    </svg>
  );
}

function MenuIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

function CollapseIcon({ collapsed, ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      {collapsed ? (
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 6l6 6-6 6M4 6v12M20 6v12" />
      ) : (
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 6l-6 6 6 6M20 6v12M4 6v12" />
      )}
    </svg>
  );
}

export default function AppShell({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { signOut, user } = useAuth();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem("sidebar_collapsed") === "true";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const checkScreenSize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) setCollapsed(false);
    };
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("sidebar_collapsed", collapsed ? "true" : "false");
    } catch { }
  }, [collapsed]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const displayName = useMemo(() => {
    if (!user) return "User";
    const name = user.name || "";
    return name.trim() || (user.email || "").split("@")[0] || "User";
  }, [user]);

  const firstName = useMemo(() => displayName.split(" ").filter(Boolean)[0] || displayName, [displayName]);
  const initials = useMemo(() => {
    const parts = displayName.split(" ").filter(Boolean);
    if (parts.length === 0) return "U";
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }, [displayName]);

  const activeItem = navItems.find((item) => pathname === item.to || pathname.startsWith(`${item.to}/`));
  const sectionTitle = activeItem?.label || "Workspace";
  const sectionSubtitle =
    sectionTitle === "Dashboard"
      ? "Overview of your invoicing activity"
      : sectionTitle === "Invoices"
        ? "Track, filter and manage every invoice"
        : sectionTitle === "Create invoice"
          ? "Draft, review and send a new invoice"
          : sectionTitle === "Business profile"
            ? "Keep your business details ready for every invoice"
            : sectionTitle === "Settings & Plan"
              ? "Manage your subscription plan and account security"
              : "Manage your workspace";

  const isLinkActive = (to) => pathname === to || pathname.startsWith(`${to}/`);

  const logout = async () => {
    try {
      await signOut();
    } catch (error) {
      console.warn("Signout error:", error);
    }
    router.push("/");
  };

  return (
    <div className={appShellStyles.root}>
      <div className={appShellStyles.layout}>
        <aside
          className={`${appShellStyles.sidebar} lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 ${collapsed ? appShellStyles.sidebarCollapsed : appShellStyles.sidebarExpanded
            }`}
        >
          <div className={appShellStyles.sidebarContainer}>
            <div>
              <div
                className={`h-[64px] flex items-center border-b border-slate-200/80 dark:border-slate-800 overflow-hidden shrink-0 ${
                  collapsed ? "justify-center px-0" : "px-4"
                }`}
              >
                <Link href="/" className={appShellStyles.logoLink} aria-label="PromptToInvoice home">
                  <BrandMark size="md" />
                  {!collapsed && (
                    <div className={appShellStyles.logoTextContainer}>
                      <span className={appShellStyles.logoText}>PromptToInvoice</span>
                    </div>
                  )}
                </Link>
              </div>

              <div className="px-3 pt-4">
              <nav className={appShellStyles.nav} aria-label="Workspace navigation">
                {navItems.map((item) => {
                  const active = isLinkActive(item.to);
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.to}
                      href={item.to}
                      aria-current={active ? "page" : undefined}
                      title={collapsed ? item.label : undefined}
                      className={`${appShellStyles.sidebarLink} ${collapsed ? appShellStyles.sidebarLinkCollapsed : ""
                        } ${active ? appShellStyles.sidebarLinkActive : appShellStyles.sidebarLinkInactive}`}
                    >
                      <Icon
                        className={`w-[18px] h-[18px] ${appShellStyles.sidebarIcon} ${active ? appShellStyles.sidebarIconActive : appShellStyles.sidebarIconInactive
                          }`}
                      />
                      {!collapsed && <span className={appShellStyles.sidebarText}>{item.label}</span>}
                    </Link>
                  );
                })}
              </nav>
              </div>
            </div>

            <div className={appShellStyles.userSection}>
              {!collapsed && (
                <Link
                  href="/app/settings"
                  className="mb-2 flex items-center justify-between px-3 py-2 rounded-[10px] bg-[#F8FAF9] dark:bg-slate-800/70 border border-[#E6EAE7] dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
                >
                  <span className="text-[11px] font-medium text-[#5F6A64] dark:text-slate-300">
                    Plan
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${getPlanConfig(user?.plan).badgeClass
                      }`}
                  >
                    {getPlanConfig(user?.plan).name}
                  </span>
                </Link>
              )}
              <button
                type="button"
                onClick={logout}
                className={appShellStyles.logoutButton}
                title={collapsed ? "Logout" : undefined}
              >
                <LogoutIcon className={appShellStyles.logoutIcon} />
                {!collapsed && <span>Logout</span>}
              </button>
            </div>
          </div>
        </aside>

        {mobileOpen && (
          <div className={appShellStyles.mobileOverlay}>
            <button
              type="button"
              className={appShellStyles.mobileBackdrop}
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
            />
            <div className={appShellStyles.mobileSidebar} role="dialog" aria-modal="true" aria-label="Workspace menu">
              <div className={appShellStyles.mobileHeader}>
                <Link href="/" className={appShellStyles.mobileLogoLink} onClick={() => setMobileOpen(false)}>
                  <BrandMark size="sm" />
                  <span className={appShellStyles.mobileLogoText}>PromptToInvoice</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className={appShellStyles.mobileCloseButton}
                  aria-label="Close menu"
                >
                  <CloseIcon className={appShellStyles.mobileCloseIcon} />
                </button>
              </div>

              <nav className={appShellStyles.mobileNav} aria-label="Workspace navigation">
                {navItems.map((item) => {
                  const active = isLinkActive(item.to);
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.to}
                      href={item.to}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`${appShellStyles.mobileNavLink} ${active ? appShellStyles.mobileNavLinkActive : appShellStyles.mobileNavLinkInactive
                        }`}
                    >
                      <Icon className="w-[18px] h-[18px]" />
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <div className={appShellStyles.mobileLogoutSection}>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    logout();
                  }}
                  className={appShellStyles.mobileLogoutButton}
                >
                  <LogoutIcon className="w-[18px] h-[18px]" />
                  Logout
                </button>
              </div>
            </div>
          </div>
        )}

        <div
          className={`flex-1 min-w-0 transition-[padding] duration-200 ease-out ${collapsed ? "lg:pl-[72px]" : "lg:pl-[240px]"
            }`}
        >
          <header
            className={`${appShellStyles.header} ${scrolled ? appShellStyles.headerScrolled : appShellStyles.headerNotScrolled
              }`}
          >
            <div className={appShellStyles.headerTopSection}>
              <div className={appShellStyles.headerContent}>
                <button
                  type="button"
                  onClick={() => setMobileOpen(true)}
                  className={appShellStyles.mobileMenuButton}
                  aria-label="Open menu"
                >
                  <MenuIcon className={appShellStyles.mobileMenuIcon} />
                </button>

                {!isMobile && (
                  <button
                    type="button"
                    onClick={() => setCollapsed((value) => !value)}
                    className={appShellStyles.desktopCollapseButton}
                    aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                    aria-pressed={collapsed}
                  >
                    <CollapseIcon collapsed={collapsed} className="w-4 h-4" />
                  </button>
                )}

                <div className={appShellStyles.welcomeContainer}>
                  <div className={appShellStyles.welcomeTitle}>{sectionTitle}</div>
                  <p className={appShellStyles.welcomeSubtitle}>{sectionSubtitle}</p>
                </div>
              </div>
            </div>

            <div className={appShellStyles.headerActions}>
              <ThemeToggle className="shrink-0" />

              <button
                type="button"
                onClick={() => router.push("/app/invoices?ai=1")}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 h-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-[13px] font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <svg className="w-3.5 h-3.5 text-[#2563EB] dark:text-blue-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.9 5.8L20 10.7l-6.1 1.9L12 18.4l-1.9-5.8L4 10.7l6.1-1.9L12 3z" />
                </svg>
                <span>Create with AI</span>
              </button>

              <button
                type="button"
                onClick={() => router.push("/app/create-invoice")}
                className={`${appShellStyles.ctaButton} whitespace-nowrap shrink-0`}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                </svg>
                <span>Create invoice</span>
              </button>

              <div className={appShellStyles.userSectionDesktop}>
                <div className={appShellStyles.userInfo}>
                  <div className={appShellStyles.userName}>{displayName}</div>
                  <div className={appShellStyles.userEmail}>{user?.email || "Workspace"}</div>
                </div>
                <div className={appShellStyles.userAvatarContainer}>
                  <div className={appShellStyles.userAvatar} aria-label={`Signed in as ${displayName}`}>
                    {initials}
                  </div>
                </div>
              </div>
            </div>
          </header>

          <main className={appShellStyles.main}>
            <div className={appShellStyles.mainContainer}>{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}
