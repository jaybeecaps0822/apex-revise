import { PrismaClient } from '@prisma/client';
import { createMockPrisma } from './mockPrisma';

function shouldUseRealDatabase(): boolean {
  const url = process.env.DATABASE_URL?.trim();
  if (!url || url.includes('CHANGE_ME')) return false;
  return true;
}

let prisma: PrismaClient;

if (shouldUseRealDatabase()) {
  try {
    prisma = new PrismaClient();
  } catch (err) {
    console.warn('[AI Studio] Database not connected — using in-memory mock', err);
    prisma = createMockPrisma() as unknown as PrismaClient;
  }
} else {
  console.warn('[AI Studio] DATABASE_URL not configured — using in-memory seeded APEX store');
  prisma = createMockPrisma() as unknown as PrismaClient;
}

export { prisma };
