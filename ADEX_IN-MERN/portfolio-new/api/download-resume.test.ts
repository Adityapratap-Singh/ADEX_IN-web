import type { VercelRequest, VercelResponse } from '@vercel/node';
import { describe, expect, it } from 'vitest';
import handler from '../../api/download-resume.js';

function mockResponse() {
  const state = {
    statusCode: 0,
    headers: new Map<string, string | number>(),
    body: undefined as unknown,
  };
  const response = {
    status(code: number) {
      state.statusCode = code;
      return response;
    },
    setHeader(name: string, value: string | number) {
      state.headers.set(name, value);
      return response;
    },
    send(body: unknown) {
      state.body = body;
      return response;
    },
    json(body: unknown) {
      state.body = body;
      return response;
    },
  } as unknown as VercelResponse;
  return { response, state };
}

describe('GET /api/download-resume', () => {
  it.each([
    ['tech', 'resume-tech.pdf'],
    ['research', 'resume-research.pdf'],
    ['leadership', 'resume-leadership.pdf'],
    ['management', 'resume-management.pdf'],
    ['founder', 'resume-founder.pdf'],
    ['all', 'aditya-resume.pdf'],
  ])('downloads the %s lens file', async (lens, filename) => {
    const request = { method: 'GET', query: { lens } } as unknown as VercelRequest;
    const { response, state } = mockResponse();

    await handler(request, response);

    expect(state.statusCode).toBe(200);
    expect(state.headers.get('Content-Type')).toBe('application/pdf');
    expect(state.headers.get('Content-Disposition')).toBe(`attachment; filename="${filename}"`);
    expect(Buffer.isBuffer(state.body)).toBe(true);
    expect((state.body as Buffer).subarray(0, 5).toString('ascii')).toBe('%PDF-');
  });

  it('uses the tech resume for unknown lens values', async () => {
    const request = { method: 'GET', query: { lens: '../../public/file.pdf' } } as unknown as VercelRequest;
    const { response, state } = mockResponse();

    await handler(request, response);

    expect(state.statusCode).toBe(200);
    expect(state.headers.get('Content-Disposition')).toBe('attachment; filename="resume-tech.pdf"');
  });

  it('rejects non-GET methods', async () => {
    const request = { method: 'POST', query: { lens: 'tech' } } as unknown as VercelRequest;
    const { response, state } = mockResponse();

    await handler(request, response);

    expect(state.statusCode).toBe(405);
  });
});
