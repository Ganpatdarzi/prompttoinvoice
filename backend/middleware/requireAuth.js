import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "dev-insecure-secret-change-me";

// Shared verifier for API requests and uploaded-file requests. <img> tags
// cannot send an Authorization header, so upload URLs carry a token query.
export function verifyAccessToken(token) {
  if (!token || typeof token !== "string") {
    throw new Error("Missing access token");
  }
  return jwt.verify(token, JWT_SECRET);
}

export function bearerTokenFromRequest(req) {
  const header = req.headers.authorization || "";
  if (header.startsWith("Bearer ")) return header.slice(7).trim();
  const queryToken = req.query?.token;
  return typeof queryToken === "string" ? queryToken : null;
}

// Verifies the "Authorization: Bearer <token>" header and attaches
// req.userId / req.userEmail for downstream handlers.
export function requireAuth(req, res, next) {
  try {
    const token = bearerTokenFromRequest(req);
    const payload = verifyAccessToken(token);
    req.userId = payload.sub;
    req.userEmail = payload.email;
    return next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired session",
    });
  }
}

export { JWT_SECRET };
