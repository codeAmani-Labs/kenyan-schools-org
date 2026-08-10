/**
 * Platform email map for kenyanschools.org
 *
 * Public addresses (use on site & as Resend from/to where domain is verified):
 *   contact@kenyanschools.org      → forwards to hq@codeamanilabs.com
 *   contributors@kenyanschools.org → forwards to hq@codeamanilabs.com
 *   listings@kenyanschools.org     → forwards to info@codeamani.com
 *
 * Forwarding is configured at the mailbox/DNS host (e.g. Porkbun).
 * Resend sends *from* verified kenyanschools.org addresses.
 */

export const PLATFORM_EMAILS = {
  contact: 'contact@kenyanschools.org',
  contributors: 'contributors@kenyanschools.org',
  listings: 'listings@kenyanschools.org',
} as const;

export type PlatformMailbox = keyof typeof PLATFORM_EMAILS;

/** Documented forward targets (ops / docs only — not used as Resend "to" for public mail). */
export const EMAIL_FORWARD_TARGETS = {
  contact: 'hq@codeamanilabs.com',
  contributors: 'hq@codeamanilabs.com',
  listings: 'info@codeamani.com',
} as const;

export const EMAIL_DIRECTORY: Array<{
  key: PlatformMailbox;
  address: string;
  label: string;
  purpose: string;
  forwardsTo: string;
}> = [
  {
    key: 'contact',
    address: PLATFORM_EMAILS.contact,
    label: 'General contact',
    purpose: 'Questions, press, partnerships, and general inquiries about the directory.',
    forwardsTo: EMAIL_FORWARD_TARGETS.contact,
  },
  {
    key: 'contributors',
    address: PLATFORM_EMAILS.contributors,
    label: 'Contributors',
    purpose: 'Contributor applications, review notices, and volunteer coordination.',
    forwardsTo: EMAIL_FORWARD_TARGETS.contributors,
  },
  {
    key: 'listings',
    address: PLATFORM_EMAILS.listings,
    label: 'Listings & data',
    purpose: 'School listing updates, data partnerships, and bulk correction requests.',
    forwardsTo: EMAIL_FORWARD_TARGETS.listings,
  },
];

export function mailto(
  mailbox: PlatformMailbox | string,
  opts?: { subject?: string; body?: string },
): string {
  const address =
    mailbox in PLATFORM_EMAILS
      ? PLATFORM_EMAILS[mailbox as PlatformMailbox]
      : mailbox;
  const params = new URLSearchParams();
  if (opts?.subject) params.set('subject', opts.subject);
  if (opts?.body) params.set('body', opts.body);
  const q = params.toString();
  return q ? `mailto:${address}?${q}` : `mailto:${address}`;
}

/**
 * Resend "from" display — domain kenyanschools.org is verified in Resend
 * (id 2371a745-4ab2-41b3-b390-027b845892c5). Override via env if needed.
 */
export function resendFrom(mailbox: PlatformMailbox = 'contact'): string {
  const name =
    process.env.RESEND_FROM_NAME?.trim() || 'Kenyan Schools Directory';
  const override = process.env.RESEND_FROM_EMAIL?.trim();
  if (override) return `${name} <${override}>`;
  return `${name} <${PLATFORM_EMAILS[mailbox]}>`;
}

export function inboxForTopic(
  topic: 'general' | 'contribute' | 'listings' | 'support' | 'privacy',
): string {
  switch (topic) {
    case 'contribute':
      return PLATFORM_EMAILS.contributors;
    case 'listings':
      return PLATFORM_EMAILS.listings;
    case 'support':
    case 'privacy':
    case 'general':
    default:
      return PLATFORM_EMAILS.contact;
  }
}
