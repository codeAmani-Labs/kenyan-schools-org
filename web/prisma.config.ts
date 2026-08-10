import { defineConfig, env } from 'prisma/config';
import { config as loadEnv } from 'dotenv';
import { resolve } from 'path';

// Prefer Next.js local inject file (Hazina → .env.local)
loadEnv({ path: resolve(process.cwd(), '.env.local') });
loadEnv(); // fallback .env

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    // Pooled Neon URL — project rough-truth-55533871
    url: env('DATABASE_URL'),
  },
});
