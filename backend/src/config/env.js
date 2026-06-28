import dotenv from "dotenv";
import { z } from "zod";

dotenv.config({
    path: ".env"
});

const envSchema = z.object({
    NODE_ENV: z.enum(["development", "production", "test"]).default("development"),

    PORT: z
        .string()
        .default("5000")
        .transform(Number),
    DATABASE_URL: z.string().min(1),
    JWT_SECRET: z.string().min(32),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
    console.error("Invalid Environment Variables");
    console.error(z.treeifyError(parsed.error));
    process.exit(1);
}

export const env = parsed.data;