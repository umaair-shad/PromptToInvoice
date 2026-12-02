"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useRouter, useParams, usePathname } from "next/navigation";
import { Check, ImageOff, Loader2, Sparkles } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import StatusBadge from "@/components/StatusBadge";
import { getNavState, setNavState } from "@/lib/navState";
import { CreateInvoiceSkeleton } from "@/components/Skeletons";
import {
  createInvoiceStyles,
  createInvoiceIconColors,
  createInvoiceCustomStyles,
} from "@/assets/dummyStyles";

/* ---------- API BASE ---------- */
import { API_BASE } from "@/lib/api";

/* ---------- storage helpers (unchanged) ---------- */
/* ----------------- frontend-only: normalize image URLs ----------------- */
function resolveImageUrl(url) {
  if (!url) return null;
  const s = String(url).trim();

  // keep data/blobs as-is
  if (s.startsWith("data:") || s.startsWith("blob:")) return s;

  // absolute http(s)
  if (/^https?:\/\//i.test(s)) {
    try {
      const parsed = new URL(s);
      if (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1") {
        // rewrite localhost -> API_BASE (preserve path/search/hash)
        const path =
          parsed.pathname + (parsed.search || "") + (parsed.hash || "");
        return `${API_BASE.replace(/\/+$/, "")}${path}`;
      }
      return parsed.href;
    } catch {
      // fall through to relative handling
    }
  }

  // relative paths like "/uploads/..." or "uploads/..." -> prefix with API_BASE
  return `${API_BASE.replace(/\/+$/, "")}/${s.replace(/^\/+/, "")}`;
}

function readJSON(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}
function writeJSON(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (error) {
    console.warn("Failed to write localStorage:", error);
  }
}

/* ---------- local invoices helpers (fallback) ---------- */
function getStoredInvoices() {
  return readJSON("invoices_v1", []) || [];
}
function saveStoredInvoices(arr) {
  writeJSON("invoices_v1", arr);
}

/* ---------- util ---------- */
function uid() {
  try {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
      return crypto.randomUUID();
    }
  } catch (error) {
    console.warn("Failed to generate uuid:", error);
  }
  return Math.random().toString(36).slice(2, 9);
}
function currencyFmt(amount = 0, currency = "USD") {
  try {
    if (currency === "USD") {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(amount);
    }
    if (currency === "EUR") {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "EUR",
      }).format(amount);
    }
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
    }).format(amount);
  } catch {
    return `${currency} ${amount}`;
  }
}
function computeTotals(items = [], taxPercent = 0) {
  const safe = Array.isArray(items) ? items.filter(Boolean) : [];
  const subtotal = safe.reduce(
    (s, it) => s + Number(it.qty || 0) * Number(it.unitPrice || 0),
    0
  );
  const tax = (subtotal * Number(taxPercent || 0)) / 100;
  const total = subtotal + tax;
  return { subtotal, tax, total };
}

