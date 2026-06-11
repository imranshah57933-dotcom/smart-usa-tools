import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import { corsOptions } from "./config/cors";
import { apiRateLimiter } from "./middleware/rateLimiter";
import { errorHandler } from "./middleware/errorHandler";
import { notFoundHandler } from "./middleware/notFound";
import apiRoutes from "./routes";

const app = express();

app.use(helmet());
app.use(cors(corsOptions));
app.use(morgan("combined"));
app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: false, limit: "100kb" }));

app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "Smart USA Tools API",
    data: {
      version: "1.0.0",
      docs: "See backend/README.md for full route list",
      health: "/api/v1/health",
      apiBase: "/api/v1",
    },
  });
});

app.use("/api/v1", apiRateLimiter, apiRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
