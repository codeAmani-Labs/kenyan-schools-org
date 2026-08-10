import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { hasDatabase } from '@/lib/env';
import { notifyNewContributorApplication } from '@/lib/email/resend';

export async function POST(request: NextRequest) {
  try {
    if (!hasDatabase()) {
      return NextResponse.json(
        {
          error:
            'Applications are temporarily unavailable. Email contributors@kenyanschools.org instead.',
        },
        { status: 503 },
      );
    }

    const body = await request.json();

    const {
      fullName,
      githubUsername,
      email,
      motivation,
      areasOfInterest,
      experience,
      publicListing,
    } = body;

    if (!fullName || !email || !motivation || !areasOfInterest?.length) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 },
      );
    }

    const application = await prisma.contributorApplication.create({
      data: {
        fullName,
        githubUsername: githubUsername || null,
        email,
        motivation,
        areasOfInterest,
        experience: experience || null,
        publicListing: publicListing !== false,
        status: 'pending',
      },
    });

    const mail = await notifyNewContributorApplication({
      fullName,
      email,
      githubUsername,
      areasOfInterest,
      motivation,
      experience,
      applicationId: application.id,
    });

    if (!mail.ok) {
      if (!mail.skipped) {
        console.error('[apply] notification email failed:', mail.error);
      }
    }

    return NextResponse.json({ success: true, id: application.id });
  } catch (error: unknown) {
    console.error('Application error:', error);
    return NextResponse.json(
      { error: 'Failed to submit application' },
      { status: 500 },
    );
  }
}
