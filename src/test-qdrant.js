
import dotenv from "dotenv";
import { qdrant } from "./config/qdrant.js";

dotenv.config();

const testConnection = async () => {
    try {
        const response = await qdrant.getCollections();

        console.log("Qdrant connected successfully!");

        console.log("Available collections:");
        console.log(response.collections);

    } catch (error) {
        console.log("Qdrant connection failed!");
        console.error(error.message);
    }
};

testConnection();
