import { readFile } from "node:fs/promises";

const RESUME_FILENAMES = Object.freeze({
  all: "aditya-resume.pdf",
  tech: "resume-tech.pdf",
  research: "resume-research.pdf",
  leadership: "resume-leadership.pdf",
  management: "resume-management.pdf",
  founder: "resume-founder.pdf"
});

export function resolveResumeLens(value) {
  return typeof value === "string" && Object.hasOwn(RESUME_FILENAMES, value)
    ? value
    : "tech";
}

export function getResumeFilename(lens) {
  return RESUME_FILENAMES[lens] || RESUME_FILENAMES.tech;
}

export async function readResumePdf(lens) {
  const filename = getResumeFilename(lens);
  return readFile(new URL(`../portfolio-new/api/_assets/${filename}`, import.meta.url));
}
