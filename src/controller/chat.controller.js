
import { askQuestion } from "../services/chat.service.js";

export const chat = async (req, res) => {
    try {
        const { question } = req.body;

        if (!question || typeof question !== "string" || !question.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide a question",
            });
        }

        if (question.length > 2000) {
            return res.status(400).json({
                success: false,
                message: "Question must be under 2000 characters",
            });
        }

        const result = await askQuestion(question.trim());

        return res.status(200).json({
            success: true,
            data: result,
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Unable to process your question",
        });
    }
};
