import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  LINE_CHANNEL_SECRET: z.string().min(1),
  LINE_CHANNEL_ACCESS_TOKEN: z.string().min(1),
  LINE_CHANNEL_ID: z.string().optional(),
  LINE_OA_ACCOUNT: z.string().optional(),
  NROK_URL: z.string().url().optional(),
  AI_PROVIDER: z.string().default("thai_llm"),
  AI_API_KEY: z.string().optional()
});

export const env = envSchema.parse({
  DATABASE_URL: process.env.DATABASE_URL,
  LINE_CHANNEL_SECRET: process.env.LINE_CHANNEL_SECRET,
  LINE_CHANNEL_ACCESS_TOKEN: process.env.LINE_CHANNEL_ACCESS_TOKEN,
  LINE_CHANNEL_ID: process.env.LINE_CHANNEL_ID,
  LINE_OA_ACCOUNT: process.env.LINE_OA_ACCOUNT,
  NROK_URL: process.env.NROK_URL,
  AI_PROVIDER: process.env.AI_PROVIDER,
  AI_API_KEY: process.env.AI_API_KEY
});
