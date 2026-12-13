import { getResumeFilename, readResumePdf, resolveResumeLens } from "../server/resumeFiles.js";

export default async function handler(request, response) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    response.status(405).json({ ok: false, error: "method_not_allowed" });
    return;
  }

  const lens = resolveResumeLens(request.query.lens);
  let resume;
  try {
    resume = await readResumePdf(lens);
  } catch (error) {
    console.error("Resume download failed:", error.message);
    response.status(503).json({ ok: false, error: "resume_unavailable" });
    return;
  }

  response.setHeader("Content-Type", "application/pdf");
  response.setHeader("Content-Disposition", `attachment; filename="${getResumeFilename(lens)}"`);
  response.setHeader("Content-Length", resume.length);
  response.setHeader("Cache-Control", "private, no-store");
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.status(200).send(resume);
}
