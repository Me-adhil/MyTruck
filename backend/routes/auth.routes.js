import express from "express";
import { loginWithOTP, verifyOTP } from "../controllers/auth.controller.js";

const router = express.Router();
router.post("/login-otp", loginWithOTP);
router.post("/verify-otp", verifyOTP);

export default router;