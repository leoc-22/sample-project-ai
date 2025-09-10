import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(0).max(65535).default(3000),
  JWT_SECRET: z.string().default('dev-secret-change-me'),
  HTTP_TIMEOUT_MS: z.coerce.number().int().positive().default(5000),
  EXTERNAL_API_URL: z.string().url().default('https://api.example.com')
});

export type Env = z.infer<typeof EnvSchema>;

export const env: Env = EnvSchema.parse(process.env);

