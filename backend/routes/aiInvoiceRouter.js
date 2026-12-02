import express from "express";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const aiInvoiceRouter = express.Router();

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
  console.warn("No Gemini API key found in .env");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const MODEL_CANDIDATES = [
  "gemini-3.5-flash-lite",
  "gemini-3.5-flash",
  "gemini-flash-lite-latest",
  "gemini-3.8-flash",
  "gemini-flash-latest",
];

const MAX_PROMPT_LENGTH = 4000;

function buildInvoicePrompt(promptText) {
  const invoiceTemplate = {
    invoiceNumber: `INV-${Math.floor(Math.random() * 9000) + 1000}`,
    issueDate: new Date().toISOString().slice(0, 10),
    dueDate: "",
    fromBusinessName: "",
    fromEmail: "",
    fromAddress: "",
    fromPhone: "",
    client: { name: "", email: "", address: "", phone: "" },
    items: [{ id: "1", description: "", qty: 1, unitPrice: 0 }],
    currency: "USD",
    taxPercent: 0,
    notes: "",
  };

  return `
You are an invoice generation assistant.

Task:
- Analyze the user's input text.
- Return ONLY a valid JSON object. No markdown, no code fences, no explanation.
- Include every field from the schema. Use empty string for unknown text fields.
- Use 0 for unknown numeric fields. Do not guess financial values.
- Dates must be YYYY-MM-DD or empty string.
- currency must be USD or EUR when clear, otherwise USD.
- qty and unitPrice must be numbers >= 0.
- taxPercent must be a number between 0 and 100.

Schema:
${JSON.stringify(invoiceTemplate, null, 2)}

User input:
${promptText}

Return JSON only.
`.trim();
}

function extractTextFromResponse(response) {
  if (!response) return "";
  if (typeof response.text === "string" && response.text.trim()) return response.text.trim();
  const candidates = response?.candidates;
  if (Array.isArray(candidates)) {
    for (const candidate of candidates) {
      const parts = candidate?.content?.parts;
      if (Array.isArray(parts)) {
        const joined = parts
          .map((p) => (typeof p?.text === "string" ? p.text : ""))
          .filter(Boolean)
          .join("\n")
          .trim();
        if (joined) return joined;
      }
    }
  }
  return "";
}

function classifyGeminiError(err) {
  const raw = err?.message || err?.error?.message || err?.response?.data?.error?.message || String(err);
  const text = String(raw);
  if (text.includes("reported as leaked") || text.includes("PERMISSION_DENIED")) {
    return { type: "LEAKED_KEY", message: "The AI service is currently unavailable. Please contact support." };
  }
  if (text.includes("RESOURCE_EXHAUSTED") || text.includes("quota") || text.includes("429")) {
    return { type: "QUOTA_EXCEEDED", message: "The AI service is busy right now. Please try again in a moment." };
  }
  if (text.includes("NOT_FOUND") || text.includes("not found for API version") || text.includes("is not found")) {
    return { type: "MODEL_NOT_FOUND", message: "The AI service is temporarily unavailable. Please try again." };
  }
  if (text.includes("API key not valid") || text.includes("invalid API key")) {
    return { type: "INVALID_KEY", message: "The AI service is not configured correctly. Please contact support." };
  }
  if (text.includes("UNAVAILABLE") || text.includes("503") || text.includes("overloaded")) {
    return { type: "UNAVAILABLE", message: "The AI service is temporarily overloaded. Please try again in a moment." };
  }
  if (text.includes("fetch failed") || text.includes("ENOTFOUND") || text.includes("ECONNREFUSED")) {
    return { type: "NETWORK", message: "Unable to reach the AI service right now. Please try again." };
  }
  if (text.includes("timed out") || text.includes("timeout") || text.includes("ETIMEDOUT")) {
    return { type: "TIMEOUT", message: "The AI request timed out. Please try again." };
  }
  return { type: "UNKNOWN", message: "We couldn't generate the invoice draft right now. Please try again." };
}

async function tryGenerateWithModel(modelName, prompt) {
  const response = await ai.models.generateContent({
    model: modelName,
    contents: prompt,
  });
  const text = extractTextFromResponse(response);
  if (!text || !text.trim()) throw new Error(`Empty response from model ${modelName}`);
  return { text: text.trim(), modelName };
}

function extractJsonObject(text) {
  const firstBrace = text.indexOf("{");
  const lastBrace = text.lastIndexOf("}");
  if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) return null;
  return text.slice(firstBrace, lastBrace + 1);
}

function asString(value, max = 500) {
  if (value === undefined || value === null) return "";
  return String(value).trim().slice(0, max);
}

