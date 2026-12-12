import express from "express";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";
import authRoutes from "./routes/auth.js";
import taskRoutes from "./routes/tasks.js";
import userRoutes from "./routes/users.js";
import aiRoutes from "./routes/ai.js";
import { errorHandler } from "./middleware/errors.js";

export function createApp() {
  const app = express();
  app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173" }));
  app.use(express.json());
  app.get("/api/health", (req, res) => res.json({ success: true, data: { status: "healthy" } }));
  app.use("/api/auth", authRoutes);
  app.use("/api/tasks", taskRoutes);
  app.use("/api/users", userRoutes);
  app.use("/api/ai", aiRoutes);

  const backendDirectory = path.dirname(fileURLToPath(import.meta.url));
  const frontendDirectory = path.resolve(backendDirectory, "../../frontend/dist");
  app.use(express.static(frontendDirectory));
  app.get("/{*path}", (req, res) => res.sendFile(path.join(frontendDirectory, "index.html")));

  app.use(errorHandler);
  return app;
}
