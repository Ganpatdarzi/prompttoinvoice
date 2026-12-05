import express from "express";
import { register, login, me } from "../controllers/authController.js";
import { requireAuth } from "../middleware/requireAuth.js";
import { rateLimit } from "../middleware/rateLimit.js";

const authRouter = express.Router();

const authLimiter = rateLimit({
  prefix: "auth",
  max: 30,
  windowMs: 15 * 60 * 1000,
});

authRouter.post("/register", authLimiter, register);
authRouter.post("/login", authLimiter, login);
authRouter.get("/me", requireAuth, me);

export default authRouter;
