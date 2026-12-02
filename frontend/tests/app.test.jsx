import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";

const mockPush = vi.fn();
const mockReplace = vi.fn();
const mockLogin = vi.fn();
const mockRegister = vi.fn();
const mockSignOut = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush, replace: mockReplace }),
  usePathname: () => "/app/dashboard",
  useSearchParams: () => new URLSearchParams(),
}));

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock("@/context/AuthContext", () => ({
  useAuth: () => ({
    user: { id: "u1", name: "Jane Doe", email: "jane@example.com" },
    isLoaded: true,
    isSignedIn: false,
    login: mockLogin,
    register: mockRegister,
    signOut: mockSignOut,
    getToken: async () => "test-token",
  }),
  SignedIn: ({ children }) => <>{children}</>,
  SignedOut: ({ children }) => <>{children}</>,
}));

import LandingPage from "@/components/LandingPage";
import ThemeToggle from "@/components/ThemeToggle";
import { ThemeProvider } from "@/context/ThemeContext";
import Login from "@/app/login/page";
import Signup from "@/app/signup/page";
import AppShell from "@/components/AppShell";

describe("PromptToInvoice Frontend", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    document.documentElement.classList.remove("dark");
  });

  it("renders LandingPage hero and updates invoice preview on example prompt click", async () => {
    render(
      <ThemeProvider>
        <LandingPage />
      </ThemeProvider>
    );

    expect(screen.getByText(/Turn a simple/i)).toBeInTheDocument();
    expect(screen.getByText("#INV-2026-104")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Consulting hours" }));

    await waitFor(() => {
      expect(screen.getByText("#INV-2026-105")).toBeInTheDocument();
      expect(screen.getByText("$1,512.00")).toBeInTheDocument();
    });
  });

  it("ThemeToggle switches between light and dark mode", async () => {
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );

    const btn = screen.getByRole("button", { name: /switch to dark mode/i });
    fireEvent.click(btn);

    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(localStorage.getItem("pti_theme")).toBe("dark");
  });

  it("Login form submits credentials to AuthContext.login", async () => {
    mockLogin.mockResolvedValue({ ok: true });

    render(
      <ThemeProvider>
        <Login />
      </ThemeProvider>
    );

    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: "jane@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText(/enter your password/i), {
      target: { value: "Password123!" },
    });
    fireEvent.click(screen.getByRole("button", { name: /^sign in$/i }));

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith({
        email: "jane@example.com",
        password: "Password123!",
      });
    });
  });

  it("Signup form validates minimum password length", async () => {
    render(
      <ThemeProvider>
        <Signup />
      </ThemeProvider>
    );

    fireEvent.change(screen.getByLabelText(/full name/i), {
      target: { value: "Jane Doe" },
    });
    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: "jane@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText(/create a password/i), {
      target: { value: "short" },
    });
    fireEvent.submit(screen.getByRole("button", { name: /create account/i }).closest("form"));

    expect(await screen.findByText(/at least 8 characters/i)).toBeInTheDocument();
    expect(mockRegister).not.toHaveBeenCalled();
  });

  it("AppShell renders fixed desktop sidebar and workspace navigation", () => {
    const { container } = render(
      <ThemeProvider>
        <AppShell>
          <div>Workspace Content</div>
        </AppShell>
      </ThemeProvider>
    );

    const aside = container.querySelector("aside");
    expect(aside.className).toContain("lg:fixed");
    expect(screen.getByText("Workspace Content")).toBeInTheDocument();
    expect(screen.getAllByText("Invoices").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Business profile").length).toBeGreaterThan(0);
  });
});
