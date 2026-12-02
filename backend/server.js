import express from "express";
import cors from "cors";
import "dotenv/config";
import { connectDB } from "./config/db.js";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import authRouter from "./routes/authRouter.js";
import invoiceRouter from "./routes/invoiceRouter.js";
import businessProfileRouter from "./routes/businessProfileRouter.js";
import aiInvoiceRouter from "./routes/aiInvoiceRouter.js";
import clientRouter from "./routes/clientRouter.js";

const app = express();
app.set("trust proxy", 1);
const port = process.env.PORT || 4000;

function normalizeOrigin(url) {
  return String(url || "")
    .trim()
    .replace(/^["']|["']$/g, "")
    .replace(/\/+$/, "");
}

function getAllowedOrigins() {
  const origins = new Set([
    "http://localhost:5173",
    "http://127.0.0.1:5173",
  ]);
  if (process.env.FRONTEND_URL) {
    origins.add(normalizeOrigin(process.env.FRONTEND_URL));
  }
  if (process.env.CORS_ORIGINS) {
    process.env.CORS_ORIGINS.split(",")
      .map(normalizeOrigin)
      .filter(Boolean)
      .forEach((o) => origins.add(o));
  }
  return origins;
}

// MIDDLEWARE
app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      const normalized = normalizeOrigin(origin);
      if (getAllowedOrigins().has(normalized)) {
        return callback(null, true);
      }
      console.warn(`[CORS] Blocked origin: ${origin}. Set FRONTEND_URL or CORS_ORIGINS in env.`);
      return callback(null, false);
    },
    credentials: true,
    optionsSuccessStatus: 204,
  }),
);
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ limit: "20mb", extended: true }));

// ROUTES
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
app.use("/uploads", express.static(uploadsDir));

app.use("/api/auth", authRouter);
app.use("/api/invoices", invoiceRouter);
app.use("/api/businessProfile", businessProfileRouter);
app.use("/api/clients", clientRouter);
app.use("/api/ai", aiInvoiceRouter);

app.get("/api/health", (req, res) => {
  res.status(200).json({ ok: true, status: "healthy" });
});

app.get("/", (req, res) => {
  res.send("API WORKING");
});

if (process.env.NODE_ENV !== "test") {
  connectDB();
  app.listen(port, () => {
    console.log(`Server Started on http://localhost:${port}`);
  });
}

export default app;