/* ---------- icons ---------- (kept same as before) */
const PreviewIcon = ({ className = "w-4 h-4" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
const SaveIcon = ({ className = "w-4 h-4" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
    <polyline points="17 21 17 13 7 13 7 21" />
    <polyline points="7 3 7 8 15 8" />
  </svg>
);
const UploadIcon = ({ className = "w-4 h-4" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);
const DeleteIcon = ({ className = "w-4 h-4" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);
const AddIcon = ({ className = "w-4 h-4" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M12 5v14m-7-7h14" />
  </svg>
);

/* ---------- Component (Create / Edit Invoice) ---------- */
export default function CreateInvoice({ aiMode = false }) {
  const router = useRouter();
  const pathname = usePathname();
  const { id } = useParams(); // if editing, id will be present
  // Next's router has no equivalent of react-router's `navigate(to, { state })`;
  // any invoice object handed off from another page (AI generation, preview->edit,
  // create->preview) is bridged via sessionStorage, keyed by the id in the URL.
  const invoiceFromState = id ? getNavState(id) : null;
  const isEditing = Boolean(id && id !== "new");
  const isAiRoute = Boolean(aiMode || pathname === "/app/create-ai-invoice") && !isEditing;

  // Auth hooks
  const { getToken, isSignedIn } = useAuth();
  const toast = useToast();

  // helper to obtain token with a retry
  const obtainToken = useCallback(async () => {
    if (typeof getToken !== "function") return null;
    try {
      let token = await getToken({ template: "default" }).catch(() => null);
      if (!token) {
        token = await getToken({ forceRefresh: true }).catch(() => null);
      }
      return token;
    } catch {
      return null;
    }
  }, [getToken]);

  // invoice & items state
  function buildDefaultInvoice() {
    // Use a safe client-side local id for previews and local storage.
    const localId = uid();
    const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const rand = Math.floor(Math.random() * 9000) + 1000;
    return {
      id: localId, // local preview id (server will return _id after save)
      invoiceNumber: `INV-${datePart}-${rand}`, // instant default; uniqueness verified in background
      issueDate: new Date().toISOString().slice(0, 10),
      dueDate: "",
      fromBusinessName: "",
      fromEmail: "",
      fromAddress: "",
      fromPhone: "",
      fromTaxId: "", // EIN for US, VAT for Europe
      client: { name: "", email: "", address: "", phone: "" },
      items: [
        { id: uid(), description: "Service / Item", qty: 1, unitPrice: 0 },
      ],
      currency: "USD",
      status: "draft",
      stampDataUrl: null,
      signatureDataUrl: null,
      logoDataUrl: null,
      signatureName: "",
      signatureTitle: "",
      // leave taxPercent undefined so business profile default can fill it
      taxPercent: undefined,
      notes: "",
    };
  }

  const [invoice, setInvoice] = useState(() => buildDefaultInvoice());
  const [items, setItems] = useState(invoice.items || []);
  const [loading, setLoading] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");
  const [brokenImages, setBrokenImages] = useState({
    logo: false,
    stamp: false,
    signature: false,
  });
  const [uploadingImages, setUploadingImages] = useState({
    logo: false,
    stamp: false,
    signature: false,
  });

  // profile fetched from server

  /* ---------- helpers for invoice editing ---------- */
  function updateInvoiceField(field, value) {
    setInvoice((inv) => (inv ? { ...inv, [field]: value } : inv));
  }
  function updateClient(field, value) {
    setInvoice((inv) =>
      inv ? { ...inv, client: { ...(inv.client || {}), [field]: value } } : inv
    );
  }

  function updateItem(idx, key, value) {
    setItems((arr) => {
      const copy = arr.slice();
      const it = { ...(copy[idx] || {}) };
      if (key === "description") it.description = value;
      else it[key] = Number(value) || 0;
      copy[idx] = it;
      setInvoice((inv) => (inv ? { ...inv, items: copy } : inv));
      return copy;
    });
  }
  function addItem() {
    const it = { id: uid(), description: "", qty: 1, unitPrice: 0 };
    setItems((arr) => {
      const next = [...arr, it];
      setInvoice((inv) => (inv ? { ...inv, items: next } : inv));
      return next;
    });
  }
  function removeItem(idx) {
    setItems((arr) => {
      const next = arr.filter((_, i) => i !== idx);
      setInvoice((inv) => (inv ? { ...inv, items: next } : inv));
      return next;
    });
  }

  /* status & currency handlers */
  function handleStatusChange(newStatus) {
    setInvoice((inv) => (inv ? { ...inv, status: newStatus } : inv));
  }
  function handleCurrencyChange(newCurrency) {
    setInvoice((inv) => (inv ? { ...inv, currency: newCurrency } : inv));
  }

  /* images - keep as data URLs in the invoice object */
  function handleImageUpload(file, kind = "logo") {
    if (!file) return;
    setUploadingImages((prev) => ({ ...prev, [kind]: true }));
    setBrokenImages((prev) => ({ ...prev, [kind]: false }));
    const reader = new FileReader();
    reader.onload = ({ target }) => {
      const dataUrl = target?.result;
      if (!dataUrl) return;
      setInvoice((inv) =>
        inv
          ? {
            ...inv,
            [`${kind}DataUrl`]: dataUrl,
            ...(kind === "logo" ? { logoDataUrl: dataUrl } : {}),
          }
          : inv
      );
    };
    reader.onloadend = () => {
      setUploadingImages((prev) => ({ ...prev, [kind]: false }));
    };
    reader.onerror = () => {
      setUploadingImages((prev) => ({ ...prev, [kind]: false }));
      toast.error("Failed to read selected image.");
    };
    reader.readAsDataURL(file);
  }
  function removeImage(kind = "logo") {
    setBrokenImages((prev) => ({ ...prev, [kind]: false }));
    setInvoice((inv) =>
      inv
        ? {
          ...inv,
          [`${kind}DataUrl`]: null,
          ...(kind === "logo" ? { logoDataUrl: null } : {}),
        }
        : inv
    );
  }

  /* ---------- helper: check candidate invoiceNumber exists on server/local ---------- */
  const checkInvoiceExists = useCallback(
    async (candidate) => {
      // Check local storage first
      const local = getStoredInvoices();
      if (local.some((x) => x && x.invoiceNumber === candidate)) return true;

      // If we have token, ask server
      try {
        const token = await obtainToken();
        const headers = { Accept: "application/json" };
        if (token) headers["Authorization"] = `Bearer ${token}`;

        const res = await fetch(
          `${API_BASE}/api/invoices?invoiceNumber=${encodeURIComponent(
            candidate
          )}`,
          { method: "GET", headers }
        );
        if (!res.ok) {
          // if unauthorized or server error, treat as "not found" to avoid blocking generation;
          // collisions will still be caught on save (server returns 409).
          return false;
        }
        const json = await res.json().catch(() => null);
        const data = json?.data || json || [];
        if (Array.isArray(data) && data.length > 0) return true;
        return false;
      } catch {
        // network / other error -> assume not exists (we rely on server-side check on save)
        return false;
      }
    },
    [obtainToken]
  );

  /* ---------- generator: create a candidate and ensure uniqueness (tries up to N times) ---------- */
  const generateUniqueInvoiceNumber = useCallback(
    async (attempts = 10) => {
      for (let i = 0; i < attempts; i++) {
        const datePart = new Date()
          .toISOString()
          .slice(0, 10)
          .replace(/-/g, "");
        const rand = Math.floor(Math.random() * 9000) + 1000; // 4 digit
        const candidate = `INV-${datePart}-${rand}`;
        // quick local check first
        const exists = await checkInvoiceExists(candidate);
        if (!exists) return candidate;
        // else loop to try again
      }
      // fallback: use uid suffix if all attempts collide (very unlikely)
      return `INV-${new Date()
        .toISOString()
        .slice(0, 10)
        .replace(/-/g, "")}-${uid().slice(0, 4)}`;
    },
    [checkInvoiceExists]
  );

  /* ---------- fetch business profile as soon as page loads (when signed in) ---------- */
  useEffect(() => {
    let mounted = true;

    async function fetchBusinessProfile() {
      if (!isSignedIn) return;
      try {
        const token = await obtainToken();
        if (!token) return;
        const res = await fetch(`${API_BASE}/api/businessProfile/me`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });
        if (!res.ok) {
          // don't throw — just ignore profile if not accessible
          return;
        }
        const json = await res.json().catch(() => null);
        const data = json?.data || json || null;
        if (!data || !mounted) return;

        const serverProfile = {
          businessName: data.businessName ?? "",
          email: data.email ?? "",
          address: data.address ?? "",
          phone: data.phone ?? "",
          taxId: data.taxId ?? data.gst ?? "", // Support legacy GST field
          defaultTaxPercent: data.defaultTaxPercent ?? 0,
          signatureOwnerName: data.signatureOwnerName ?? "",
          signatureOwnerTitle: data.signatureOwnerTitle ?? "",
          logoUrl: data.logoUrl ?? null,
          stampUrl: data.stampUrl ?? null,
          signatureUrl: data.signatureUrl ?? null,
        };


        // Merge into invoice only if those invoice fields are empty/unset
        setInvoice((prev) => {
          if (!prev) return prev;
          const shouldOverwriteBusinessName =
            !prev.fromBusinessName || prev.fromBusinessName.trim() === "";
          const shouldOverwriteEmail =
            !prev.fromEmail || prev.fromEmail.trim() === "";
          const shouldOverwriteAddress =
            !prev.fromAddress || prev.fromAddress.trim() === "";
          const shouldOverwritePhone =
            !prev.fromPhone || prev.fromPhone.trim() === "";
          const shouldOverwriteTaxId =
            !prev.fromTaxId || prev.fromTaxId.trim() === "";

          const merged = {
            ...prev,
            fromBusinessName: shouldOverwriteBusinessName
              ? serverProfile.businessName
              : prev.fromBusinessName,
            fromEmail: shouldOverwriteEmail
              ? serverProfile.email
              : prev.fromEmail,
            fromAddress: shouldOverwriteAddress
              ? serverProfile.address
              : prev.fromAddress,
            fromPhone: shouldOverwritePhone
              ? serverProfile.phone
              : prev.fromPhone,
            fromTaxId: shouldOverwriteTaxId ? serverProfile.taxId : prev.fromTaxId,
            logoDataUrl:
              prev.logoDataUrl ||
              resolveImageUrl(serverProfile.logoUrl) ||
              null,
            stampDataUrl:
              prev.stampDataUrl ||
              resolveImageUrl(serverProfile.stampUrl) ||
              null,
            signatureDataUrl:
              prev.signatureDataUrl ||
              resolveImageUrl(serverProfile.signatureUrl) ||
              null,
            signatureName:
              prev.signatureName || serverProfile.signatureOwnerName || "",
            signatureTitle:
              prev.signatureTitle || serverProfile.signatureOwnerTitle || "",
            taxPercent:
              prev && prev.taxPercent !== undefined && prev.taxPercent !== null
                ? prev.taxPercent
                : serverProfile.defaultTaxPercent,
          };

          return merged;
        });
      } catch (err) {
        console.warn("Failed to fetch business profile:", err);
      }
    }

    fetchBusinessProfile();

    return () => {
      mounted = false;
    };
  }, [isSignedIn, obtainToken]);

  /* ---------- load invoice when editing (server first, fallback local) ---------- */
  useEffect(() => {
    let mounted = true;

    async function prepare() {
      // AI draft handoff from Invoices page (review before saving)
      if (!isEditing && !invoiceFromState) {
        try {
          const rawDraft = sessionStorage.getItem("invoice_from_ai_draft");
          if (rawDraft) {
            const draft = JSON.parse(rawDraft);
            const defaults = buildDefaultInvoice();
            const base = {
              ...defaults,
              ...draft,
              invoiceNumber:
                draft.invoiceNumber && String(draft.invoiceNumber).trim()
                  ? String(draft.invoiceNumber).trim()
                  : defaults.invoiceNumber,
            };
            base.logoDataUrl = resolveImageUrl(base.logoDataUrl ?? base.logoUrl ?? base.logo) || null;
            base.stampDataUrl = resolveImageUrl(base.stampDataUrl ?? base.stampUrl ?? base.stamp) || null;
            base.signatureDataUrl = resolveImageUrl(base.signatureDataUrl ?? base.signatureUrl ?? base.signature) || null;
            if (mounted) {
              setInvoice(base);
              setItems(Array.isArray(draft.items) && draft.items.length ? draft.items.slice() : buildDefaultInvoice().items);
              if (!window.__ptiAiToastShown) {
                window.__ptiAiToastShown = true;
                toast.info("AI draft ready. Review the details and save when ready.");
                setTimeout(() => {
                  window.__ptiAiToastShown = false;
                  try {
                    sessionStorage.removeItem("invoice_from_ai_draft");
                  } catch {}
                }, 500);
              }
            }
            return;
          }
        } catch (e) {
          console.warn("Failed to read AI draft:", e);
        }
      }

      // If AI/Gemini/preview handoff passed an invoice via sessionStorage
      if (invoiceFromState) {
        // merge then normalize any image URLs that may be `http://localhost:...`
        const base = { ...buildDefaultInvoice(), ...invoiceFromState };

        base.logoDataUrl =
          resolveImageUrl(base.logoDataUrl ?? base.logoUrl ?? base.logo) ||
          null;
        base.stampDataUrl =
          resolveImageUrl(base.stampDataUrl ?? base.stampUrl ?? base.stamp) ||
          null;
        base.signatureDataUrl =
          resolveImageUrl(
            base.signatureDataUrl ?? base.signatureUrl ?? base.signature
          ) || null;

        setInvoice(base);

        setItems(
          Array.isArray(invoiceFromState.items)
            ? invoiceFromState.items.slice()
            : invoiceFromState.items
              ? [...invoiceFromState.items]
              : buildDefaultInvoice().items
        );

        return;
      }

      // If editing and no invoiceFromState then fetch from server (or local fallback)
      if (isEditing && !invoiceFromState) {
        setLoading(true);
        try {
          const token = await obtainToken();
          const headers = { Accept: "application/json" };
          if (token) headers["Authorization"] = `Bearer ${token}`;

          const res = await fetch(`${API_BASE}/api/invoices/${id}`, {
            method: "GET",
            headers,
          });
          if (res.ok) {
            const json = await res.json().catch(() => null);
            const data = json?.data || json || null;
            if (data && mounted) {
              const merged = { ...buildDefaultInvoice(), ...data };
              merged.id = data._id ?? data.id ?? merged.id;
              merged.invoiceNumber = data.invoiceNumber ?? merged.invoiceNumber;

              // normalize server-returned image fields (rewrite localhost/relative -> API_BASE)
              merged.logoDataUrl =
                resolveImageUrl(
                  data.logoDataUrl ?? data.logoUrl ?? data.logo
                ) ||
                merged.logoDataUrl ||
                null;
              merged.stampDataUrl =
                resolveImageUrl(
                  data.stampDataUrl ?? data.stampUrl ?? data.stamp
                ) ||
                merged.stampDataUrl ||
                null;
              merged.signatureDataUrl =
                resolveImageUrl(
                  data.signatureDataUrl ?? data.signatureUrl ?? data.signature
                ) ||
                merged.signatureDataUrl ||
                null;

              setInvoice(merged);
              setItems(
                Array.isArray(data.items) ? data.items.slice() : merged.items
              );
              setLoading(false);
              return;
            }
          }
        } catch (err) {
          // ignore and fallback
          console.warn(
            "Server invoice fetch failed, will fallback to local:",
            err
          );
        } finally {
          setLoading(false);
        }

        // fallback to local storage
        const all = getStoredInvoices();
        const found = all.find(
          (x) => x && (x.id === id || x._id === id || x.invoiceNumber === id)
        );
        if (found && mounted) {
          const fixed = { ...buildDefaultInvoice(), ...found };

          fixed.logoDataUrl =
            resolveImageUrl(found.logoDataUrl ?? found.logoUrl ?? found.logo) ||
            fixed.logoDataUrl ||
            null;
          fixed.stampDataUrl =
            resolveImageUrl(
              found.stampDataUrl ?? found.stampUrl ?? found.stamp
            ) ||
            fixed.stampDataUrl ||
            null;
          fixed.signatureDataUrl =
            resolveImageUrl(
              found.signatureDataUrl ?? found.signatureUrl ?? found.signature
            ) ||
            fixed.signatureDataUrl ||
            null;

          setInvoice(fixed);
          setItems(
            Array.isArray(found.items)
              ? found.items.slice()
              : buildDefaultInvoice().items
          );
        }

        return;
      }

      // Creating new (neither editing nor invoiceFromState)
      // Verify the initial invoiceNumber is unique; only regenerate if it collides
      if (!isEditing) {
        try {
          const currentNum = invoice?.invoiceNumber;
          const alreadyExists = currentNum ? await checkInvoiceExists(currentNum) : true;
          if (alreadyExists && mounted) {
            const candidate = await generateUniqueInvoiceNumber(10);
            if (mounted) {
              setInvoice((inv) =>
                inv ? { ...inv, invoiceNumber: candidate } : inv
              );
            }
          }
        } catch (err) {
          console.warn("Invoice number uniqueness check failed:", err);
        }
      }
    }

    prepare();

    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    id,
    isEditing,
    obtainToken,
    generateUniqueInvoiceNumber,
  ]);

  /* ---------- Save invoice to backend (POST or PUT) using auth token ---------- */
  async function handleSave() {
    if (!invoice) return;

    const errors = [];
    const clientName = String(invoice?.client?.name || "").trim();
    if (!clientName) errors.push("Client name is required.");
    const issueDate = String(invoice?.issueDate || "").trim();
    if (!issueDate) errors.push("Invoice date is required.");
    const dueDate = String(invoice?.dueDate || "").trim();
    if (issueDate && dueDate && new Date(dueDate) < new Date(issueDate)) {
      errors.push("Due date cannot be before the invoice date.");
    }
    const taxPercentNum = Number(invoice?.taxPercent ?? 0);
    if (!Number.isFinite(taxPercentNum) || taxPercentNum < 0 || taxPercentNum > 100) {
      errors.push("Tax percentage must be between 0 and 100.");
    }
    const validItems = (Array.isArray(items) ? items : []).filter((it) => String(it?.description || "").trim().length > 0);
    if (validItems.length === 0) errors.push("Add at least one line item with a description.");
    const badItem = (Array.isArray(items) ? items : []).find((it) => {
      const qty = Number(it?.qty ?? 0);
      const up = Number(it?.unitPrice ?? 0);
      return !Number.isFinite(qty) || qty <= 0 || !Number.isFinite(up) || up < 0;
    });
    if (badItem) errors.push("Each line item must have quantity greater than 0 and a valid unit price.");
    const email = String(invoice?.fromEmail || "").trim();
    const clientEmail = String(invoice?.client?.email || "").trim();
    const emailOk = (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    if (!emailOk(email)) errors.push("Business email is invalid.");
    if (!emailOk(clientEmail)) errors.push("Client email is invalid.");

    if (errors.length) {
      toast.error(errors[0]);
      return;
    }

    setLoading(true);

    try {
      // Build prepared object but OMIT invoiceNumber when empty so server auto-generates.
      const prepared = {
        issueDate: invoice.issueDate || "",
        dueDate: invoice.dueDate || "",
        fromBusinessName: invoice.fromBusinessName || "",
        fromEmail: invoice.fromEmail || "",
        fromAddress: invoice.fromAddress || "",
        fromPhone: invoice.fromPhone || "",
        fromTaxId: invoice.fromTaxId || invoice.fromGst || "", // Support legacy GST field
        client: invoice.client || {},
        items: items || [],
        currency: invoice.currency || "USD",
        status: invoice.status || "draft",
        taxPercent: Number(invoice.taxPercent ?? 18),
        subtotal: computeTotals(items, invoice.taxPercent).subtotal,
        tax: computeTotals(items, invoice.taxPercent).tax,
        total: computeTotals(items, invoice.taxPercent).total,
        logoDataUrl: invoice.logoDataUrl || null,
        stampDataUrl: invoice.stampDataUrl || null,
        signatureDataUrl: invoice.signatureDataUrl || null,
        signatureName: invoice.signatureName || "",
        signatureTitle: invoice.signatureTitle || "",
        notes: invoice.notes || "",
        localId: invoice.id,
      };

      // include invoiceNumber only if provided (we prefill for new invoices)
      if (
        invoice.invoiceNumber &&
        String(invoice.invoiceNumber).trim().length > 0
      ) {
        prepared.invoiceNumber = String(invoice.invoiceNumber).trim();
      }

      const endpoint =
        isEditing && invoice.id
          ? `${API_BASE}/api/invoices/${invoice.id}`
          : `${API_BASE}/api/invoices`;
      const method = isEditing && invoice.id ? "PUT" : "POST";

      // try to obtain auth token; if present include Authorization
      const token = await obtainToken();
      const headers = { "Content-Type": "application/json" };
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const res = await fetch(endpoint, {
        method,
        headers,
        body: JSON.stringify(prepared),
      });

      // handle conflict (409) when user supplied invoiceNumber already exists
      if (res.status === 409) {
        const json = await res.json().catch(() => null);
        const message = json?.message || "Invoice number already exists.";
        // Let the user decide — do not auto-retry; they may want to pick a different number.
        throw new Error(message);
      }

      const json = await res.json().catch(() => null);
      if (!res.ok) {
        const msg = json?.message || `Save failed (${res.status})`;
        throw new Error(msg);
      }

      const saved = json?.data || json || null;
      const savedId = saved?._id ?? saved?.id ?? invoice.id;

      // Use server-provided invoiceNumber (if server generated one)
      const merged = {
        ...prepared,
        id: savedId,
        invoiceNumber:
          saved?.invoiceNumber ??
          prepared.invoiceNumber ??
          invoice.invoiceNumber,
        subtotal: saved?.subtotal ?? prepared.subtotal,
        tax: saved?.tax ?? prepared.tax,
        total: saved?.total ?? prepared.total,
      };

      setInvoice((inv) => ({ ...inv, ...merged }));
      setItems(Array.isArray(saved?.items) ? saved.items : items);

      // update local stored invoices (keep local fallback in sync)
      const all = getStoredInvoices();
      if (isEditing) {
        const idx = all.findIndex(
          (x) =>
            x &&
            (x.id === invoice.id ||
              x._id === invoice.id ||
              x.invoiceNumber === invoice.invoiceNumber)
        );
        if (idx >= 0) all[idx] = merged;
        else all.unshift(merged);
      } else {
        // For newly created, use server's invoiceNumber/id if provided
        all.unshift(merged);
      }
      saveStoredInvoices(all);

      toast.success(`Invoice ${isEditing ? "updated" : "created"} successfully.`);
      router.push("/app/invoices");
    } catch (err) {
      console.error("Failed to save invoice to server:", err);

      // If it was a 409 conflict (duplicate invoice number provided by user), show message and let user fix.
      if (
        String(err?.message || "")
          .toLowerCase()
          .includes("invoice number")
      ) {
        toast.error(err.message || "Invoice number already exists. Please choose another.");
        setLoading(false);
        return;
      }

      // fallback: save locally
      try {
        const all = getStoredInvoices();
        const preparedLocal = {
          ...invoice,
          items,
          subtotal: computeTotals(items, invoice.taxPercent).subtotal,
          tax: computeTotals(items, invoice.taxPercent).tax,
          total: computeTotals(items, invoice.taxPercent).total,
        };
        if (isEditing) {
          const idx = all.findIndex(
            (x) =>
              x &&
              (x.id === invoice.id ||
                x._id === invoice.id ||
                x.invoiceNumber === invoice.invoiceNumber)
          );
          if (idx >= 0) all[idx] = preparedLocal;
          else all.unshift(preparedLocal);
        } else {
          all.unshift(preparedLocal);
        }
        saveStoredInvoices(all);
        toast.info("Saved locally as a fallback because the server request failed.");
        router.push("/app/invoices");
      } catch (localErr) {
        console.error("Local fallback failed:", localErr);
        toast.error(err?.message || "Unable to save the invoice.");
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleGenerateFromAI() {
    const trimmed = aiPrompt.trim();
    if (!trimmed) {
      setAiError("Please enter invoice details or a short summary first.");
      return;
    }

    setAiError("");
    setAiLoading(true);
    try {
      const token = await obtainToken();
      const aiRes = await fetch(`${API_BASE}/api/ai/generate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ prompt: trimmed }),
      });

      const bodyText = await aiRes.text().catch(() => null);
      let bodyJson = null;
      try {
        bodyJson = bodyText ? JSON.parse(bodyText) : null;
      } catch {
        bodyJson = null;
      }

      if (!aiRes.ok) {
        const serverMessage =
          (bodyJson && (bodyJson.message || bodyJson.error)) ||
          bodyText ||
          `AI generate failed (${aiRes.status})`;
        throw new Error(serverMessage);
      }

      const aiInvoice = bodyJson?.data || bodyJson;
      if (!aiInvoice || typeof aiInvoice !== "object") {
        throw new Error("AI returned no invoice data. Please try again.");
      }

      const normalizedAiItems =
        Array.isArray(aiInvoice.items) && aiInvoice.items.length > 0
          ? aiInvoice.items.map((it) => ({
              id: it.id || uid(),
              description: it.description || "",
              qty: Number(it.qty) || 1,
              unitPrice: Number(it.unitPrice) || 0,
            }))
          : items;

      setItems(normalizedAiItems);
      setInvoice((prev) => ({
        ...prev,
        ...(aiInvoice.issueDate ? { issueDate: aiInvoice.issueDate } : {}),
        ...(aiInvoice.dueDate ? { dueDate: aiInvoice.dueDate } : {}),
        ...(aiInvoice.currency ? { currency: aiInvoice.currency } : {}),
        ...(aiInvoice.status ? { status: aiInvoice.status } : {}),
        ...(aiInvoice.notes !== undefined ? { notes: aiInvoice.notes } : {}),
        ...(aiInvoice.taxPercent !== undefined && aiInvoice.taxPercent !== null
          ? { taxPercent: Number(aiInvoice.taxPercent) }
          : {}),
        client: {
          ...prev.client,
          ...(aiInvoice.client || {}),
        },
        items: normalizedAiItems,
      }));

      toast.success("AI invoice draft generated! Review the details below.");
    } catch (err) {
      const msg = err?.message || "Failed to generate invoice draft.";
      setAiError(msg);
      toast.error(msg);
    } finally {
      setAiLoading(false);
    }
  }

  function handlePreview() {
    const prepared = {
      ...invoice,
      items,
      subtotal: computeTotals(items, invoice.taxPercent).subtotal,
      tax: computeTotals(items, invoice.taxPercent).tax,
      total: computeTotals(items, invoice.taxPercent).total,
    };
    setNavState(invoice.id, prepared);
    router.push(`/app/invoices/${invoice.id}/preview`);
  }

  const totals = computeTotals(items, invoice?.taxPercent ?? 18);

  if (loading && isEditing) {
    return <CreateInvoiceSkeleton />;
  }

  /* ---------- JSX (kept structure, invoiceNumber input prefills generated value) ---------- */
  return (
    <div className={createInvoiceStyles.pageContainer}>
      {/* Header Section */}
      <div className={createInvoiceStyles.headerContainer}>
        <div>
          <h1 className={createInvoiceStyles.headerTitle}>
            {isEditing
              ? "Edit Invoice"
              : isAiRoute
                ? "Create Invoice with AI"
                : "Create New Invoice"}
          </h1>
          <p className={createInvoiceStyles.headerSubtitle}>
            {isEditing
              ? "Update invoice details and items below"
              : isAiRoute
                ? "Describe your invoice below to auto-fill details, items, and client info"
                : "Fill in invoice details, add line items, and configure branding"}
          </p>
        </div>

        <div className={createInvoiceStyles.headerButtonContainer}>
          <button
            onClick={handlePreview}
            className={createInvoiceStyles.previewButton}
          >
            <PreviewIcon className="w-4 h-4" />
            Preview
          </button>
          <button
            onClick={handleSave}
            disabled={loading}
            className={createInvoiceStyles.saveButton}
          >
            <SaveIcon className="w-4 h-4" />
            {loading
              ? "Saving..."
              : isEditing
                ? "Update Invoice"
                : "Create Invoice"}
          </button>
        </div>
      </div>
      {/* Invoice Header Section */}
      <div className={createInvoiceStyles.cardContainer}>
        <div className={createInvoiceStyles.cardHeaderContainer}>
          <div
            className={`${createInvoiceStyles.cardIconContainer} ${createInvoiceIconColors.invoice}`}
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
          </div>
          <h2 className={createInvoiceStyles.cardTitle}>Invoice Details</h2>
        </div>

        <div className={createInvoiceStyles.gridCols3}>
          <div>
            <label className={createInvoiceStyles.label}>Invoice Number</label>
            <input
              value={invoice?.invoiceNumber || ""}
              onChange={(e) =>
                updateInvoiceField("invoiceNumber", e.target.value)
              }
              className={createInvoiceStyles.inputMedium}
            />
          </div>

          <div>
            <label className={createInvoiceStyles.label}>Invoice Date</label>
            <input
              type="date"
              value={invoice?.issueDate || ""}
              onChange={(e) => updateInvoiceField("issueDate", e.target.value)}
              className={createInvoiceStyles.input}
            />
          </div>

          <div>
            <label className={createInvoiceStyles.label}>Due Date</label>
            <input
              type="date"
              value={invoice?.dueDate || ""}
              onChange={(e) => updateInvoiceField("dueDate", e.target.value)}
              className={createInvoiceStyles.input}
            />
          </div>
        </div>

        {/* Currency and Status Section */}
        <div className={createInvoiceStyles.currencyStatusGrid}>
          {/* Currency Selection */}
          <div className="flex flex-col">
            <label className={createInvoiceStyles.labelWithMargin}>
              Currency
            </label>
            <div className={createInvoiceStyles.currencyContainer}>
              <button
                type="button"
                onClick={() => handleCurrencyChange("USD")}
                aria-pressed={invoice.currency === "USD"}
                className={`${createInvoiceStyles.currencyButton} ${invoice.currency === "USD"
                    ? createInvoiceStyles.currencyButtonActive1
                    : createInvoiceStyles.currencyButtonInactive
                  }`}
              >
                <span className={createInvoiceCustomStyles.currencySymbol}>
                  $
                </span>
                <div className="text-left">
                  <div className="font-medium">US Dollar</div>
                  <div className="text-xs opacity-70">USD</div>
                </div>
                {invoice.currency === "USD" && (
                  <Check className="w-4 h-4 ml-auto shrink-0" strokeWidth={2.5} aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCurrencyChange("EUR")}
                aria-pressed={invoice.currency === "EUR"}
                className={`${createInvoiceStyles.currencyButton} ${invoice.currency === "EUR"
                    ? createInvoiceStyles.currencyButtonActive2
                    : createInvoiceStyles.currencyButtonInactive
                  }`}
              >
                <span className={createInvoiceCustomStyles.currencySymbol}>
                  €
                </span>
                <div className="text-left">
                  <div className="font-medium">Euro</div>
                  <div className="text-xs opacity-70">EUR</div>
                </div>
                {invoice.currency === "EUR" && (
                  <Check className="w-4 h-4 ml-auto shrink-0" strokeWidth={2.5} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Status Selection */}
          <div className="flex flex-col">
            <label className={createInvoiceStyles.labelWithMargin}>
              Status
            </label>
            <div className={createInvoiceStyles.statusContainer}>
              {[
                { value: "draft", label: "Draft" },
                { value: "unpaid", label: "Unpaid" },
                { value: "paid", label: "Paid" },
                { value: "overdue", label: "Overdue" },
              ].map((status) => (
                <button
                  key={status.value}
                  type="button"
                  onClick={() => handleStatusChange(status.value)}
                  aria-pressed={invoice.status === status.value}
                  className={`${createInvoiceStyles.statusButton} ${invoice.status === status.value
                      ? createInvoiceStyles.statusButtonActive
                      : createInvoiceStyles.statusButtonInactive
                    }`}
                >
                  <StatusBadge
                    status={status.label}
                    size="default"
                    showIcon={true}
                    selected={invoice.status === status.value}
                  />
                </button>
              ))}
            </div>

            <div className={createInvoiceStyles.statusDropdown}>
              <select
                value={invoice.status}
                onChange={(e) => handleStatusChange(e.target.value)}
                className="w-full"
              >
                <option value="draft">Draft</option>
                <option value="unpaid">Unpaid</option>
                <option value="paid">Paid</option>
                <option value="overdue">Overdue</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {isAiRoute && (
        <div className={`${createInvoiceStyles.cardContainer} mb-6`}>
          <div className={createInvoiceStyles.cardHeaderContainer}>
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className={createInvoiceStyles.cardTitle}>AI Invoice Summary</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Paste or describe client info, items, quantities, prices, and currency — AI will fill the form below.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <label htmlFor="ai-invoice-summary" className={createInvoiceStyles.label}>
              Invoice prompt / summary
            </label>
            <textarea
              id="ai-invoice-summary"
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              disabled={aiLoading}
              rows={4}
              placeholder={`eg. A person wants a logo design for her organic brand "GreenVibe". Quoted for $120 for 2 logo options and $80 for a brand style guide.`}
              className={`${createInvoiceStyles.textarea} min-h-[110px]`}
            />

            {aiError && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-sm text-red-700 dark:text-red-300"
              >
                <div>{aiError}</div>
                {/quota|exhausted|resource_exhausted|overloaded|busy/i.test(aiError) && (
                  <div className="mt-1 text-xs text-red-600/80 dark:text-red-300/80">
                    Tip: Free-tier AI limits are reached quickly. Try again in a moment, or fill the fields manually below.
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={handleGenerateFromAI}
                disabled={aiLoading || !aiPrompt.trim()}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white text-sm font-semibold shadow-sm transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {aiLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate with AI</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Grid - left & right columns remain unchanged except they use `invoice` state */}
      <div className={createInvoiceStyles.mainGrid}>
        <div className={createInvoiceStyles.leftColumn}>
          {/* Bill From */}
          <div className={createInvoiceStyles.cardContainer}>
            <div className={createInvoiceStyles.cardHeaderWithButton}>
              <div className={createInvoiceStyles.cardHeaderLeft}>
                <div
                  className={`${createInvoiceStyles.cardIconContainer} ${createInvoiceIconColors.billFrom}`}
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
                <h3 className={createInvoiceStyles.cardTitle}>Bill From</h3>
              </div>
              {/* Save as Profile button removed */}
            </div>

            <div className={createInvoiceStyles.gridCols2}>
              <div>
                <label className={createInvoiceStyles.label}>
                  Business Name
                </label>
                <input
                  value={invoice?.fromBusinessName ?? ""}
                  onChange={(e) =>
                    updateInvoiceField("fromBusinessName", e.target.value)
                  }
                  placeholder="Your Business Name"
                  className={createInvoiceStyles.input}
                />
              </div>
              <div>
                <label className={createInvoiceStyles.label}>Email</label>
                <input
                  value={invoice?.fromEmail ?? ""}
                  onChange={(e) =>
                    updateInvoiceField("fromEmail", e.target.value)
                  }
                  placeholder="business@email.com"
                  className={createInvoiceStyles.input}
                />
              </div>
              <div className={createInvoiceStyles.gridColSpan2}>
                <label className={createInvoiceStyles.label}>Address</label>
                <textarea
                  value={invoice?.fromAddress ?? ""}
                  onChange={(e) =>
                    updateInvoiceField("fromAddress", e.target.value)
                  }
                  placeholder="Business Address"
                  rows={3}
                  className={createInvoiceStyles.textarea}
                />
              </div>
              <div>
                <label className={createInvoiceStyles.label}>Phone</label>
                <input
                  value={invoice?.fromPhone ?? ""}
                  onChange={(e) =>
                    updateInvoiceField("fromPhone", e.target.value)
                  }
                  placeholder="+1 (555) 123-4567"
                  className={createInvoiceStyles.input}
                />
              </div>
              <div>
                <label className={createInvoiceStyles.label}>Tax ID (EIN/VAT)</label>
                <input
                  value={invoice?.fromTaxId ?? invoice?.fromGst ?? ""}
                  onChange={(e) =>
                    updateInvoiceField("fromTaxId", e.target.value)
                  }
                  placeholder="12-3456789 (US EIN) or GB123456789 (EU VAT)"
                  className={createInvoiceStyles.input}
                />
              </div>
            </div>
          </div>

          {/* Bill To */}
          <div className={createInvoiceStyles.cardContainer}>
            <div className={createInvoiceStyles.cardHeaderContainer}>
              <div
                className={`${createInvoiceStyles.cardIconContainer} ${createInvoiceIconColors.billTo}`}
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <h3 className={createInvoiceStyles.cardTitle}>Bill To</h3>
            </div>

            <div className={createInvoiceStyles.gridCols2}>
              <div>
                <label className={createInvoiceStyles.label}>Client Name</label>
                <input
                  value={invoice?.client?.name || ""}
                  onChange={(e) => updateClient("name", e.target.value)}
                  placeholder="Client Name"
                  className={createInvoiceStyles.input}
                />
              </div>
              <div>
                <label className={createInvoiceStyles.label}>
                  Client Email
                </label>
                <input
                  value={invoice?.client?.email || ""}
                  onChange={(e) => updateClient("email", e.target.value)}
                  placeholder="client@email.com"
                  className={createInvoiceStyles.input}
                />
              </div>
              <div className={createInvoiceStyles.gridColSpan2}>
                <label className={createInvoiceStyles.label}>
                  Client Address
                </label>
                <textarea
                  value={invoice?.client?.address || ""}
                  onChange={(e) => updateClient("address", e.target.value)}
                  placeholder="Client Address"
                  rows={3}
                  className={createInvoiceStyles.textarea}
                />
              </div>
              <div>
                <label className={createInvoiceStyles.label}>
                  Client Phone
                </label>
                <input
                  value={invoice?.client?.phone || ""}
                  onChange={(e) => updateClient("phone", e.target.value)}
                  placeholder="+1 (555) 123-4567"
                  className={createInvoiceStyles.input}
                />
              </div>
            </div>
          </div>

          {/* Items */}
          <div className={createInvoiceStyles.cardContainer}>
            <div className={createInvoiceStyles.cardHeaderWithButton}>
              <div className={createInvoiceStyles.cardHeaderLeft}>
                <div className={`${createInvoiceStyles.cardIconContainer} ${createInvoiceIconColors.items}`}>
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
                  </svg>
                </div>
                <h3 className={createInvoiceStyles.cardTitle}>
                  Items & Services
                </h3>
              </div>
              <div className={createInvoiceStyles.currencyBadge}>
                All amounts in {invoice.currency}
              </div>
            </div>

            {/* Items list */}
            <div className={createInvoiceStyles.itemsListWrapper}>
              {items.map((it, idx) => {
                const totalValue =
                  Number(it?.qty || 0) * Number(it?.unitPrice || 0);
                const totalLabel = currencyFmt(totalValue, invoice.currency);

                return (
                  <div
                    key={it?.id ?? idx}
                    className={`${createInvoiceStyles.itemsTableRow} ${createInvoiceStyles.itemRow}`}
                  >
                    {/* Description */}
                    <div className={createInvoiceStyles.itemColDescription}>
                      <label
                        className={createInvoiceStyles.itemsFieldLabel}
                        htmlFor={`desc-${idx}`}
                      >
                        Description
                      </label>
                      <input
                        id={`desc-${idx}`}
                        className={createInvoiceStyles.itemsInput}
                        value={it?.description ?? ""}
                        onChange={(e) =>
                          updateItem(idx, "description", e.target.value)
                        }
                        placeholder="Item description"
                        title={it?.description ?? ""}
                        aria-label={`Item ${idx + 1} description`}
                      />
                    </div>

                    {/* Quantity */}
                    <div className={createInvoiceStyles.itemColQuantity}>
                      <label
                        className={createInvoiceStyles.itemsFieldLabel}
                        htmlFor={`qty-${idx}`}
                      >
                        Quantity
                      </label>
                      <input
                        id={`qty-${idx}`}
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        className={createInvoiceStyles.itemsNumberInput}
                        value={String(it?.qty ?? "")}
                        onChange={(e) => updateItem(idx, "qty", e.target.value)}
                        title={String(it?.qty ?? "")}
                        aria-label={`Item ${idx + 1} quantity`}
                      />
                    </div>

                    {/* Unit Price */}
                    <div className={createInvoiceStyles.itemColUnitPrice}>
                      <label
                        className={createInvoiceStyles.itemsFieldLabel}
                        htmlFor={`price-${idx}`}
                      >
                        Unit Price
                      </label>
                      <input
                        id={`price-${idx}`}
                        type="text"
                        inputMode="decimal"
                        className={createInvoiceStyles.itemsNumberInput}
                        value={String(it?.unitPrice ?? "")}
                        onChange={(e) =>
                          updateItem(idx, "unitPrice", e.target.value)
                        }
                        title={String(it?.unitPrice ?? "")}
                        aria-label={`Item ${idx + 1} unit price`}
                      />
                    </div>

                    {/* Total */}
                    <div className={createInvoiceStyles.itemColTotal}>
                      <label
                        className={createInvoiceStyles.itemsFieldLabel}
                        aria-hidden
                      >
                        Total
                      </label>
                      <div
                        className={createInvoiceStyles.itemsTotal}
                        title={totalLabel}
                        aria-label={`Item ${idx + 1} total`}
                      >
                        {totalLabel}
                      </div>
                    </div>

                    {/* Remove */}
                    <div className={createInvoiceStyles.itemColRemove}>
                      <button
                        type="button"
                        onClick={() => removeItem(idx)}
                        className={createInvoiceStyles.itemsRemoveButton}
                        aria-label={`Remove item ${idx + 1}`}
                        title="Remove item"
                      >
                        <DeleteIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6">
              <button
                onClick={addItem}
                className={createInvoiceStyles.addItemButton}
              >
                <AddIcon
                  className={`w-4 h-4 ${createInvoiceStyles.iconHover}`}
                />{" "}
                Add Item
              </button>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className={createInvoiceStyles.rightColumn}>
          {/* Logo & Branding */}
          <div className={createInvoiceStyles.cardSmallContainer}>
            <h3 className={createInvoiceStyles.cardSubtitle}>Branding</h3>

            <div className="space-y-4">
              <div>
                <label className={createInvoiceStyles.label}>
                  Company Logo
                </label>
                <div className={createInvoiceStyles.uploadSmallArea}>
                  {invoice?.logoDataUrl ? (
                    <div className={createInvoiceStyles.imagePreviewContainer}>
                      <div className={createInvoiceStyles.logoPreview}>
                        {brokenImages.logo ? (
                          <div className="flex flex-col items-center justify-center gap-1.5 text-slate-400 dark:text-slate-500 p-3 text-center">
                            <ImageOff className="w-7 h-7" />
                            <span className="text-xs font-medium">
                              Logo unavailable — click Change to re-upload
                            </span>
                          </div>
                        ) : (
                          <img
                            src={invoice.logoDataUrl}
                            alt="logo"
                            className="object-contain w-full h-full"
                            onError={() => {
                              setBrokenImages((prev) => ({
                                ...prev,
                                logo: true,
                              }));
                              console.warn(
                                "[CreateInvoice] failed to load logo preview:",
                                invoice.logoDataUrl
                              );
                            }}
                          />
                        )}
                      </div>
                      <div className={createInvoiceStyles.buttonGroup}>
                        <label
                          className={`${createInvoiceStyles.changeButton} ${
                            uploadingImages.logo ? "opacity-60 pointer-events-none" : ""
                          }`}
                        >
                          {uploadingImages.logo ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" /> Uploading...
                            </>
                          ) : (
                            <>
                              <UploadIcon className="w-4 h-4" /> Change
                            </>
                          )}
                          <input
                            type="file"
                            accept="image/*"
                            disabled={uploadingImages.logo}
                            onChange={(e) =>
                              handleImageUpload(
                                e.target.files && e.target.files[0],
                                "logo"
                              )
                            }
                            className="hidden"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => removeImage("logo")}
                          className={createInvoiceStyles.removeButton}
                        >
                          <DeleteIcon className="w-4 h-4" /> Remove
                        </button>
                      </div>
                    </div>
                  ) : (
                    <label className="cursor-pointer block">
                      <div
                        className={`${createInvoiceStyles.imagePreviewContainer} ${createInvoiceStyles.hoverScale}`}
                      >
                        <div
                          className={createInvoiceStyles.uploadIconContainer}
                        >
                          {uploadingImages.logo ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                          ) : (
                            <UploadIcon className="w-5 h-5" />
                          )}
                        </div>
                        <div>
                          <p className={createInvoiceStyles.uploadTextTitle}>
                            {uploadingImages.logo ? "Uploading..." : "Upload Logo"}
                          </p>
                          <p className={createInvoiceStyles.uploadTextSubtitle}>
                            PNG, JPG up to 5MB
                          </p>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          disabled={uploadingImages.logo}
                          onChange={(e) =>
                            handleImageUpload(
                              e.target.files && e.target.files[0],
                              "logo"
                            )
                          }
                          className="hidden"
                        />
                      </div>
                    </label>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Summary & Tax */}
          <div className={createInvoiceStyles.cardSmallContainer}>
            <h3 className={createInvoiceStyles.cardSubtitle}>Summary & Tax</h3>
            <div className="space-y-4">
              <div className={createInvoiceStyles.summaryRow}>
                <div className={createInvoiceStyles.summaryLabel}>Subtotal</div>
                <div className={createInvoiceStyles.summaryValue}>
                  {currencyFmt(totals.subtotal, invoice.currency)}
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className={createInvoiceStyles.label}>
                    Tax Percentage
                  </label>
                  <input
                    type="number"
                    value={invoice.taxPercent ?? 18}
                    onChange={(e) =>
                      updateInvoiceField(
                        "taxPercent",
                        Number(e.target.value || 0)
                      )
                    }
                    className={createInvoiceStyles.inputCenter}
                    min="0"
                    max="100"
                    step="0.1"
                  />
                </div>

                <div className={createInvoiceStyles.taxRow}>
                  <div className="text-sm text-gray-600 dark:text-slate-400">Tax Amount</div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {currencyFmt(totals.tax, invoice.currency)}
                  </div>
                </div>
              </div>

              <div className={createInvoiceStyles.totalRow}>
                <div className={createInvoiceStyles.totalLabel}>Total</div>
                <div className={createInvoiceStyles.totalValue}>
                  {currencyFmt(totals.total, invoice.currency)}
                </div>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className={createInvoiceStyles.cardSmallContainer}>
            <h3 className={createInvoiceStyles.cardSubtitle}>Notes & Payment Terms</h3>
            <div>
              <label className={createInvoiceStyles.label}>Notes for client</label>
              <textarea
                value={invoice?.notes || ""}
                onChange={(e) => updateInvoiceField("notes", e.target.value)}
                className={createInvoiceStyles.textarea}
                rows={4}
                placeholder="Payment terms, bank details, thank you note, or any additional information..."
              />
              <p className="text-xs text-gray-500 dark:text-slate-400 mt-2">These notes appear on the invoice preview and PDF.</p>
            </div>
          </div>

          {/* Stamp & Signature */}
          <div className={createInvoiceStyles.cardSmallContainer}>
            <h3 className={createInvoiceStyles.cardSubtitle}>
              Stamp & Signature
            </h3>

            <div className="space-y-6">
              {/* Stamp */}
              <div>
                <label className={createInvoiceStyles.label}>
                  Digital Stamp
                </label>
                <div className={createInvoiceStyles.uploadSmallArea}>
                  {invoice.stampDataUrl ? (
                    <div className={createInvoiceStyles.imagePreviewContainer}>
                      <div className={createInvoiceStyles.stampPreview}>
                        {brokenImages.stamp ? (
                          <div className="flex flex-col items-center justify-center gap-1.5 text-slate-400 dark:text-slate-500 p-3 text-center">
                            <ImageOff className="w-6 h-6" />
                            <span className="text-xs font-medium">
                              Stamp unavailable — click Change to re-upload
                            </span>
                          </div>
                        ) : (
                          <img
                            src={invoice.stampDataUrl}
                            alt="stamp"
                            className="object-contain w-full h-full"
                            onError={() => {
                              setBrokenImages((prev) => ({
                                ...prev,
                                stamp: true,
                              }));
                              console.warn(
                                "[CreateInvoice] failed to load stamp preview:",
                                invoice.stampDataUrl
                              );
                            }}
                          />
                        )}
                      </div>
                      <div className={createInvoiceStyles.buttonGroup}>
                        <label
                          className={`${createInvoiceStyles.changeButton} ${
                            uploadingImages.stamp ? "opacity-60 pointer-events-none" : ""
                          }`}
                        >
                          {uploadingImages.stamp ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" /> Uploading...
                            </>
                          ) : (
                            <>
                              <UploadIcon className="w-4 h-4" /> Change
                            </>
                          )}
                          <input
                            type="file"
                            accept="image/*"
                            disabled={uploadingImages.stamp}
                            onChange={(e) =>
                              handleImageUpload(
                                e.target.files && e.target.files[0],
                                "stamp"
                              )
                            }
                            className="hidden"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => removeImage("stamp")}
                          className={createInvoiceStyles.removeButton}
                        >
                          <DeleteIcon className="w-4 h-4" /> Remove
                        </button>
                      </div>
                    </div>
                  ) : (
                    <label className="cursor-pointer block">
                      <div
                        className={`${createInvoiceStyles.imagePreviewContainer} ${createInvoiceStyles.hoverScale}`}
                      >
                        <div
                          className={
                            createInvoiceStyles.uploadSmallIconContainer
                          }
                        >
                          {uploadingImages.stamp ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <UploadIcon className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <p className={createInvoiceStyles.uploadTextTitle}>
                            {uploadingImages.stamp ? "Uploading..." : "Upload Stamp"}
                          </p>
                          <p className={createInvoiceStyles.uploadTextSubtitle}>
                            PNG with transparency
                          </p>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          disabled={uploadingImages.stamp}
                          onChange={(e) =>
                            handleImageUpload(
                              e.target.files && e.target.files[0],
                              "stamp"
                            )
                          }
                          className="hidden"
                        />
                      </div>
                    </label>
                  )}
                </div>
              </div>

              {/* Signature */}
              <div>
                <label className={createInvoiceStyles.label}>
                  Digital Signature
                </label>
                <div className={createInvoiceStyles.uploadSmallArea}>
                  {invoice.signatureDataUrl ? (
                    <div className={createInvoiceStyles.imagePreviewContainer}>
                      <div className={createInvoiceStyles.signaturePreview}>
                        {brokenImages.signature ? (
                          <div className="flex flex-col items-center justify-center gap-1.5 text-slate-400 dark:text-slate-500 p-3 text-center">
                            <ImageOff className="w-6 h-6" />
                            <span className="text-xs font-medium">
                              Signature unavailable — click Change to re-upload
                            </span>
                          </div>
                        ) : (
                          <img
                            src={invoice.signatureDataUrl}
                            alt="signature"
                            className="object-contain w-full h-full"
                            onError={() => {
                              setBrokenImages((prev) => ({
                                ...prev,
                                signature: true,
                              }));
                              console.warn(
                                "[CreateInvoice] failed to load signature preview:",
                                invoice.signatureDataUrl
                              );
                            }}
                          />
                        )}
                      </div>
                      <div className={createInvoiceStyles.buttonGroup}>
                        <label
                          className={`${createInvoiceStyles.changeButton} ${
                            uploadingImages.signature ? "opacity-60 pointer-events-none" : ""
                          }`}
                        >
                          {uploadingImages.signature ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" /> Uploading...
                            </>
                          ) : (
                            <>
                              <UploadIcon className="w-4 h-4" /> Change
                            </>
                          )}
                          <input
                            type="file"
                            accept="image/*"
                            disabled={uploadingImages.signature}
                            onChange={(e) =>
                              handleImageUpload(
                                e.target.files && e.target.files[0],
                                "signature"
                              )
                            }
                            className="hidden"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => removeImage("signature")}
                          className={createInvoiceStyles.removeButton}
                        >
                          <DeleteIcon className="w-4 h-4" /> Remove
                        </button>
                      </div>
                    </div>
                  ) : (
                    <label className="cursor-pointer block">
                      <div
                        className={`${createInvoiceStyles.imagePreviewContainer} ${createInvoiceStyles.hoverScale}`}
                      >
                        <div
                          className={
                            createInvoiceStyles.uploadSmallIconContainer
                          }
                        >
                          {uploadingImages.signature ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <UploadIcon className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <p className={createInvoiceStyles.uploadTextTitle}>
                            {uploadingImages.signature ? "Uploading..." : "Upload Signature"}
                          </p>
                          <p className={createInvoiceStyles.uploadTextSubtitle}>
                            PNG with transparency
                          </p>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          disabled={uploadingImages.signature}
                          onChange={(e) =>
                            handleImageUpload(
                              e.target.files && e.target.files[0],
                              "signature"
                            )
                          }
                          className="hidden"
                        />
                      </div>
                    </label>
                  )}
                </div>

                {/* Signature Details */}
                <div className="mt-4 space-y-3">
                  <div>
                    <label className={createInvoiceStyles.label}>
                      Signature Owner Name
                    </label>
                    <input
                      placeholder="John Doe"
                      value={invoice.signatureName || ""}
                      onChange={(e) =>
                        updateInvoiceField("signatureName", e.target.value)
                      }
                      className={`${createInvoiceStyles.inputSmall} ${createInvoiceCustomStyles.inputPlaceholder}`}
                    />
                  </div>
                  <div>
                    <label className={createInvoiceStyles.label}>
                      Signature Title / Designation
                    </label>
                    <input
                      placeholder="Director / CEO"
                      value={invoice.signatureTitle || ""}
                      onChange={(e) =>
                        updateInvoiceField("signatureTitle", e.target.value)
                      }
                      className={`${createInvoiceStyles.inputSmall} ${createInvoiceCustomStyles.inputPlaceholder}`}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>{" "}
      {/* end main grid */}
    </div>
  );
}
