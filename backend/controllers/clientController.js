import mongoose from "mongoose";
import Client from "../models/clientModel.js";

function isObjectId(val) {
  return typeof val === "string" && /^[0-9a-fA-F]{24}$/.test(val);
}

// GET /api/clients
export async function getClients(req, res) {
  try {
    const q = { owner: req.userId };
    if (req.query.search) {
      const s = String(req.query.search).trim();
      q.$or = [
        { name: { $regex: s, $options: "i" } },
        { email: { $regex: s, $options: "i" } },
        { company: { $regex: s, $options: "i" } },
      ];
    }

    const allowedSort = new Set(["name", "email", "company", "createdAt"]);
    const sortBy = allowedSort.has(req.query.sortBy) ? req.query.sortBy : "createdAt";
    const sortDir = req.query.sortDir === "asc" ? 1 : -1;

    const hasPagination = req.query.page !== undefined || req.query.limit !== undefined;
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 20));

    const total = await Client.countDocuments(q);
    let query = Client.find(q).sort({ [sortBy]: sortDir });
    if (hasPagination) {
      query = query.skip((page - 1) * limit).limit(limit);
    }

    const clients = await query.lean();
    return res.status(200).json({
      success: true,
      data: clients,
      pagination: {
        total,
        page,
        limit: hasPagination ? limit : total || 1,
        totalPages: hasPagination ? Math.max(1, Math.ceil(total / limit)) : 1,
      },
    });
  } catch (err) {
    console.error("getClients error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

// GET /api/clients/:id
export async function getClientById(req, res) {
  try {
    const { id } = req.params;
    if (!isObjectId(id)) {
      return res.status(400).json({ success: false, message: "Invalid client ID" });
    }

    const client = await Client.findById(id).lean();
    if (!client) {
      return res.status(404).json({ success: false, message: "Client not found" });
    }
    if (client.owner !== req.userId) {
      return res.status(403).json({ success: false, message: "Forbidden: Not your client" });
    }

    return res.status(200).json({ success: true, data: client });
  } catch (err) {
    console.error("getClientById error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

// POST /api/clients
export async function createClient(req, res) {
  try {
    const { name, email, phone, company, address, taxId, notes } = req.body || {};
    if (!name || !String(name).trim()) {
      return res.status(400).json({ success: false, message: "Client name is required" });
    }

    const client = await Client.create({
      owner: req.userId,
      name: String(name).trim(),
      email: email ? String(email).trim().toLowerCase() : "",
      phone: phone ? String(phone).trim() : "",
      company: company ? String(company).trim() : "",
      address: address ? String(address).trim() : "",
      taxId: taxId ? String(taxId).trim() : "",
      notes: notes ? String(notes).trim() : "",
    });

    return res.status(201).json({
      success: true,
      data: client,
      message: "Client created",
    });
  } catch (err) {
    console.error("createClient error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

// PUT /api/clients/:id
export async function updateClient(req, res) {
  try {
    const { id } = req.params;
    if (!isObjectId(id)) {
      return res.status(400).json({ success: false, message: "Invalid client ID" });
    }

    const existing = await Client.findById(id);
    if (!existing) {
      return res.status(404).json({ success: false, message: "Client not found" });
    }
    if (existing.owner !== req.userId) {
      return res.status(403).json({ success: false, message: "Forbidden: Not your client" });
    }

    const { name, email, phone, company, address, taxId, notes } = req.body || {};
    if (name !== undefined) {
      const trimmed = String(name).trim();
      if (!trimmed) {
        return res.status(400).json({ success: false, message: "Client name cannot be empty" });
      }
      existing.name = trimmed;
    }
    if (email !== undefined) existing.email = String(email).trim().toLowerCase();
    if (phone !== undefined) existing.phone = String(phone).trim();
    if (company !== undefined) existing.company = String(company).trim();
    if (address !== undefined) existing.address = String(address).trim();
    if (taxId !== undefined) existing.taxId = String(taxId).trim();
    if (notes !== undefined) existing.notes = String(notes).trim();

    await existing.save();
    return res.status(200).json({
      success: true,
      data: existing,
      message: "Client updated",
    });
  } catch (err) {
    console.error("updateClient error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

// DELETE /api/clients/:id
export async function deleteClient(req, res) {
  try {
    const { id } = req.params;
    if (!isObjectId(id)) {
      return res.status(400).json({ success: false, message: "Invalid client ID" });
    }

    const existing = await Client.findById(id);
    if (!existing) {
      return res.status(404).json({ success: false, message: "Client not found" });
    }
    if (existing.owner !== req.userId) {
      return res.status(403).json({ success: false, message: "Forbidden: Not your client" });
    }

    await Client.findByIdAndDelete(id);
    return res.status(200).json({
      success: true,
      message: "Client deleted",
    });
  } catch (err) {
    console.error("deleteClient error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}
