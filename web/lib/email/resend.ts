/**
 * Resend transactional mail — resend-agent patterns.
 * Env: RESEND_API_KEY via Hazina. From addresses must be on a verified domain.
 */

import {
  PLATFORM_EMAILS,
  resendFrom,
  type PlatformMailbox,
} from '@/lib/email/addresses';

export type SendEmailInput = {
  /** Destination inbox (usually a platform @kenyanschools.org address). */
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  /** Which platform identity to send as (default contact). */
  fromMailbox?: PlatformMailbox;
  /** Reply-To (e.g. form submitter). */
  replyTo?: string | string[];
  tags?: Array<{ name: string; value: string }>;
};

export type SendEmailResult =
  | { ok: true; id?: string }
  | { ok: false; error: string; skipped?: boolean };

export function isResendConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim());
}

export async function sendEmail(
  input: SendEmailInput,
): Promise<SendEmailResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.warn('[resend] RESEND_API_KEY missing — email not sent:', input.subject);
    return { ok: false, error: 'RESEND_API_KEY not configured', skipped: true };
  }

  const to = Array.isArray(input.to) ? input.to : [input.to];
  const payload: Record<string, unknown> = {
    from: resendFrom(input.fromMailbox ?? 'contact'),
    to,
    subject: input.subject,
    html: input.html,
  };
  if (input.text) payload.text = input.text;
  if (input.replyTo) {
    payload.reply_to = Array.isArray(input.replyTo)
      ? input.replyTo
      : [input.replyTo];
  }
  if (input.tags?.length) payload.tags = input.tags;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = (await res.json().catch(() => ({}))) as {
      id?: string;
      message?: string;
      name?: string;
    };

    if (!res.ok) {
      const msg = data.message || data.name || `resend_http_${res.status}`;
      console.error('[resend] send failed:', msg);
      return { ok: false, error: msg };
    }

    return { ok: true, id: data.id };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'resend_network_error';
    console.error('[resend]', msg);
    return { ok: false, error: msg };
  }
}

/** Notify ops of a new contributor application. */
export async function notifyNewContributorApplication(opts: {
  fullName: string;
  email: string;
  githubUsername?: string | null;
  areasOfInterest: string[];
  motivation: string;
  experience?: string | null;
  applicationId: string;
}) {
  const html = `
    <h2>New contributor application</h2>
    <p><strong>Name:</strong> ${escapeHtml(opts.fullName)}</p>
    <p><strong>Email:</strong> <a href="mailto:${escapeHtml(opts.email)}">${escapeHtml(opts.email)}</a></p>
    <p><strong>GitHub:</strong> ${
      opts.githubUsername
        ? `<a href="https://github.com/${escapeHtml(opts.githubUsername)}">@${escapeHtml(opts.githubUsername)}</a>`
        : 'Not provided'
    }</p>
    <p><strong>Areas:</strong> ${escapeHtml(opts.areasOfInterest.join(', '))}</p>
    <p><strong>Motivation:</strong></p>
    <blockquote>${escapeHtml(opts.motivation)}</blockquote>
    ${
      opts.experience
        ? `<p><strong>Experience:</strong></p><blockquote>${escapeHtml(opts.experience)}</blockquote>`
        : ''
    }
    <p><strong>Application ID:</strong> ${escapeHtml(opts.applicationId)}</p>
    <p><a href="https://kenyanschools.org/admin/applications">Review in admin</a></p>
  `;

  return sendEmail({
    fromMailbox: 'contributors',
    to: PLATFORM_EMAILS.contributors,
    replyTo: opts.email,
    subject: `New contributor application: ${opts.fullName}`,
    html,
    tags: [
      { name: 'app', value: 'kenyan-schools-org' },
      { name: 'kind', value: 'contributor-application' },
    ],
  });
}

/** Welcome mail when an application is approved. */
export async function sendContributorWelcome(opts: {
  fullName: string;
  email: string;
  githubUsername?: string | null;
}) {
  const html = `
    <h1>Welcome, ${escapeHtml(opts.fullName)}!</h1>
    <p>Thank you for applying to contribute to the Kenyan Schools Directory.</p>
    <p>Your application has been <strong>approved</strong>.</p>
    <p>Sign in at <a href="https://kenyanschools.org/auth/sign-in">kenyanschools.org/auth/sign-in</a>
       with the same email when contributing.</p>
    ${
      opts.githubUsername
        ? `<p>Collaborate on GitHub: <a href="https://github.com/codeAmani-Labs/kenyan-schools-org">codeAmani-Labs/kenyan-schools-org</a></p>`
        : ''
    }
    <p>Questions? Write to <a href="mailto:${PLATFORM_EMAILS.contributors}">${PLATFORM_EMAILS.contributors}</a>.</p>
    <p>— CodeAmani Labs · Kenyan Schools Directory</p>
  `;

  return sendEmail({
    fromMailbox: 'contributors',
    to: opts.email,
    replyTo: PLATFORM_EMAILS.contributors,
    subject: 'Welcome — Kenyan Schools Directory contributors',
    html,
    tags: [
      { name: 'app', value: 'kenyan-schools-org' },
      { name: 'kind', value: 'contributor-welcome' },
    ],
  });
}

/** Site contact form → correct platform mailbox. */
export async function notifyContactForm(opts: {
  name: string;
  email: string;
  topic: 'general' | 'contribute' | 'listings' | 'support';
  message: string;
  to: string;
}) {
  const html = `
    <h2>Website contact form</h2>
    <p><strong>Topic:</strong> ${escapeHtml(opts.topic)}</p>
    <p><strong>From:</strong> ${escapeHtml(opts.name)} &lt;${escapeHtml(opts.email)}&gt;</p>
    <p><strong>Message:</strong></p>
    <blockquote>${escapeHtml(opts.message).replace(/\n/g, '<br/>')}</blockquote>
  `;

  const fromMailbox: PlatformMailbox =
    opts.topic === 'contribute'
      ? 'contributors'
      : opts.topic === 'listings'
        ? 'listings'
        : 'contact';

  return sendEmail({
    fromMailbox,
    to: opts.to,
    replyTo: opts.email,
    subject: `[${opts.topic}] Contact form — ${opts.name}`,
    html,
    tags: [
      { name: 'app', value: 'kenyan-schools-org' },
      { name: 'kind', value: 'contact-form' },
      { name: 'topic', value: opts.topic },
    ],
  });
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
