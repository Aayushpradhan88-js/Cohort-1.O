import dotenv from "dotenv";

const nodeEnv = process.env.NODE_ENV ?? "development";

dotenv.config({
  path: nodeEnv === "production" ? ".env.production" : ".env",
});

function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

function parsePort(value: string | undefined, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0 || parsed > 65535) {
    throw new Error(`Invalid PORT environment variable: "${value}"`);
  }
  return parsed;
}

export const env = Object.freeze({
  NODE_ENV: nodeEnv,
  PORT: parsePort(process.env.PORT, 3000),
  DATABASE_PASSWORD: requireEnv("DATABASE_PASSWORD"),
  DATABASE_URL: requireEnv("DATABASE_URL"),
  CLIENT_URL: requireEnv("CLIENT_URL"),
  GEMINI_API_KEY: requireEnv("GEMINI_API_KEY"),
  SUPABASE_BUCKET_URL: requireEnv("SUPABASE_BUCKET_URL")
});

export type Env = typeof env;
