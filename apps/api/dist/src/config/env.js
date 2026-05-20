import "dotenv/config";
import { z } from "zod";
const envSchema = z.object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    PORT: z.coerce.number().default(4000),
    WEB_ORIGIN: z.string().url().default("http://localhost:5173"),
    DATABASE_URL: z.string().min(1).default("postgresql://postgres:postgres@localhost:5432/manaaral_masih"),
    JWT_ACCESS_SECRET: z.string().min(16).default("development-access-secret"),
    JWT_REFRESH_SECRET: z.string().min(16).default("development-refresh-secret"),
    JWT_ACCESS_EXPIRES_IN: z.string().default("15m"),
    JWT_REFRESH_EXPIRES_IN: z.string().default("7d")
});
export const env = envSchema.parse(process.env);
