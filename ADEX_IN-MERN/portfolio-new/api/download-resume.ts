import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getResumeFilename, readResumePdf, resolveResumeLens } from './_lib/resumeFiles';

function respondError(response: VercelResponse, status: number, error: string): void {
  response.status(status).json({ ok: false, error });
}

export default async function handler(request: VercelRequest, response: VercelResponse): Promise<void> {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    respondError(response, 405, 'method_not_allowed');
    return;
  }

  const lens = resolveResumeLens(request.query.lens);
  let resume: Buffer;
  try {
    resume = await readResumePdf(lens);
  } catch {
    respondError(response, 503, 'resume_unavailable');
    return;
  }

  response.setHeader('Content-Type', 'application/pdf');
  response.setHeader('Content-Disposition', `attachment; filename="${getResumeFilename(lens)}"`);
  response.setHeader('Content-Length', resume.length);
  response.setHeader('Cache-Control', 'private, no-store');
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.status(200).send(resume);
}
