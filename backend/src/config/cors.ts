import cors from "cors";
import { env } from "./env";

const devOrigins = [
  "http://localhost:3000",
  "http://localhost:3001",
  "http://localhost:3002",
  "http://127.0.0.1:3000",
];

export const corsOptions: cors.CorsOptions = {
  origin: (origin, callback) => {
    if (!origin) {
      callback(null, true);
      return;
    }

    if (env.NODE_ENV === "development") {
      if (devOrigins.includes(origin) || origin.startsWith("http://localhost:")) {
        callback(null, true);
        return;
      }
    }

    if (origin === env.FRONTEND_ORIGIN) {
      callback(null, true);
      return;
    }

    callback(new Error("Not allowed by CORS"));
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Accept"],
  credentials: false,
};
