
import { PDFParse } from "pdf-parse";
import crypto from "node:crypto";

import { qdrant, COLLECTION_NAME } from "../config/qdrant.js";

import {
    generateDocumentEmbedding,
} from "./embedding.service.js";

// Extract text from PDF
const extractPdfText = async (fileBuffer) => {
    const parser = new PDFParse({
        data: fileBuffer,
    });

    try {
        const result = await parser.getText();

        return result.text;
    } finally {
        await parser.destroy();
    }
};

// Split text into chunks
const splitIntoChunks = (text, chunkSize = 1800, overlap = 250) => {
    const chunks = [];

    let start = 0;

    while (start < text.length) {
        let end = Math.min(start + chunkSize, text.length);

        // Avoid splitting a word in half
        if (end < text.length) {
            const lastSpace = text.lastIndexOf(" ", end);

            if (lastSpace > start) {
                end = lastSpace;
            }
        }

        const chunk = text.slice(start, end).trim();

        if (chunk.length > 0) {
            chunks.push(chunk);
        }

        if (end >= text.length) {
            break;
        }

        start = Math.max(end - overlap, start + 1);
    }

    return chunks;
};

// Process and store PDF
export const processDocument = async (file) => {
    try {
        const documentId = crypto.randomUUID();

        // 1. Extract PDF text
        const extractedText = await extractPdfText(file.buffer);

        if (!extractedText || !extractedText.trim()) {
            throw new Error(
                "No readable text found in PDF. Scanned PDFs need OCR."
            );
        }

        // 2. Split text into chunks
        const chunks = splitIntoChunks(extractedText);

        // 3. Generate embeddings and prepare Qdrant points
        const points = [];

        for (let i = 0; i < chunks.length; i++) {
            const chunk = chunks[i];

            const embedding = await generateDocumentEmbedding(
                chunk,
                file.originalname
            );

            points.push({
                id: crypto.randomUUID(),

                vector: embedding,

                payload: {
                    documentId: documentId,
                    fileName: file.originalname,
                    chunkText: chunk,
                    chunkIndex: i,
                    uploadedAt: new Date().toISOString(),
                },
            });
        }

        // 4. Store all vectors in Qdrant
        await qdrant.upsert(COLLECTION_NAME, {
            points: points,
            wait: true,
        });

        return {
            documentId: documentId,
            fileName: file.originalname,
            totalChunks: chunks.length,
        };

    } catch (error) {
        console.error("Document processing error:", error.message);
        throw error;
    }
};
