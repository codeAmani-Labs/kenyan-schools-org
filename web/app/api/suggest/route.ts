import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { hasDatabase, hasR2 } from '@/lib/env';
import { uploadToR2, generateEvidenceKey } from '@/lib/r2';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    if (!hasDatabase()) {
      return NextResponse.json(
        {
          error:
            'Suggestions are temporarily unavailable (database not configured). Please open a GitHub issue instead.',
        },
        { status: 503 },
      );
    }

    const formData = await request.formData();

    const schoolId = (formData.get('schoolId') as string) || null;
    const schoolName = formData.get('schoolName') as string;
    const field = formData.get('field') as string;
    const currentValue = formData.get('currentValue') as string | null;
    const proposedValue = formData.get('proposedValue') as string;
    const source = formData.get('source') as string;
    const contributorName =
      (formData.get('contributorName') as string) || null;
    const message = (formData.get('message') as string) || null;

    const evidenceFile = formData.get('evidence') as File | null;

    let attachmentData: {
      r2Key: string;
      r2Url: string;
      filename: string;
      contentType: string;
      size: number;
    } | null = null;

    if (evidenceFile && evidenceFile.size > 0) {
      if (!hasR2()) {
        return NextResponse.json(
          {
            error:
              'Evidence upload is not configured. Submit without a file, or open a GitHub issue with attachments.',
          },
          { status: 503 },
        );
      }
      const arrayBuffer = await evidenceFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      const key = generateEvidenceKey(evidenceFile.name);
      const { url } = await uploadToR2({
        key,
        body: buffer,
        contentType: evidenceFile.type,
        filename: evidenceFile.name,
      });

      attachmentData = {
        r2Key: key,
        r2Url: url,
        filename: evidenceFile.name,
        contentType: evidenceFile.type,
        size: evidenceFile.size,
      };
    }

    const suggestion = await prisma.suggestion.create({
      data: {
        schoolId: schoolId || undefined,
        proposedSchoolName: schoolId ? undefined : schoolName,
        proposedCounty: undefined,
        field,
        currentValue,
        proposedValue,
        source: source || null,
        contributorName,
        contributorEmail: null,
        status: 'pending',
        message: message || null,
        ...(attachmentData && {
          attachments: {
            create: attachmentData,
          },
        }),
      },
      include: { attachments: true },
    });

    return NextResponse.json({
      success: true,
      id: suggestion.id,
      message: 'Suggestion stored as pending for review',
    });
  } catch (error: unknown) {
    console.error('Suggest API error:', error);
    const message =
      error instanceof Error ? error.message : 'Failed to save suggestion';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
