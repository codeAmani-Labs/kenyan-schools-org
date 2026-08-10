import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { hasDatabase } from '@/lib/env';
import { requireAdmin } from '@/lib/auth/session';
import { sendContributorWelcome } from '@/lib/email/resend';

export async function GET(_req: NextRequest) {
  const authz = await requireAdmin();
  if (!authz.ok) {
    return NextResponse.json({ error: authz.error }, { status: authz.status });
  }
  if (!hasDatabase()) {
    return NextResponse.json(
      { error: 'Database not configured' },
      { status: 503 },
    );
  }

  const applications = await prisma.contributorApplication.findMany({
    where: { status: 'pending' },
    orderBy: { submittedAt: 'desc' },
  });

  return NextResponse.json({ applications, admin: authz.user.email });
}

export async function POST(req: NextRequest) {
  const authz = await requireAdmin();
  if (!authz.ok) {
    return NextResponse.json({ error: authz.error }, { status: authz.status });
  }
  if (!hasDatabase()) {
    return NextResponse.json(
      { error: 'Database not configured' },
      { status: 503 },
    );
  }

  const body = await req.json();
  const { id, status } = body;

  const application = await prisma.contributorApplication.findUnique({
    where: { id },
  });
  if (!application) {
    return NextResponse.json({ error: 'Application not found' }, { status: 404 });
  }

  await prisma.contributorApplication.update({
    where: { id },
    data: {
      status,
      reviewedAt: new Date(),
    },
  });

  if (status === 'approved') {
    const mail = await sendContributorWelcome({
      fullName: application.fullName,
      email: application.email,
      githubUsername: application.githubUsername,
    });
    if (!mail.ok) {
      if (!mail.skipped) {
        console.error('[admin/applications] welcome email failed:', mail.error);
      }
    }
  }

  return NextResponse.json({
    message: `Application ${status}.`,
  });
}
