import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import jwt from "jsonwebtoken";

process.env.NODE_ENV = "test";

vi.mock("../config/db.js", () => ({
  connectDB: vi.fn(),
}));

const mockUserFindOne = vi.fn();
const mockUserFindById = vi.fn();
const mockUserCreate = vi.fn();
const mockSendPasswordResetEmail = vi.fn();
const mockSendVerificationEmail = vi.fn();
const mockIsEmailConfigured = vi.fn(() => false);

vi.mock("../models/userModel.js", () => ({
  default: {
    findOne: (...args) => mockUserFindOne(...args),
    findById: (...args) => mockUserFindById(...args),
    create: (...args) => mockUserCreate(...args),
  },
}));

vi.mock("../utils/mailer.js", () => ({
  isEmailConfigured: () => mockIsEmailConfigured(),
  sendPasswordResetEmail: (...args) => mockSendPasswordResetEmail(...args),
  sendVerificationEmail: (...args) => mockSendVerificationEmail(...args),
}));

const { default: app } = await import("../server.js");
const { JWT_SECRET } = await import("../middleware/requireAuth.js");

describe("PromptToInvoice Backend API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("GET /api/health returns 200 healthy", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true, status: "healthy" });
  });

  it("GET / returns API WORKING", async () => {
    const res = await request(app).get("/");
    expect(res.status).toBe(200);
    expect(res.text).toBe("API WORKING");
  });

  it("POST /api/auth/register rejects short password", async () => {
    const res = await request(app).post("/api/auth/register").send({
      name: "Test User",
      email: "test@example.com",
      password: "123",
    });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toMatch(/8 characters/i);
  });

  it("POST /api/auth/register creates unverified user and requires verification", async () => {
    mockUserFindOne.mockResolvedValue(null);
    mockUserCreate.mockResolvedValue({
      _id: "user_123",
      name: "Alice",
      email: "alice@example.com",
      isVerified: false,
      createdAt: new Date().toISOString(),
    });

    const res = await request(app).post("/api/auth/register").send({
      name: "Alice",
      email: "alice@example.com",
      password: "Password123!",
    });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.requiresVerification).toBe(true);
    expect(res.body.token).toBeUndefined();
    expect(res.body.user.email).toBe("alice@example.com");
  });

  it("POST /api/auth/verify-email verifies user and returns JWT", async () => {
    const mockSave = vi.fn().mockResolvedValue(true);
    mockUserFindOne.mockResolvedValue({
      _id: "user_123",
      name: "Alice",
      email: "alice@example.com",
      isVerified: false,
      save: mockSave,
    });

    const res = await request(app)
      .post("/api/auth/verify-email")
      .send({ token: "valid-token" });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.token).toBeTruthy();
    expect(mockSave).toHaveBeenCalledTimes(1);
  });

  it("POST /api/auth/login rejects missing credentials", async () => {
    const res = await request(app).post("/api/auth/login").send({});
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it("GET /api/auth/me returns 401 without token", async () => {
    const res = await request(app).get("/api/auth/me");
    expect(res.status).toBe(401);
  });

  it("GET /api/auth/me returns user with valid JWT", async () => {
    const token = jwt.sign({ sub: "user_123", email: "alice@example.com" }, JWT_SECRET);
    mockUserFindById.mockResolvedValue({
      _id: "user_123",
      name: "Alice",
      email: "alice@example.com",
      createdAt: new Date().toISOString(),
    });

    const res = await request(app)
      .get("/api/auth/me")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.user.id).toBe("user_123");
  });

  it("Protected endpoints reject unauthenticated requests", async () => {
    const invoicesRes = await request(app).get("/api/invoices");
    expect(invoicesRes.status).toBe(401);

    const profileRes = await request(app).get("/api/businessProfile/me");
    expect(profileRes.status).toBe(401);
  });

  it("POST /api/auth/forgot-password sends email when SMTP is configured", async () => {
    const mockSave = vi.fn().mockResolvedValue(true);
    mockIsEmailConfigured.mockReturnValue(true);
    mockSendPasswordResetEmail.mockResolvedValue(true);
    mockUserFindOne.mockResolvedValue({
      _id: "user_123",
      name: "Alice",
      email: "alice@example.com",
      save: mockSave,
    });

    const res = await request(app)
      .post("/api/auth/forgot-password")
      .send({ email: "alice@example.com" });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(mockSave).toHaveBeenCalledTimes(1);
    expect(mockSendPasswordResetEmail).toHaveBeenCalledTimes(1);
    expect(mockSendPasswordResetEmail.mock.calls[0][0].to).toBe("alice@example.com");
    expect(mockSendPasswordResetEmail.mock.calls[0][0].resetUrl).toContain("/reset-password?token=");
  });

  it("POST /api/auth/reset-password rejects invalid or expired token", async () => {
    mockUserFindOne.mockResolvedValue(null);

    const res = await request(app)
      .post("/api/auth/reset-password")
      .send({ token: "bad-token", password: "NewPassword123!" });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });
});
