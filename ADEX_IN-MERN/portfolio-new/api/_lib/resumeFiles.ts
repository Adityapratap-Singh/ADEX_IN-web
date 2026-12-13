import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { isLensId, type LensId } from '../../src/data/lenses';

const RESUME_FILENAMES: Readonly<Record<Exclude<LensId, 'all'>, string>> = {
  tech: 'resume-tech.pdf',
  research: 'resume-research.pdf',
  leadership: 'resume-leadership.pdf',
  management: 'resume-management.pdf',
  founder: 'resume-founder.pdf',
};

export function resolveResumeLens(value: unknown): LensId {
  return typeof value === 'string' && isLensId(value) ? value : 'tech';
}

export function getResumeFilename(lens: LensId): string {
  return lens === 'all' ? 'aditya-resume.pdf' : RESUME_FILENAMES[lens];
}

export async function readResumePdf(lens: LensId): Promise<Buffer> {
  const filename = getResumeFilename(lens);
  return readFile(join(process.cwd(), 'api', '_assets', filename));
}
