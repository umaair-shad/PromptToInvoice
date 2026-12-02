"use client";

import React, { useCallback, useEffect, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Pencil, Plus, Search, Trash2, Users, X } from "lucide-react";
import { invoicesStyles } from "@/assets/dummyStyles";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { API_BASE } from "@/lib/api";
import { useDebouncedValue } from "@/lib/useDebounce";

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  company: "",
  address: "",
  taxId: "",
  notes: "",
};

export default function ClientsPage() {
  const { getToken } = useAuth();
  const toast = useToast();

  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 350);
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortDir, setSortDir] = useState("desc");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 8, totalPages: 1 });

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const fetchClients = useCallback(async (signal) => {
    try {
      const token = await getToken();
      const params = new URLSearchParams({
        page: String(page),
        limit: "8",
        sortBy,
        sortDir,
      });
      if (debouncedSearch.trim()) {
        params.set("search", debouncedSearch.trim());
      }
      const res = await fetch(`${API_BASE}/api/clients?${params.toString()}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        signal,
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success) {
        setClients(Array.isArray(json.data) ? json.data : []);
        if (json.pagination) {
          setPagination(json.pagination);
        }
      }
    } catch (err) {
      if (err?.name !== "AbortError") {
        toast.error("Failed to load clients");
      }
    } finally {
      setLoading(false);
    }
  }, [getToken, debouncedSearch, page, sortBy, sortDir, toast]);

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      await fetchClients(controller.signal);
    })();
    return () => controller.abort();
  }, [fetchClients]);

  const handleSort = (key) => {
    if (sortBy === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(key);
      setSortDir("asc");
    }
    setPage(1);
  };

  const renderSortIcon = (key) => {
    if (sortBy !== key) return <ArrowUpDown className="w-3.5 h-3.5 opacity-50" />;
    return sortDir === "asc" ? (
      <ArrowUp className="w-3.5 h-3.5 text-[#2563EB] dark:text-blue-400" />
    ) : (
      <ArrowDown className="w-3.5 h-3.5 text-[#2563EB] dark:text-blue-400" />
    );
  };

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (client) => {
    setEditingId(client._id);
    setForm({
      name: client.name || "",
      email: client.email || "",
      phone: client.phone || "",
      company: client.company || "",
      address: client.address || "",
      taxId: client.taxId || "",
      notes: client.notes || "",
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Client name is required");
      return;
    }
    setSaving(true);
    try {
      const token = await getToken();
      const url = editingId
        ? `${API_BASE}/api/clients/${editingId}`
        : `${API_BASE}/api/clients`;
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(form),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to save client");
      }

      toast.success(editingId ? "Client updated" : "Client created");
      setModalOpen(false);
      fetchClients();
    } catch (err) {
      toast.error(err?.message || "Failed to save client");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (client) => {
    if (!window.confirm(`Delete client "${client.name}"?`)) return;
    try {
      const token = await getToken();
      const res = await fetch(`${API_BASE}/api/clients/${client._id}`, {
        method: "DELETE",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to delete client");
      }
      toast.success("Client deleted");
      setClients((prev) => prev.filter((c) => c._id !== client._id));
    } catch (err) {
      toast.error(err?.message || "Failed to delete client");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-[24px] sm:text-[28px] font-bold tracking-[-0.03em] text-slate-900 dark:text-white">
            Clients
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage your saved client directory for faster invoicing.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 px-4 h-10 rounded-[10px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13px] font-semibold shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Client</span>
        </button>
      </div>

      {/* Search & Sort */}
      <div className="bg-white dark:bg-slate-900 rounded-[16px] p-4 border border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search by name, email, or company..."
            className="w-full h-10 rounded-[10px] border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 pl-10 pr-4 text-[13px] text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB]"
          />
        </div>
      </div>

      {/* Clients Table — unified with Invoices table design */}
      <div className={invoicesStyles.tableCard}>
        <div className={invoicesStyles.tableHeader}>
          <div className={invoicesStyles.tableHeaderContent}>
            <div>
              <h3 className={invoicesStyles.tableTitle}>All Clients</h3>
            </div>
          </div>
        </div>
        {loading ? (
          <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            Loading clients...
          </div>
        ) : clients.length === 0 ? (
          <div className="px-6 py-14 text-center space-y-3">
            <div className="w-12 h-12 mx-auto rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
              <Users className="w-6 h-6" />
            </div>
            <div className="text-sm font-medium text-slate-700 dark:text-slate-200">
              No clients yet
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
              Add your first client to keep billing details organized.
            </p>
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#2563EB] dark:text-blue-400 hover:underline"
            >
              <Plus className="w-4 h-4" />
              <span>Add Client</span>
            </button>
          </div>
        ) : (
          <div className={invoicesStyles.tableContainer}>
            <table className={invoicesStyles.table}>
              <thead className={invoicesStyles.tableHead}>
                <tr>
                  <th
                    onClick={() => handleSort("name")}
                    className={invoicesStyles.tableHeaderCell}
                  >
                    <span className={invoicesStyles.tableHeaderInner}>
                      <span>Client</span>
                      {renderSortIcon("name")}
                    </span>
                  </th>
                  <th
                    onClick={() => handleSort("company")}
                    className={invoicesStyles.tableHeaderCell}
                  >
                    <span className={invoicesStyles.tableHeaderInner}>
                      <span>Company</span>
                      {renderSortIcon("company")}
                    </span>
                  </th>
                  <th className={invoicesStyles.tableHeaderCell}>
                    Phone
                  </th>
                  <th className={invoicesStyles.tableHeaderCell}>
                    Tax ID
                  </th>
                  <th className={invoicesStyles.tableHeaderCellRight}>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className={invoicesStyles.tableBody}>
                {clients.map((client) => (
                  <tr
                    key={client._id}
                    className={invoicesStyles.tableRow}
                  >
                    <td className={invoicesStyles.clientCell}>
                      <div className={invoicesStyles.clientContainer}>
                        <div className={invoicesStyles.clientAvatar}>
                          {(client.name || "C").charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <div className={invoicesStyles.clientInfo}>
                            {client.name}
                          </div>
                          <div className={invoicesStyles.clientEmail}>
                            {client.email || "—"}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-[13px] text-slate-700 dark:text-slate-300">
                      {client.company || "—"}
                    </td>
                    <td className="px-5 py-3.5 text-[13px] text-slate-600 dark:text-slate-400">
                      {client.phone || "—"}
                    </td>
                    <td className="px-5 py-3.5 text-[13px] text-slate-600 dark:text-slate-400">
                      {client.taxId || "—"}
                    </td>
                    <td className={invoicesStyles.actionsCell}>
                      <div className={invoicesStyles.actionsContainer}>
                        <button
                          type="button"
                          onClick={() => openEdit(client)}
                          className={invoicesStyles.viewButton}
                        >
                          <Pencil className={invoicesStyles.buttonIcon} />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(client)}
                          className="inline-flex items-center gap-1.5 px-3 h-8 text-[12px] font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-[8px] transition-colors duration-150"
                        >
                          <Trash2 className={invoicesStyles.buttonIcon} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {pagination.totalPages > 1 && (
              <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>
                  Page <strong className="text-slate-900 dark:text-white">{pagination.page}</strong> of{" "}
                  <strong className="text-slate-900 dark:text-white">{pagination.totalPages}</strong> ({pagination.total} clients)
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 px-3 h-8 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    disabled={page >= pagination.totalPages}
                    onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                    className="inline-flex items-center gap-1 px-3 h-8 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                {editingId ? "Edit Client" : "Add Client"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Name *
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Acme Corp"
                    className="w-full rounded-[10px] border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="billing@acme.com"
                    className="w-full rounded-[10px] border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Company
                  </label>
                  <input
                    value={form.company}
                    onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                    placeholder="Acme Inc."
                    className="w-full rounded-[10px] border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Phone
                  </label>
                  <input
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    placeholder="+1 555-0100"
                    className="w-full rounded-[10px] border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Address
                </label>
                <input
                  value={form.address}
                  onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                  placeholder="123 Main St, New York, NY"
                  className="w-full rounded-[10px] border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Tax ID / VAT / EIN
                </label>
                <input
                  value={form.taxId}
                  onChange={(e) => setForm((f) => ({ ...f, taxId: e.target.value }))}
                  placeholder="EIN or VAT number"
                  className="w-full rounded-[10px] border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold disabled:opacity-60"
                >
                  {saving ? "Saving..." : editingId ? "Update Client" : "Create Client"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
