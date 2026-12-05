import express from 'express';
import crypto from 'crypto';
import multer from 'multer';
import path from 'path';

import { requireAuth } from '../middleware/requireAuth.js';
import { createBusinessProfile, deleteMyBusinessProfile, getMyBusinessProfile, updateBusinessProfile } from '../controllers/businessProfileController.js';

const businessProfileRouter = express.Router();

businessProfileRouter.use(requireAuth);

// The UI uploads files as logo/stamp/signature; older clients used the *Name
// variants. Accept all of them so multer does not reject unexpected fields.
const imageFields = [
    {name: "logoName", maxCount: 1},
    {name: "logo", maxCount: 1},
    {name: "stampName", maxCount: 1},
    {name: "stamp", maxCount: 1},
    {name: "signatureNameMeta", maxCount: 1},
    {name: "signatureName", maxCount: 1},
    {name: "signature", maxCount: 1},
];

const ALLOWED_MIME_TYPES = new Set([
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/webp",
]);
const ALLOWED_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".gif", ".webp"]);

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(process.cwd(), "uploads"));
    },
    filename: (req, file, cb) => {
        // Generate the name ourselves: never trust an extension from the client
        // beyond the allowlist checked in fileFilter below.
        const ext = path.extname(file.originalname).toLowerCase();
        cb(null, `business-${crypto.randomUUID()}${ext}`);
    },
});

function imageFileFilter(req, file, cb) {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED_MIME_TYPES.has(file.mimetype) || !ALLOWED_EXTENSIONS.has(ext)) {
        return cb(new multer.MulterError("LIMIT_UNEXPECTED_FILE", file.fieldname));
    }
    return cb(null, true);
}

const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024, files: 3 },
    fileFilter: imageFileFilter,
});

// create
businessProfileRouter.post(
    "/",
    upload.fields(imageFields),
    createBusinessProfile
);

// update
businessProfileRouter.put(
    "/:id",
    upload.fields(imageFields),
    updateBusinessProfile
);

businessProfileRouter.get("/me", getMyBusinessProfile);
businessProfileRouter.delete("/me", deleteMyBusinessProfile);

// Return JSON instead of an opaque 500 when multer rejects an upload.
businessProfileRouter.use((err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        return res.status(400).json({
            success: false,
            message: `Upload error: ${err.message}`,
        });
    }
    console.error("Business profile route error:", err);
    return res.status(500).json({
        success: false,
        message: "Server error",
    });
});

export default businessProfileRouter;
