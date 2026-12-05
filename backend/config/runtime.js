// Deployment-safe runtime configuration. Values come from the environment and
// fall back to the local development defaults. Secrets are never defined here.
const DEFAULT_PORT = 4000;

export const PORT = Number(process.env.PORT) || DEFAULT_PORT;

export const API_BASE = (
  process.env.API_BASE_URL ||
  process.env.PUBLIC_API_URL ||
  `http://localhost:${PORT}`
).replace(/\/+$/, "");

const configuredOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(",")
      .map((origin) => origin.trim())
      .filter(Boolean)
  : ["http://localhost:5173", "http://localhost:3000"];

export const CORS_ORIGINS = configuredOrigins.includes("*")
  ? true
  : configuredOrigins;

// Upload URLs carry a JWT in the query string for <img> requests. Strip it
// before storing the URL so credentials are not persisted in the database.
export function stripUploadToken(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  const raw = value.trim();
  if (raw.startsWith("data:") || raw.startsWith("blob:")) return raw;
  try {
    const parsed = new URL(raw, API_BASE);
    if (!parsed.searchParams.has("token")) return raw;
    parsed.searchParams.delete("token");
    return parsed.toString();
  } catch {
    return null;
  }
}
