
import {
    qdrant,
    COLLECTION_NAME,
} from "../config/qdrant.js";

// Reusable filter to find all chunks belonging to one PDF
const getDocumentFilter = (documentId) => ({
    must: [
        {
            key: "documentId",
            match: {
                value: documentId,
            },
        },
    ],
});

// Get all chunks belonging to a document
const getDocumentChunks = async (documentId) => {
    let allPoints = [];
    let offset = undefined;

    while (true) {
        const result = await qdrant.scroll(
            COLLECTION_NAME,
            {
                filter: getDocumentFilter(documentId),
                limit: 100,
                offset,
                with_payload: true,
                with_vector: false,
            }
        );

        allPoints.push(...result.points);

        if (!result.next_page_offset) {
            break;
        }

        offset = result.next_page_offset;
    }

    return allPoints;
};

// STEP 1: Get all uploaded documents
export const getAllDocuments = async () => {
    let allPoints = [];
    let offset = undefined;

    // Read all stored chunks page by page
    while (true) {
        const result = await qdrant.scroll(
            COLLECTION_NAME,
            {
                limit: 100,
                offset,
                with_payload: true,
                with_vector: false,
            }
        );

        allPoints.push(...result.points);

        if (!result.next_page_offset) {
            break;
        }

        offset = result.next_page_offset;
    }

    // Group chunks belonging to the same PDF
    const documentsMap = new Map();

    for (const point of allPoints) {
        const payload = point.payload;

        if (!payload || !payload.documentId) {
            continue;
        }

        const documentId = payload.documentId;

        if (!documentsMap.has(documentId)) {
            documentsMap.set(documentId, {
                documentId,
                fileName: payload.fileName,
                totalChunks: 0,
                uploadedAt: payload.uploadedAt,
            });
        }

        documentsMap.get(documentId).totalChunks++;
    }

    return Array.from(documentsMap.values());
};

// STEP 2: Get one document by ID
export const getDocumentById = async (documentId) => {
    const chunks = await getDocumentChunks(documentId);

    if (chunks.length === 0) {
        return null;
    }

    const firstChunk = chunks[0].payload;

    return {
        documentId,
        fileName: firstChunk.fileName,
        totalChunks: chunks.length,
        uploadedAt: firstChunk.uploadedAt,
        chunks: chunks.map((point) => ({
            chunkIndex: point.payload.chunkIndex,
            text: point.payload.chunkText,
        })),
    };
};

// STEP 3: Delete one document and all its chunks
export const deleteDocumentById = async (documentId) => {
    // Check whether document exists
    const chunks = await getDocumentChunks(documentId);

    if (chunks.length === 0) {
        return false;
    }

    // Delete every Qdrant point belonging to this PDF
    await qdrant.delete(
        COLLECTION_NAME,
        {
            filter: getDocumentFilter(documentId),
            wait: true,
        }
    );

    return true;
};
