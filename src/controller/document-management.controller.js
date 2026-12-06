
import {
    getAllDocuments,
    getDocumentById,
    deleteDocumentById,
} from "../services/document-management.service.js";

// GET all documents
export const getDocuments = async (req, res) => {
    try {
        const documents = await getAllDocuments();

        return res.status(200).json({
            success: true,
            totalDocuments: documents.length,
            data: documents,
        });

    } catch (error) {
        console.error("Get documents error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to retrieve documents",
        });
    }
};

// GET one document
export const getDocument = async (req, res) => {
    try {
        const { id } = req.params;

        const document = await getDocumentById(id);

        if (!document) {
            return res.status(404).json({
                success: false,
                message: "Document not found",
            });
        }

        return res.status(200).json({
            success: true,
            data: document,
        });

    } catch (error) {
        console.error("Get document error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to retrieve document",
        });
    }
};

// DELETE one document
export const deleteDocument = async (req, res) => {
    try {
        const { id } = req.params;

        const deleted = await deleteDocumentById(id);

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: "Document not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Document and its chunks deleted successfully",
        });

    } catch (error) {
        console.error("Delete document error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete document",
        });
    }
};
