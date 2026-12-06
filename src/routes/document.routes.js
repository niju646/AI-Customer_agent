
import express from "express";
import multer from "multer";

import {
    uploadDocument,
} from "../controller/document.controller.js";
import {
    getDocuments,
    getDocument,
    deleteDocument,
} from "../controller/document-management.controller.js";

const router = express.Router();

const upload = multer({
    storage: multer.memoryStorage(),

    limits: {
        fileSize: 10 * 1024 * 1024,
    },

    fileFilter: (req, file, cb) => {
        if (file.mimetype === "application/pdf") {
            cb(null, true);
        } else {
            cb(new Error("Only PDF files are allowed"));
        }
    },
});

router.post(
    "/upload",
    upload.single("pdf"),
    uploadDocument
);
// Get all documents
router.get("/", getDocuments);

// Get one document
router.get("/:id", getDocument);

// Delete one document
router.delete("/:id", deleteDocument);

export default router;
