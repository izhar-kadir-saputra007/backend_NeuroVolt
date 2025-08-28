import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import db from "./config/dataBase.js";
import router from "./routers/index.js"; 
import User from "./models/userModels.js"; // Import model untuk sinkronisasi
import "./models/index.js";

dotenv.config();

const app = express();
app.use(cookieParser());

// Middleware untuk log request
app.use(morgan("dev")); // Menggunakan morgan dengan format log 'dev'

// Middleware CORS
app.use(
    cors({
        origin: "http://localhost:5173",
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true,
    })
);
app.use(express.json());

// Routes
app.use(router);

// Fungsi untuk menghubungkan ke database sebelum server mulai
const startServer = async () => {
    try {
        await db.authenticate(); // Menghubungkan ke database
        console.log("Database sedang terhubung...");

        // Sinkronisasi model untuk membuat tabel jika belum ada
        // await db.sync({ alter: true });
        console.log("Model disinkronisasi dengan database.");
        

        const PORT = process.env.PORT || 3500; 
        app.listen(PORT, () => {
            console.log(`Express server berjalan di port ${PORT}`);
        });
    } catch (error) {
        console.error("Error saat menghubungkan ke database:", error);
        process.exit(1);
    }
};

startServer();