function asNumber(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function isYmd(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function sanitizeGeneratedInvoice(raw) {
  const obj = raw && typeof raw === "object" ? raw : {};
  const clientObj = obj.client && typeof obj.client === "object" ? obj.client : {};
  const currencyRaw = asString(obj.currency, 10).toUpperCase();
  const currency = currencyRaw === "EUR" ? "EUR" : "USD";

  const itemsRaw = Array.isArray(obj.items) ? obj.items : [];
  const items = itemsRaw.slice(0, 50).map((item, index) => {
    const it = item && typeof item === "object" ? item : {};
    const qty = Math.max(0, asNumber(it.qty, 1));
    const unitPrice = Math.max(0, asNumber(it.unitPrice, 0));
    return {
      id: asString(it.id, 50) || String(index + 1),
      description: asString(it.description, 500),
      qty: Number.isFinite(qty) && qty > 0 ? qty : 1,
      unitPrice: Number.isFinite(unitPrice) ? unitPrice : 0,
    };
  }).filter((it) => it.description || it.unitPrice > 0 || it.qty !== 1);

  const safeItems = items.length
    ? items
    : [{ id: "1", description: "", qty: 1, unitPrice: 0 }];

  const taxPercentRaw = asNumber(obj.taxPercent, 0);
  const taxPercent = Math.min(100, Math.max(0, taxPercentRaw));

  return {
    invoiceNumber: asString(obj.invoiceNumber, 60),
    issueDate: isYmd(asString(obj.issueDate, 20)) ? asString(obj.issueDate, 20) : new Date().toISOString().slice(0, 10),
    dueDate: isYmd(asString(obj.dueDate, 20)) ? asString(obj.dueDate, 20) : "",
    fromBusinessName: asString(obj.fromBusinessName, 200),
    fromEmail: asString(obj.fromEmail, 200),
    fromAddress: asString(obj.fromAddress, 500),
    fromPhone: asString(obj.fromPhone, 60),
    client: {
      name: asString(clientObj.name, 200),
      email: asString(clientObj.email, 200),
      address: asString(clientObj.address, 500),
      phone: asString(clientObj.phone, 60),
    },
    items: safeItems,
    currency,
    taxPercent,
    notes: asString(obj.notes, 2000),
  };
}

aiInvoiceRouter.post("/generate", async (req, res) => {
  try {
    if (!API_KEY) {
      return res.status(503).json({
        success: false,
        message: "AI generation is not configured. Please contact support.",
      });
    }

    const { prompt } = req.body || {};
    const promptText = String(prompt || "").trim();

    if (!promptText) {
      return res.status(400).json({ success: false, message: "Please describe the invoice you want to create." });
    }
    if (promptText.length > MAX_PROMPT_LENGTH) {
      return res.status(400).json({ success: false, message: `Prompt is too long. Please keep it under ${MAX_PROMPT_LENGTH} characters.` });
    }

    const fullPrompt = buildInvoicePrompt(promptText);

    let lastText = null;
    let usedModel = null;
    let lastError = null;

    for (const modelName of MODEL_CANDIDATES) {
      try {
        const result = await tryGenerateWithModel(modelName, fullPrompt);
        lastText = result.text;
        usedModel = result.modelName;
        break;
      } catch (err) {
        lastError = err;
        const classified = classifyGeminiError(err);
        if (classified.type === "LEAKED_KEY" || classified.type === "INVALID_KEY") {
          return res.status(503).json({ success: false, message: classified.message });
        }
        console.warn(`AI model ${modelName} failed:`, classified.type, err?.message || err);
      }
    }

    if (!lastText) {
      const classified = classifyGeminiError(lastError);
      return res.status(502).json({ success: false, message: classified.message });
    }

    const jsonText = extractJsonObject(lastText);
    if (!jsonText) {
      console.error("AI returned non-JSON response", { model: usedModel });
      return res.status(502).json({
        success: false,
        message: "The AI returned an unreadable draft. Please try again or rephrase your prompt.",
      });
    }

    let parsed;
    try {
      parsed = JSON.parse(jsonText);
    } catch (parseErr) {
      console.error("Failed to parse AI JSON:", parseErr?.message);
      return res.status(502).json({
        success: false,
        message: "The AI returned an invalid draft. Please try again.",
      });
    }

    const data = sanitizeGeneratedInvoice(parsed);
    return res.status(200).json({ success: true, model: usedModel, data });
  } catch (err) {
    console.error("AI invoice generation error:", err?.message || err);
    return res.status(500).json({
      success: false,
      message: "Something went wrong while generating the invoice. Please try again.",
    });
  }
});

export default aiInvoiceRouter;
