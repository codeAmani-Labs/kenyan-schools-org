import { defineConfig } from 'prisma/config';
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
    // Pooled Neon URL for project rough-truth-55533871.
    // Prisma loads this file for every prisma command, including prisma generate.
    // Preview builds have no DATABASE_URL, so fall back to a placeholder that points
    // nowhere. prisma generate never connects. Migrations are run by hand only and
    // must never be run against the placeholder.
    url:
      process.env.DATABASE_URL ||
      'postgresql://placeholder:placeholder@localhost:5432/placeholder',
  },
});
