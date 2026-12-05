// Single source of truth for the backend origin. Set NEXT_PUBLIC_API_BASE_URL
// at build time when the frontend is deployed somewhere other than localhost.
const configuredBase =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";

export const API_BASE = configuredBase.replace(/\/+$/, "");

export function apiUrl(path) {
  return `${API_BASE}/${String(path).replace(/^\/+/, "")}`;
}

// Resolve backend-stored images (logo/stamp/signature) for display. Uploaded
// files are auth-protected, so a token is added to /uploads URLs. <img> tags
// cannot send an Authorization header.
export function resolveImageUrl(url, token) {
  if (!url) return null;
  const source = String(url).trim();
  if (!source) return null;
  if (source.startsWith("data:") || source.startsWith("blob:")) return source;

  const baseWithSlash = `${API_BASE}/`;
  let resolved = source;

  try {
    const parsed = new URL(source, baseWithSlash);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;

    const api = new URL(baseWithSlash);
    const localHost =
      parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1";

    if (localHost || parsed.origin === api.origin) {
      resolved = `${API_BASE}${parsed.pathname}${parsed.search}${parsed.hash}`;
    } else {
      return parsed.href;
    }
  } catch {
    resolved = `${API_BASE}/${source.replace(/^\/+/, "")}`;
  }

  if (token && /\/uploads\//i.test(resolved)) {
    try {
      const withToken = new URL(resolved, baseWithSlash);
      if (!withToken.searchParams.has("token")) {
        withToken.searchParams.set("token", token);
      }
      return withToken.toString();
    } catch {
      return resolved;
    }
  }

  return resolved;
}

// The auth token is only for fetching an image. Never send it back to the
// server (or persist it) when a form is submitted.
export function stripUploadToken(url) {
  if (!url || typeof url !== "string") return "";
  try {
    const parsed = new URL(url, `${API_BASE}/`);
    if (!parsed.searchParams.has("token")) return url;
    parsed.searchParams.delete("token");
    return parsed.toString();
  } catch {
    return url;
  }
}
