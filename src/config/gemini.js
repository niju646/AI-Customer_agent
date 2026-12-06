
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

export const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

export const EMBEDDING_MODEL = "gemini-embedding-2";

export const CHAT_MODEL =
    process.env.GEMINI_CHAT_MODEL || "gemini-3.8-flash";

export const EMBEDDING_DIMENSIONS = 768;
