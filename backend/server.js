import express from "express";
import cors from "cors";
import "dotenv/config";
import path from "path";
import { connectDB } from "./config/db.js";
import { API_BASE, CORS_ORIGINS, PORT } from "./config/runtime.js";
import { verifyAccessToken, bearerTokenFromRequest } from "./middleware/requireAuth.js";
import authRouter from "./routes/authRouter.js";
import invoiceRouter from "./routes/invoiceRouter.js";
import businessProfileRouter from "./routes/businessProfileRouter.js";
import aiInvoiceRouter from "./routes/aiInvoiceRouter.js";

const app = express();

// MIDDLEWARE
app.use(
  cors({
    origin: CORS_ORIGINS,
    credentials: true,
  })
);
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ limit: "20mb", extended: true }));

// Uploaded business assets (logo/stamp/signature) require an authenticated
// request. Images pass a short-lived JWT as a query token because <img> cannot
// send an Authorization header.
app.use("/uploads", (req, res, next) => {
  try {
    verifyAccessToken(bearerTokenFromRequest(req));
    return next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Authentication required for this file",
    });
  }
});
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// ROUTES
app.use("/api/auth", authRouter);
app.use("/api/invoices", invoiceRouter); // plural
app.use("/api/businessProfile", businessProfileRouter);
app.use("/api/ai", aiInvoiceRouter);

app.get("/", (req, res) => {
  res.send("API WORKING");
});

app.get("/api/config", (req, res) => {
  res.json({ success: true, apiBase: API_BASE });
});

app.use((err, req, res, next) => {
  console.error("Unhandled request error:", err);
  if (res.headersSent) return next(err);
  return res.status(500).json({
    success: false,
    message: "Server error",
  });
});

// Start only after the database is ready so requests are never accepted
// against a disconnected model layer.
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server Started on http://localhost:${PORT}`);
  });
});
