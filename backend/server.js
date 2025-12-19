import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import ConnectDB from './config/db.js';
import authRoutes from "./routes/auth.routes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
await ConnectDB();
app.use("/api/auth", authRoutes);
app.get
app.listen(process.env.PORT, () =>
    console.log(`🚚 Server running on port ${process.env.PORT}`)
);