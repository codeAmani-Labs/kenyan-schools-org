import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { env, hasR2 } from './env';

function getR2Config() {
  if (!hasR2()) {
    throw new Error(
      'Cloudflare R2 is not configured. Set CLOUDFLARE_R2_* (or CLOUDFLARE_ACCESS_KEY_ID aliases) via Hazina.',
    );
  }
  const accountId = env.CLOUDFLARE_R2_ACCOUNT_ID || env.CLOUDFLARE_ACCOUNT_ID;
  const accessKeyId = env.CLOUDFLARE_R2_ACCESS_KEY_ID || env.CLOUDFLARE_ACCESS_KEY_ID;
  const secretAccessKey =
    env.CLOUDFLARE_R2_SECRET_ACCESS_KEY || env.CLOUDFLARE_SECRET_ACCESS_KEY;
  const bucket = env.CLOUDFLARE_R2_BUCKET_NAME;
  const publicUrl = env.CLOUDFLARE_R2_PUBLIC_URL || '';
  const endpoint =
    env.CLOUDFLARE_S3_API_ENDPOINT || `https://${accountId}.r2.cloudflarestorage.com`;
  return { accountId, accessKeyId, secretAccessKey, bucket, publicUrl, endpoint };
}

let _client: S3Client | undefined;

function getClient(): S3Client {
  if (!_client) {
    const { accessKeyId, secretAccessKey, endpoint } = getR2Config();
    _client = new S3Client({
      region: 'auto',
      endpoint,
      credentials: {
        accessKeyId,
        secretAccessKey,
      },
    });
  }
  return _client;
}

export async function uploadToR2({
  key,
  body,
  contentType,
}: {
  key: string;
  body: Buffer | Uint8Array;
  contentType?: string;
  filename?: string;
}) {
  const { bucket, publicUrl, endpoint } = getR2Config();
  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key,
    Body: body,
    ContentType: contentType,
  });

  await getClient().send(command);

  const url = publicUrl
    ? `${publicUrl.replace(/\/$/, '')}/${key}`
    : `${endpoint.replace(/\/$/, '')}/${bucket}/${key}`;

  return { key, url };
}

export function generateEvidenceKey(originalName: string) {
  const date = new Date().toISOString().slice(0, 10);
  const safe = originalName.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 80);
  const random = Math.random().toString(36).slice(2, 10);
  return `evidence/${date}/${random}-${safe}`;
}
