import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./lib/db.js";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import messageRoutes from "./routes/message.routes.js";
import { app, server } from "./lib/socket1.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const port = process.env.CHAT_SERVICE_PORT || 5002;
console.log("Chat Service port is:", port);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));
app.use(
  cors({
    origin: process.env.NODE_ENV === "production" ? true : ["http://localhost:5173", "http://localhost:5001"],
    credentials: true,
  })
);

app.use("/api/messages", messageRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({ message: "Chat Service is running" });
});

server.listen(port, () => {
  console.log(`Chat Service running on port ${port}`);
  connectDB();
});
