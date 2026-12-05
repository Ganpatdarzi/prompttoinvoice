import fs from "fs";
import path from "path";
import BusinessProfile from "../models/businessProfileModel.js";
import { API_BASE, stripUploadToken } from "../config/runtime.js";

function isObjectIdString(value) {
  return typeof value === "string" && /^[0-9a-fA-F]{24}$/.test(value);
}

function cleanString(value, maxLength = 200) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function cleanTaxPercent(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 0;
  return Math.min(100, Math.max(0, number));
}

// file to url
function uploadedFilesToUrls(req) {
  const urls = {};
  if (!req.files) return urls;

  const logoArr = req.files.logoName || req.files.logo || [];
  const stampArr = req.files.stampName || req.files.stamp || [];
  const sigArr =
    req.files.signatureNameMeta ||
    req.files.signatureName ||
    req.files.signature ||
    [];

  if (logoArr[0]) urls.logoUrl = `${API_BASE}/uploads/${logoArr[0].filename}`;
  if (stampArr[0]) urls.stampUrl = `${API_BASE}/uploads/${stampArr[0].filename}`;
  if (sigArr[0]) urls.signatureUrl = `${API_BASE}/uploads/${sigArr[0].filename}`;

  return urls;
}

// Remove a replaced upload so old signature/stamp files don't accumulate.
function deleteUploadedFile(url) {
  try {
    if (typeof url !== "string" || !url.trim()) return;
    const parsed = new URL(url, API_BASE);
    const match = parsed.pathname.match(/^\/uploads\/([^/]+)$/);
    if (!match) return;

    const filename = path.basename(match[1]);
    if (filename !== match[1]) return;
    fs.promises.unlink(path.join(process.cwd(), "uploads", filename)).catch(() => {});
  } catch {
    /* nothing to remove */
  }
}

function applyProfileFields(profile, body, fileUrls) {
  const textFields = [
    "businessName",
    "email",
    "address",
    "phone",
    "notes",
    "signatureOwnerName",
    "signatureOwnerTitle",
  ];

  textFields.forEach((field) => {
    if (body[field] !== undefined) {
      profile[field] = cleanString(body[field], field === "notes" ? 2000 : 200);
    }
  });

  if (body.taxId !== undefined) profile.taxId = cleanString(body.taxId);
  else if (body.gst !== undefined) profile.taxId = cleanString(body.gst);

  ["logoUrl", "stampUrl", "signatureUrl"].forEach((field) => {
    if (fileUrls[field]) {
      if (profile[field] !== fileUrls[field]) deleteUploadedFile(profile[field]);
      profile[field] = fileUrls[field];
    } else if (body[field] !== undefined) {
      const next = stripUploadToken(body[field]);
      if (next !== profile[field]) deleteUploadedFile(profile[field]);
      profile[field] = next;
    }
  });

  if (body.defaultTaxPercent !== undefined) {
    profile.defaultTaxPercent = cleanTaxPercent(body.defaultTaxPercent);
  }
}

// create a business profile (one profile per owner)
export async function createBusinessProfile(req, res) {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const body = req.body || {};
    const fileUrls = uploadedFilesToUrls(req);

    const existing = await BusinessProfile.findOne({ owner: userId });
    if (existing) {
      applyProfileFields(existing, body, fileUrls);
      if (!existing.businessName) existing.businessName = "ABC Solutions";
      const saved = await existing.save();
      return res.status(200).json({
        success: true,
        data: saved,
        message: "Business Profile updated",
      });
    }

    const profile = new BusinessProfile({
      owner: userId,
      businessName: "ABC Solutions",
    });
    applyProfileFields(profile, body, fileUrls);
    if (!profile.businessName) profile.businessName = "ABC Solutions";

    const saved = await profile.save();
    return res.status(201).json({
      success: true,
      data: saved,
      message: "Business Profile Created",
    });
  } catch (err) {
    console.error("CreateBusiness Profile error:", err);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
}

// to update business profile
export async function updateBusinessProfile(req, res) {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const { id } = req.params;
    if (!isObjectIdString(id)) {
      return res.status(404).json({
        success: false,
        message: "Business profile not found",
      });
    }

    const body = req.body || {};
    const fileUrls = uploadedFilesToUrls(req);

    const existing = await BusinessProfile.findOne({ _id: id, owner: userId });
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Business profile not found",
      });
    }

    applyProfileFields(existing, body, fileUrls);
    const updated = await existing.save();

    return res.status(200).json({
      success: true,
      data: updated,
      message: "Profile updated",
    });
  } catch (err) {
    console.error("UpdateBusiness Profile error:", err);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
}

// clear the signed-in user's profile and its uploaded assets
export async function deleteMyBusinessProfile(req, res) {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const profile = await BusinessProfile.findOne({ owner: userId });
    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "No profile found",
      });
    }

    ["logoUrl", "stampUrl", "signatureUrl"].forEach((field) => {
      deleteUploadedFile(profile[field]);
    });
    await BusinessProfile.deleteOne({ _id: profile._id });

    return res.status(200).json({
      success: true,
      message: "Profile cleared",
    });
  } catch (err) {
    console.error("DeleteBusinessProfile error:", err);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
}

// to get mybusiness profile
export async function getMyBusinessProfile(req, res) {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const profile = await BusinessProfile.findOne({ owner: userId }).lean();
    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "No profile found",
      });
    }

    return res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (err) {
    console.error("GetMyBusiness Profile error:", err);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
}
