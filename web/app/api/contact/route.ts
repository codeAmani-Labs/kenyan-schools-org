import { NextRequest, NextResponse } from 'next/server';
import { inboxForTopic } from '@/lib/email/addresses';
import { notifyContactForm } from '@/lib/email/resend';

const TOPICS = new Set(['general', 'contribute', 'listings', 'support']);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const message = String(body.message || '').trim();
    const topic = String(body.topic || 'general').trim() as
      | 'general'
      | 'contribute'
      | 'listings'
      | 'support';

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 },
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 });
    }
    if (message.length > 8000) {
      return NextResponse.json({ error: 'Message is too long.' }, { status: 400 });
    }
    if (!TOPICS.has(topic)) {
      return NextResponse.json({ error: 'Invalid topic.' }, { status: 400 });
    }

    const to = inboxForTopic(topic);
    const result = await notifyContactForm({
      name,
      email,
      topic,
      message,
      to,
    });

    if (!result.ok) {
      if (result.skipped) {
        // Dev without Resend: still accept so UX works; log for ops
        console.log('[contact] form accepted (Resend skipped)', {
          name,
          email,
          topic,
          to,
        });
      } else {
        return NextResponse.json(
          { error: 'Could not send message. Please email us directly.' },
          { status: 502 },
        );
      }
    }

    return NextResponse.json({
      success: true,
      inbox: to,
      id: result.ok ? result.id : undefined,
    });
  } catch (err) {
    console.error('[contact]', err);
    return NextResponse.json({ error: 'Failed to submit.' }, { status: 500 });
  }
}
