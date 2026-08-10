import { PrismaClient } from '@prisma/client';
import { PrismaNeon } from '@prisma/adapter-neon';
import fs from 'fs';
import path from 'path';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL is required for seed');
}

const adapter = new PrismaNeon({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Seeding Kenyan schools from data/schools.json...');

  const dataPath = path.join(__dirname, '..', 'data', 'schools.json');
  const raw = fs.readFileSync(dataPath, 'utf-8');
  const schools: Array<Record<string, unknown>> = JSON.parse(raw);

  let created = 0;
  let updated = 0;

  for (const s of schools) {
    const slug = String(s.slug);
    const record = {
      slug,
      indexNo:
        String(s.indexNo || '') ||
        `KSO-${String(s.id || 1).padStart(4, '0')}`,
      name: String(s.name),
      county: String(s.county),
      tier: String(s.tier),
      rank: (s.rank as number | null) ?? null,
      gender: (s.gender as string | null) ?? null,
      cluster: (s.cluster as string | null) ?? null,
      shortName: (s.shortName as string | null) ?? null,
      address: (s.address as string | null) ?? null,
      website: (s.website as string | null) ?? null,
      phone: (s.phone as string | null) ?? null,
      email: (s.email as string | null) ?? null,
      lat: (s.lat as number | null) ?? null,
      lng: (s.lng as number | null) ?? null,
      gpsConfidence: (s.gpsConfidence as string | null) ?? null,
      sportsNicknames: (s.sportsNicknames as string | null) ?? null,
      notes: (s.notes as string | null) ?? null,
      established: (s.established as string | null) ?? null,
      sources: s.sources ?? [],
    };

    const existing = await prisma.school.findUnique({ where: { slug } });
    if (existing) {
      await prisma.school.update({ where: { slug }, data: record });
      updated += 1;
    } else {
      await prisma.school.create({ data: record });
      created += 1;
    }
  }

  console.log(`✅ Seed complete. created=${created} updated=${updated} total=${schools.length}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
