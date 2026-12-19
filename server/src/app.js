import cors from "cors";
import express from "express";
import expenseRoutes from "./routes/expenseRoutes.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";

export function createApp(clientOrigin) {
  const app = express();
  app.use(cors({ origin: clientOrigin || true }));
  app.use(express.json());
  app.get("/api/health", (_req, res) => res.json({ ok: true }));
  app.use("/api/expenses", expenseRoutes);
  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
