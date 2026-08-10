/**
 * Hazina-style Environment Variable Management (lazy)
 *
 * - Centralized typed access to env vars
 * - Soft load: no throw at import; missing core keys throw only when accessed
 * - So public API / static pages work when only DATABASE_URL is set
 * - R2 / admin secrets asserted at the call site that needs them
 *
 * Usage:
 *   import { env, assertSecrets } from '@/lib/env';
 *   const dbUrl = env.DATABASE_URL;
 *
 * Local: Hazina inject → .env.local
 * Host: hazina push / Vercel env (encrypted)
 */

const optional = (value: string | undefined, defaultValue = ""): string =>
  value || defaultValue;

type EnvShape = {
  DATABASE_URL: string;
  DIRECT_DATABASE_URL: string;
  ADMIN_SECRET: string;
  /** Comma-separated emails allowed for /admin (Neon Auth). */
  ADMIN_EMAILS: string;
  CLOUDFLARE_API_TOKEN: string;
  CLOUDFLARE_ACCOUNT_ID: string;
  CLOUDFLARE_ACCESS_KEY_ID: string;
  CLOUDFLARE_SECRET_ACCESS_KEY: string;
  CLOUDFLARE_S3_API_ENDPOINT: string;
  CLOUDFLARE_R2_ACCOUNT_ID: string;
  CLOUDFLARE_R2_ACCESS_KEY_ID: string;
  CLOUDFLARE_R2_SECRET_ACCESS_KEY: string;
  CLOUDFLARE_R2_BUCKET_NAME: string;
  CLOUDFLARE_R2_PUBLIC_URL: string;
  EDIT_ZONE_DNS_API_TOKEN: string;
  NEXT_PUBLIC_SITE_URL: string;
  /** Canonical public URL (full-dev-template). Prefer over NEXT_PUBLIC_SITE_URL. */
  NEXT_PUBLIC_APP_URL: string;
  NEON_AUTH_BASE_URL: string;
  NEON_AUTH_COOKIE_SECRET: string;
  GITHUB_REPO: string;
  GITHUB_CLIENT_ID: string;
  GITHUB_CLIENT_SECRET: string;
  RESEND_API_KEY: string;
  AI_GATEWAY_API_KEY: string;
  PORKBUN_API_KEY: string;
  PORKBUN_SECRET_KEY: string;
  NODE_ENV: string;
  isProduction: boolean;
  isDevelopment: boolean;
};

/** Keys that must be non-empty when first read (public site can run with only DB). */
const CORE_ON_ACCESS: (keyof EnvShape)[] = ["DATABASE_URL"];

