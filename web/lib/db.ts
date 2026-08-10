import { PrismaClient } from '@prisma/client';
import { PrismaNeon } from '@prisma/adapter-neon';
import { env, hasDatabase } from './env';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrisma(): PrismaClient {
  if (!hasDatabase()) {
    throw new Error('DATABASE_URL is not configured');
  }
  const adapter = new PrismaNeon({ connectionString: env.DATABASE_URL });
  return new PrismaClient({
    adapter,
    log: env.isDevelopment ? ['error', 'warn'] : ['error'],
  });
}

/**
 * Lazy Prisma client. Accessing `.school` etc. initializes the connection.
 * Prefer try/catch + static JSON fallback in public API routes.
 */
export const prisma: PrismaClient = new Proxy({} as PrismaClient, {
  get(_target, prop, receiver) {
    if (!globalForPrisma.prisma) {
      globalForPrisma.prisma = createPrisma();
    }
    const client = globalForPrisma.prisma;
    const value = Reflect.get(client, prop, receiver);
    return typeof value === 'function' ? value.bind(client) : value;
  },
});

export default prisma;

/** Run a DB query; return null on missing config or connection failure. */
export async function tryDb<T>(fn: (db: PrismaClient) => Promise<T>): Promise<T | null> {
  if (!hasDatabase()) return null;
  try {
    return await fn(prisma);
  } catch (err) {
    console.error('[db] query failed, caller should use fallback:', err);
    return null;
  }
}
