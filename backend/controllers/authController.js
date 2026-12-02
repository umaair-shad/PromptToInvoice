import crypto from "crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import validator from "validator";
import User from "../models/userModel.js";
import { JWT_SECRET } from "../middleware/requireAuth.js";
import { isEmailConfigured, sendPasswordResetEmail, sendVerificationEmail } from "../utils/mailer.js";

const TOKEN_TTL = "7d";
const VALID_PLANS = ["starter", "professional", "business"];
const VALID_BILLING = ["monthly", "annual"];

function signToken(user) {
  return jwt.sign({ sub: user._id.toString(), email: user.email }, JWT_SECRET, {
    expiresIn: TOKEN_TTL,
  });
}

function normalizePlan(plan) {
  const p = String(plan || "starter").trim().toLowerCase();
  return VALID_PLANS.includes(p) ? p : "starter";
}

function normalizeBilling(billing) {
  const b = String(billing || "monthly").trim().toLowerCase();
  return VALID_BILLING.includes(b) ? b : "monthly";
}

function publicUser(user) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    isVerified: user.isVerified !== false,
    plan: user.plan || "starter",
    billingInterval: user.billingInterval || "monthly",
    createdAt: user.createdAt,
  };
}

// POST /api/auth/register
export async function register(req, res) {
  try {
    const { name, email, password, plan, billingInterval } = req.body || {};

    if (!name || !String(name).trim()) {
      return res.status(400).json({ success: false, message: "Name is required" });
    }
    if (!email || !validator.isEmail(String(email))) {
      return res.status(400).json({ success: false, message: "A valid email is required" });
    }
    if (!password || String(password).length < 8) {
      return res
        .status(400)
        .json({ success: false, message: "Password must be at least 8 characters" });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({ success: false, message: "Email already registered" });
    }

    const passwordHash = await bcrypt.hash(String(password), 10);
    const rawToken = crypto.randomBytes(32).toString("hex");
    const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");

    const user = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      passwordHash,
      isVerified: false,
      verificationTokenHash: tokenHash,
      verificationExpiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      plan: normalizePlan(plan),
      billingInterval: normalizeBilling(billingInterval),
    });

    const frontendOrigin = process.env.FRONTEND_URL || "http://localhost:5173";
    const verifyUrl = `${frontendOrigin.replace(/\/+$/, "")}/verify-email?token=${rawToken}`;

    if (isEmailConfigured()) {
      try {
        await sendVerificationEmail({
          to: user.email,
          name: user.name,
          verifyUrl,
        });
        console.log(`[Auth] Verification email sent to ${user.email}`);
      } catch (mailErr) {
        console.error("[Auth] Failed to send verification email:", mailErr?.message || mailErr);
      }
    } else if (process.env.NODE_ENV !== "production") {
      console.log(`[Auth] Verification link for ${user.email}: ${verifyUrl}`);
    }

    const payload = {
      success: true,
      requiresVerification: true,
      message: "Account created. Please check your email to verify your account.",
      user: publicUser(user),
    };
    if (!isEmailConfigured() && process.env.NODE_ENV !== "production") {
      payload.verifyUrl = verifyUrl;
    }

    return res.status(201).json(payload);
  } catch (err) {
    console.error("register error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

// POST /api/auth/login
export async function login(req, res) {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Email and password are required" });
    }

    const user = await User.findOne({ email: String(email).trim().toLowerCase() });
    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    const ok = await bcrypt.compare(String(password), user.passwordHash);
    if (!ok) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    if (user.isVerified === false) {
      return res.status(403).json({
        success: false,
        code: "EMAIL_NOT_VERIFIED",
        message: "Please verify your email address before signing in.",
      });
    }

    return res.status(200).json({
      success: true,
      token: signToken(user),
      user: publicUser(user),
    });
  } catch (err) {
    console.error("login error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

// POST /api/auth/verify-email
export async function verifyEmail(req, res) {
  try {
    const { token } = req.body || {};
    if (!token || !String(token).trim()) {
      return res.status(400).json({ success: false, message: "Verification token is required" });
    }

    const tokenHash = crypto.createHash("sha256").update(String(token).trim()).digest("hex");
    const user = await User.findOne({
      verificationTokenHash: tokenHash,
      verificationExpiresAt: { $gt: new Date() },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "This verification link is invalid or has expired. Please request a new one.",
      });
    }

    user.isVerified = true;
    user.verificationTokenHash = null;
    user.verificationExpiresAt = null;
    await user.save();

    return res.status(200).json({
      success: true,
      token: signToken(user),
      user: publicUser(user),
      message: "Email verified successfully.",
    });
  } catch (err) {
    console.error("verifyEmail error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

// POST /api/auth/resend-verification
export async function resendVerification(req, res) {
  try {
    const { email } = req.body || {};
    if (!email || !validator.isEmail(String(email))) {
      return res.status(400).json({ success: false, message: "A valid email is required" });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "No account found with this email address.",
      });
    }

    if (user.isVerified !== false) {
      return res.status(400).json({
        success: false,
        message: "This email is already verified. You can sign in.",
      });
    }

    const rawToken = crypto.randomBytes(32).toString("hex");
    const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
    user.verificationTokenHash = tokenHash;
    user.verificationExpiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
    await user.save();

    const frontendOrigin = process.env.FRONTEND_URL || "http://localhost:5173";
    const verifyUrl = `${frontendOrigin.replace(/\/+$/, "")}/verify-email?token=${rawToken}`;

    if (isEmailConfigured()) {
      await sendVerificationEmail({
        to: user.email,
        name: user.name,
        verifyUrl,
      });
      console.log(`[Auth] Resent verification email to ${user.email}`);
      return res.status(200).json({
        success: true,
        message: "Verification email sent.",
      });
    }

    if (process.env.NODE_ENV === "production") {
      return res.status(503).json({
        success: false,
        message: "Email service is not configured. Please set SMTP_USER and SMTP_PASS.",
      });
    }

    console.log(`[Auth] Verification link for ${user.email}: ${verifyUrl}`);
    return res.status(200).json({
      success: true,
      message: "Verification link generated.",
      verifyUrl,
    });
  } catch (err) {
    console.error("resendVerification error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

// GET /api/auth/me  (requires auth)
export async function me(req, res) {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    return res.status(200).json({ success: true, user: publicUser(user) });
  } catch (err) {
    console.error("me error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

// POST /api/auth/forgot-password
export async function forgotPassword(req, res) {
  try {
    const { email } = req.body || {};
    if (!email || !validator.isEmail(String(email))) {
      return res.status(400).json({ success: false, message: "A valid email is required" });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      console.log(`[Auth] forgotPassword: no account found for ${normalizedEmail}`);
      return res.status(404).json({
        success: false,
        message: "No account found with this email address.",
      });
    }

    const rawToken = crypto.randomBytes(32).toString("hex");
    const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");

    user.resetPasswordTokenHash = tokenHash;
    user.resetPasswordExpiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
    await user.save();

    const frontendOrigin = process.env.FRONTEND_URL || "http://localhost:5173";
    const resetUrl = `${frontendOrigin.replace(/\/+$/, "")}/reset-password?token=${rawToken}`;

    if (isEmailConfigured()) {
      await sendPasswordResetEmail({
        to: user.email,
        name: user.name,
        resetUrl,
      });
      console.log(`[Auth] Password reset email sent to ${user.email}`);
      return res.status(200).json({
        success: true,
        message: "Password reset link sent to your email.",
      });
    }

    if (process.env.NODE_ENV === "production") {
      return res.status(503).json({
        success: false,
        message: "Email service is not configured. Please set SMTP_USER and SMTP_PASS.",
      });
    }

    // Non-production fallback when SMTP credentials are not configured yet
    console.log(`[Auth] Password reset link for ${normalizedEmail}: ${resetUrl}`);
    return res.status(200).json({
      success: true,
      message: "Password reset link generated.",
      resetUrl,
    });
  } catch (err) {
    console.error("forgotPassword error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

// POST /api/auth/reset-password
export async function resetPassword(req, res) {
  try {
    const { token, password } = req.body || {};
    if (!token || !String(token).trim()) {
      return res.status(400).json({ success: false, message: "Reset token is required" });
    }
    if (!password || String(password).length < 8) {
      return res
        .status(400)
        .json({ success: false, message: "Password must be at least 8 characters" });
    }

    const tokenHash = crypto.createHash("sha256").update(String(token).trim()).digest("hex");
    const user = await User.findOne({
      resetPasswordTokenHash: tokenHash,
      resetPasswordExpiresAt: { $gt: new Date() },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "This reset link is invalid or has expired. Please request a new one.",
      });
    }

    user.passwordHash = await bcrypt.hash(String(password), 10);
    user.resetPasswordTokenHash = null;
    user.resetPasswordExpiresAt = null;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password has been reset successfully.",
    });
  } catch (err) {
    console.error("resetPassword error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

// POST /api/auth/change-password (requires auth)
export async function changePassword(req, res) {
  try {
    const { currentPassword, newPassword } = req.body || {};
    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Current password and new password are required",
      });
    }
    if (String(newPassword).length < 8) {
      return res
        .status(400)
        .json({ success: false, message: "New password must be at least 8 characters" });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const ok = await bcrypt.compare(String(currentPassword), user.passwordHash);
    if (!ok) {
      return res.status(401).json({ success: false, message: "Current password is incorrect" });
    }

    user.passwordHash = await bcrypt.hash(String(newPassword), 10);
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password updated successfully.",
    });
  } catch (err) {
    console.error("changePassword error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

// PATCH /api/auth/plan (requires auth)
export async function updatePlan(req, res) {
  try {
    const { plan, billingInterval } = req.body || {};
    const requestedPlan = String(plan || "").trim().toLowerCase();
    if (!VALID_PLANS.includes(requestedPlan)) {
      return res.status(400).json({
        success: false,
        message: "Invalid plan. Must be starter, professional, or business.",
      });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    user.plan = requestedPlan;
    if (billingInterval) {
      user.billingInterval = normalizeBilling(billingInterval);
    }
    await user.save();

    return res.status(200).json({
      success: true,
      user: publicUser(user),
    });
  } catch (err) {
    console.error("updatePlan error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

// PUT /api/auth/me (requires auth)
export async function updateMe(req, res) {
  try {
    const { name, email } = req.body || {};
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (name !== undefined) {
      const trimmed = String(name).trim();
      if (!trimmed) {
        return res.status(400).json({ success: false, message: "Name cannot be empty" });
      }
      user.name = trimmed;
    }

    if (email !== undefined) {
      const normalizedEmail = String(email).trim().toLowerCase();
      if (!validator.isEmail(normalizedEmail)) {
        return res.status(400).json({ success: false, message: "A valid email is required" });
      }
      if (normalizedEmail !== user.email) {
        const duplicate = await User.findOne({ email: normalizedEmail, _id: { $ne: user._id } });
        if (duplicate) {
          return res.status(409).json({ success: false, message: "Email already in use" });
        }
        user.email = normalizedEmail;
      }
    }

    await user.save();
    return res.status(200).json({
      success: true,
      user: publicUser(user),
      message: "Account updated",
    });
  } catch (err) {
    console.error("updateMe error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

// DELETE /api/auth/me (requires auth)
export async function deleteMe(req, res) {
  try {
    const deleted = await User.findByIdAndDelete(req.userId);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    return res.status(200).json({
      success: true,
      message: "Account deleted",
    });
  } catch (err) {
    console.error("deleteMe error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}
