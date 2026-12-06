
import { processDocument } from "../services/document.service.js";

export const uploadDocument = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a PDF file",
            });
        }

        const result = await processDocument(req.file);

        return res.status(201).json({
            success: true,
            message: "Document uploaded and processed successfully",
            data: result,
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: error.message || "Document processing failed",
        });
    }
};
