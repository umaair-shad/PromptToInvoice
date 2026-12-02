import express from 'express';
import multer from 'multer';

import { requireAuth } from '../middleware/requireAuth.js';
import { createBusinessProfile, deleteBusinessProfile, getMyBusinessProfile, updateBusinessProfile } from '../controllers/businessProfileController.js';

const businessProfileRouter = express.Router();

businessProfileRouter.use(requireAuth);

// Store uploaded assets in memory so they persist as base64 Data URLs in MongoDB across ephemeral hosts (Render)
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 },
});

const uploadProfileFields = upload.fields([
    { name: "logoName", maxCount: 1 },
    { name: "logo", maxCount: 1 },
    { name: "stampName", maxCount: 1 },
    { name: "stamp", maxCount: 1 },
    { name: "signatureNameMeta", maxCount: 1 },
    { name: "signature", maxCount: 1 },
]);

// create
businessProfileRouter.post(
    "/",
    uploadProfileFields,
    createBusinessProfile
);

// to update
businessProfileRouter.put(
    "/:id",
    uploadProfileFields,
    updateBusinessProfile
);

businessProfileRouter.get("/me", getMyBusinessProfile);
businessProfileRouter.delete("/:id", deleteBusinessProfile);

export default businessProfileRouter;