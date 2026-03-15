import express from "express";
import dotenv from "dotenv";
import cors from "cors";   // ✅ ADD THIS
import connectDB from "./utils/db.js";
import authRoutes from "./routes/authRoutes.js";
import certificateRoutes from "./routes/certificateRoutes.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors());            // ✅ ADD THIS
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/certificate", certificateRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
