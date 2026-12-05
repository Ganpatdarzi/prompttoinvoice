import { resolveImageUrl } from "./api";

export const PROFILE_CACHE_KEY = "business_profile";

export const defaultProfile = {
  businessName: "",
  email: "",
  address: "",
  phone: "",
  taxId: "",
  gst: "",
  logoDataUrl: null,
  stampDataUrl: null,
  signatureDataUrl: null,
  defaultTaxPercent: 0,
  signatureName: "",
  signatureTitle: "",
};

export function normalizeProfile(data = {}, token = "") {
  return {
    businessName: data.businessName ?? data.name ?? defaultProfile.businessName,
    email: data.email ?? defaultProfile.email,
    address: data.address ?? defaultProfile.address,
    phone: data.phone ?? defaultProfile.phone,
    taxId: data.taxId ?? data.gst ?? defaultProfile.taxId,
    gst: data.gst ?? data.taxId ?? defaultProfile.gst,
    stampDataUrl:
      resolveImageUrl(data.stampUrl ?? data.stampDataUrl, token) ??
      defaultProfile.stampDataUrl,
    signatureDataUrl:
      resolveImageUrl(data.signatureUrl ?? data.signatureDataUrl, token) ??
      defaultProfile.signatureDataUrl,
    logoDataUrl:
      resolveImageUrl(data.logoUrl ?? data.logoDataUrl, token) ??
      defaultProfile.logoDataUrl,
    defaultTaxPercent: Number.isFinite(Number(data.defaultTaxPercent))
      ? Number(data.defaultTaxPercent)
      : defaultProfile.defaultTaxPercent,
    signatureName:
      data.signatureOwnerName ?? data.signatureName ?? defaultProfile.signatureName,
    signatureTitle:
      data.signatureOwnerTitle ?? data.signatureTitle ?? defaultProfile.signatureTitle,
  };
}

export function readProfileCache() {
  try {
    const raw = localStorage.getItem(PROFILE_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

// Cache raw URLs (without a token): tokens expire and should not be persisted.
export function writeProfileCache(profile) {
  try {
    localStorage.setItem(
      PROFILE_CACHE_KEY,
      JSON.stringify(normalizeProfile(profile || {}, ""))
    );
  } catch {
    /* storage unavailable */
  }
}

export function clearProfileCache() {
  try {
    localStorage.removeItem(PROFILE_CACHE_KEY);
  } catch {
    /* storage unavailable */
  }
}
