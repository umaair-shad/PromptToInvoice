import express from "express";
import {
  register,
  login,
  me,
  updateMe,
  deleteMe,
  forgotPassword,
  resetPassword,
  verifyEmail,
  resendVerification,
  changePassword,
  updatePlan,
} from "../controllers/authController.js";
import { requireAuth } from "../middleware/requireAuth.js";

const authRouter = express.Router();

authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.get("/me", requireAuth, me);
authRouter.put("/me", requireAuth, updateMe);
authRouter.delete("/me", requireAuth, deleteMe);
authRouter.post("/forgot-password", forgotPassword);
authRouter.post("/reset-password", resetPassword);
authRouter.post("/verify-email", verifyEmail);
authRouter.post("/resend-verification", resendVerification);
authRouter.post("/change-password", requireAuth, changePassword);
authRouter.patch("/plan", requireAuth, updatePlan);

export default authRouter;
