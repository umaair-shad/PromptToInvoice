import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

import { requireAuth } from '../middleware/requireAuth.js';
import { createBusinessProfile, deleteBusinessProfile, getMyBusinessProfile, updateBusinessProfile } from '../controllers/businessProfileController.js';

const businessProfileRouter = express.Router();

businessProfileRouter.use(requireAuth);

const uploadsDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

// multer setup
const storage = multer.diskStorage({
    destination: (req, file, cb) =>{
        cb(null, uploadsDir);
    },
    filename:(req, file, cb)=>{
       const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
       const ext = path.extname(file.originalname);
       cb(null, `business-${unique}${ext}`);
    },
    
});

const upload = multer({storage});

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