function loadEnv(): EnvShape {
  const nodeEnv = process.env.NODE_ENV || "development";
  return {
    DATABASE_URL: optional(process.env.DATABASE_URL),
    DIRECT_DATABASE_URL: optional(process.env.DIRECT_DATABASE_URL),
    ADMIN_SECRET: optional(process.env.ADMIN_SECRET),
    ADMIN_EMAILS: optional(process.env.ADMIN_EMAILS || process.env.ADMIN_EMAIL),
    NEON_AUTH_BASE_URL: optional(process.env.NEON_AUTH_BASE_URL),
    NEON_AUTH_COOKIE_SECRET: optional(process.env.NEON_AUTH_COOKIE_SECRET),
    CLOUDFLARE_API_TOKEN: optional(process.env.CLOUDFLARE_API_TOKEN),
    CLOUDFLARE_ACCOUNT_ID: optional(process.env.CLOUDFLARE_ACCOUNT_ID),
    CLOUDFLARE_ACCESS_KEY_ID: optional(process.env.CLOUDFLARE_ACCESS_KEY_ID),
    CLOUDFLARE_SECRET_ACCESS_KEY: optional(process.env.CLOUDFLARE_SECRET_ACCESS_KEY),
    CLOUDFLARE_S3_API_ENDPOINT: optional(process.env.CLOUDFLARE_S3_API_ENDPOINT),
    CLOUDFLARE_R2_ACCOUNT_ID: optional(process.env.CLOUDFLARE_R2_ACCOUNT_ID),
    CLOUDFLARE_R2_ACCESS_KEY_ID: optional(process.env.CLOUDFLARE_R2_ACCESS_KEY_ID),
    CLOUDFLARE_R2_SECRET_ACCESS_KEY: optional(
      process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY,
    ),
    CLOUDFLARE_R2_BUCKET_NAME: optional(process.env.CLOUDFLARE_R2_BUCKET_NAME),
    CLOUDFLARE_R2_PUBLIC_URL: optional(process.env.CLOUDFLARE_R2_PUBLIC_URL),
    EDIT_ZONE_DNS_API_TOKEN: optional(process.env.EDIT_ZONE_DNS_API_TOKEN),
    NEXT_PUBLIC_APP_URL: optional(
      process.env.NEXT_PUBLIC_APP_URL || process.env.NEXT_PUBLIC_SITE_URL,
      "https://kenyanschools.org",
    ),
    NEXT_PUBLIC_SITE_URL: optional(
      process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_APP_URL,
      "https://kenyanschools.org",
    ),
    GITHUB_REPO: optional(
      process.env.GITHUB_REPO,
      "codeAmani-Labs/kenyan-schools-org",
    ),
    GITHUB_CLIENT_ID: optional(process.env.GITHUB_CLIENT_ID),
    GITHUB_CLIENT_SECRET: optional(process.env.GITHUB_CLIENT_SECRET),
    RESEND_API_KEY: optional(process.env.RESEND_API_KEY),
    AI_GATEWAY_API_KEY: optional(process.env.AI_GATEWAY_API_KEY),
    PORKBUN_API_KEY: optional(process.env.PORKBUN_API_KEY),
    PORKBUN_SECRET_KEY: optional(process.env.PORKBUN_SECRET_KEY),
    NODE_ENV: nodeEnv,
    isProduction: nodeEnv === "production",
    isDevelopment: nodeEnv !== "production",
  };
}

let _env: EnvShape | undefined;

function ensureEnv(): EnvShape {
  if (!_env) _env = loadEnv();
  return _env;
}

export const env: EnvShape = new Proxy({} as EnvShape, {
  get(_t, prop: string | symbol) {
    const e = ensureEnv();
    if (typeof prop !== "string") return undefined;
    if (prop === "isProduction" || prop === "isDevelopment" || prop === "NODE_ENV") {
      return (e as Record<string, unknown>)[prop];
    }
    const value = (e as Record<string, unknown>)[prop];
    if (
      CORE_ON_ACCESS.includes(prop as keyof EnvShape) &&
      (value === undefined || value === "")
    ) {
      throw new Error(
        `Missing env: ${prop}. Wire via Hazina inject (kenyan-schools-org) or Vercel env.`,
      );
    }
    return value;
  },
});

export type Env = EnvShape;

/** Assert specific secrets are present at runtime (e.g. in a route handler). */
export function assertSecrets(...keys: (keyof EnvShape)[]) {
  const e = ensureEnv();
  const missing: string[] = [];
  for (const key of keys) {
    if (key === "isProduction" || key === "isDevelopment" || key === "NODE_ENV") {
      continue;
    }
    if (!e[key]) missing.push(String(key));
  }
  if (missing.length) {
    throw new Error(`Critical secret(s) missing: ${missing.join(", ")}`);
  }
}

/** True when Neon connection string is configured. */
export function hasDatabase(): boolean {
  return Boolean(ensureEnv().DATABASE_URL?.trim());
}

/** True when R2 credentials are complete enough to upload. */
export function hasR2(): boolean {
  const e = ensureEnv();
  return Boolean(
    (e.CLOUDFLARE_R2_ACCOUNT_ID || e.CLOUDFLARE_ACCOUNT_ID) &&
      (e.CLOUDFLARE_R2_ACCESS_KEY_ID || e.CLOUDFLARE_ACCESS_KEY_ID) &&
      (e.CLOUDFLARE_R2_SECRET_ACCESS_KEY || e.CLOUDFLARE_SECRET_ACCESS_KEY) &&
      e.CLOUDFLARE_R2_BUCKET_NAME,
  );
}

/** Admin secret — never falls back to a hardcoded value in production. */
export function getAdminSecret(): string | null {
  const secret = ensureEnv().ADMIN_SECRET?.trim();
  if (!secret) return null;
  if (secret === "dev-secret" && ensureEnv().isProduction) return null;
  return secret;
}
