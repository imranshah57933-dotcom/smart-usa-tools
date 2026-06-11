import dotenv from "dotenv";
import path from "path";
import { z } from "zod";

// Always load .env from backend root (works for src/ and dist/ runs)
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const envSchema = z.object({
  PORT: z.coerce.number().default(8787),
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  FRONTEND_ORIGIN: z.string().default("http://localhost:3000"),
  API_BASE_URL: z.string().default("http://localhost:8787"),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().default(900000),
  RATE_LIMIT_MAX: z.coerce.number().default(120),
  CONTACT_TO_EMAIL: z.string().optional().default(""),
  SMTP_HOST: z.string().optional().default(""),
  SMTP_PORT: z.coerce.number().optional().default(587),
  SMTP_USER: z.string().optional().default(""),
  SMTP_PASS: z.string().optional().default(""),
  SMTP_FROM: z.string().optional().default(""),
  ENABLE_EMAIL: z
    .string()
    .transform((v) => v === "true")
    .default("false"),
  EXCHANGE_RATE_PROVIDER: z
    .enum([
      "mock",
      "rapidapi",
      "exchangerate-api",
      "openexchangerates",
      "exchangerate-host",
      "fixer",
      "currencylayer",
      "custom",
    ])
    .default("mock"),
  EXCHANGE_RATE_API_BASE_URL: z.string().optional().default(""),
  EXCHANGE_RATE_RAPIDAPI_HOST: z.string().optional().default(""),
  EXCHANGE_RATE_API_KEY: z.string().optional().default(""),
  EXCHANGE_RATE_CACHE_TTL_SECONDS: z.coerce.number().default(86400),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("Invalid environment variables:", parsed.error.flatten().fieldErrors);
  process.exit(1);
}

export const env = parsed.data;

if (env.NODE_ENV === "development") {
  console.log("[Env] Loaded from:", path.resolve(__dirname, "../../.env"));
  console.log("[Env] Exchange provider:", env.EXCHANGE_RATE_PROVIDER);
  console.log("[Env] RapidAPI base URL:", env.EXCHANGE_RATE_API_BASE_URL || "(not set)");
  console.log("[Env] RapidAPI host:", env.EXCHANGE_RATE_RAPIDAPI_HOST || "(not set)");
  console.log("[Env] RapidAPI key exists:", Boolean(env.EXCHANGE_RATE_API_KEY));
}
