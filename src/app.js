
import "dotenv/config";

import express from "express";
import cors from "cors";

import documentRoutes from "./routes/document.routes.js";
import chatRoutes from "./routes/chat.routes.js";

import {
    createCollection,
    createDocumentPayloadIndex,
} from "./config/qdrant.js";

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "AI Customer Support Agent API is running",
    });
});

app.use("/api/documents", documentRoutes);

app.use("/api/chat", chatRoutes);


// Handle errors
app.use((error, req, res, next) => {
    console.error("Server error:", error);

    res.status(error.status || 500).json({
        success: false,
        message: error.message || "Internal server error",
    });
});

app.use("/api/documents", documentRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await createCollection();

        await createDocumentPayloadIndex();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error(
            "Server startup failed:",
            error.message
        );

        process.exit(1);
    }
};

startServer();
