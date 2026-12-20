import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config({ quiet: true });

const envSchema = z.object({
  BASE_URL: z
    .string()
    .url()
    .default('http://10.102.11.101:9999/rds_advising/')
    .transform((url) => (url.endsWith('/') ? url : `${url}/`)),
  TEST_ID_ATTRIBUTE: z.enum(['data-testid', 'id']).default('data-testid'),
  USER_EMAIL: z.string().min(1, 'USER_EMAIL is required in .env'),
  USER_PASSWORD: z.string().min(1, 'USER_PASSWORD is required in .env'),
  ADMIN_EMAIL: z.string().optional(),
  ADMIN_PASSWORD: z.string().optional(),
  WORKERS: z.coerce.number().int().positive().default(1),
  PARALLEL_EXECUTION: z
    .enum(['true', 'false'])
    .default('false')
    .transform((value) => value === 'true'),
  AUTH_MAX_AGE_MINUTES: z.coerce.number().int().positive().default(5),
});

export type EnvConfig = z.infer<typeof envSchema>;

function loadEnv(): EnvConfig {
  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `  - ${issue.path.join('.') || 'ENV'}: ${issue.message}`)
      .join('\n');
    throw new Error(
      `Invalid environment configuration. Check .env against .env.example:\n${details}`,
    );
  }
  return parsed.data;
}

export const env: EnvConfig = loadEnv();
