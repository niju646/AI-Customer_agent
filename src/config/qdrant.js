
import "dotenv/config";
import { QdrantClient } from "@qdrant/js-client-rest";

export const qdrant = new QdrantClient({
    url: process.env.QDRANT_URL,
    apiKey: process.env.QDRANT_API_KEY,
});

export const COLLECTION_NAME = "support_knowledge";

export const VECTOR_SIZE = 768;

export const createCollection = async () => {
    try {
        const collections = await qdrant.getCollections();

        const collectionExists = collections.collections.some(
            (collection) => collection.name === COLLECTION_NAME
        );

        if (!collectionExists) {
            await qdrant.createCollection(COLLECTION_NAME, {
                vectors: {
                    size: VECTOR_SIZE,
                    distance: "Cosine",
                },
            });

            console.log("Qdrant collection created successfully!");
        } else {
            console.log("Qdrant collection already exists!");
        }
    } catch (error) {
        console.error("Qdrant collection error:", error.message);
        throw error;
    }
};


export const createDocumentPayloadIndex = async () => {
    try {
        await qdrant.createPayloadIndex(
            COLLECTION_NAME,
            {
                field_name: "documentId",
                field_schema: "keyword",
                wait: true,
            }
        );

        console.log("Document ID payload index created successfully!");

    } catch (error) {
        console.error(
            "Payload index error:",
            error.message
        );

        throw error;
    }
};