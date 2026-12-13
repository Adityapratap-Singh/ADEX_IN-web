import type { VercelRequest, VercelResponse } from "@vercel/node";

declare function handler(request: VercelRequest, response: VercelResponse): Promise<void>;

export default handler;
