
import { ai, EMBEDDING_MODEL } from "../config/gemini.js";

export const generateDocumentEmbedding = async (text, title) => {
    try {
        const formattedText = `title: ${title} | text: ${text}`;

        const response = await ai.models.embedContent({
            model: EMBEDDING_MODEL,
            contents: formattedText,
            config: {
                outputDimensionality: 768,
            },
        });

        return response.embeddings[0].values;

    } catch (error) {
        console.error("Document embedding error:", error.message);
        throw error;
    }
};

export const generateQueryEmbedding = async (question) => {
    try {
        const formattedQuestion =
            `task: question answering | query: ${question}`;

        const response = await ai.models.embedContent({
            model: EMBEDDING_MODEL,
            contents: formattedQuestion,
            config: {
                outputDimensionality: 768,
            },
        });

        return response.embeddings[0].values;

    } catch (error) {
        console.error("Query embedding error:", error.message);
        throw error;
    }
};
