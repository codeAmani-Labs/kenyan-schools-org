import { auth } from '@/lib/auth/server';

/** Neon Managed Better Auth proxy handler. */
export const { GET, POST } = auth.handler();
