import dotenv from "dotenv";
import path from "path";

// Load .env before any other imports that read env
dotenv.config({ path: path.resolve(__dirname, "../.env") });

import app from "./app";
import { env } from "./config/env";

const server = app.listen(env.PORT, () => {
  console.log(`Smart USA Tools API running on port ${env.PORT} [${env.NODE_ENV}]`);
});

process.on("SIGTERM", () => {
  server.close(() => process.exit(0));
});
