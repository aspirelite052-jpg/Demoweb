import {
  ALLOWED_FILE_EXTENSIONS,
  ALLOWED_FILE_TYPES,
  FORM_LIMITS,
} from "@/constants/forms";
import type { EmailAttachment } from "@/lib/email/resend";

const allowedMimeTypes = new Set(Object.keys(ALLOWED_FILE_TYPES));
const allowedExtSet = new Set<string>(ALLOWED_FILE_EXTENSIONS);

export function validateUploadedFiles(
  files: File[]
): { ok: true; files: File[] } | { ok: false; message: string } {
  if (files.length > FORM_LIMITS.maxFiles) {
    return {
      ok: false,
      message: `Maximum ${FORM_LIMITS.maxFiles} files allowed.`,
    };
  }

  for (const file of files) {
    if (file.size === 0) continue;

    if (file.size > FORM_LIMITS.maxFileSizeBytes) {
      return {
        ok: false,
        message: `"${file.name}" exceeds 4 MB limit.`,
      };
    }

    const ext = `.${file.name.split(".").pop()?.toLowerCase() ?? ""}`;
    const mimeOk = file.type ? allowedMimeTypes.has(file.type) : false;
    const extOk = allowedExtSet.has(ext);

    if (!mimeOk && !extOk) {
      return {
        ok: false,
        message: `"${file.name}" is not an allowed file type (PDF, images, Office, CSV, TXT).`,
      };
    }
  }

  return { ok: true, files: files.filter((f) => f.size > 0) };
}

export async function filesToAttachments(
  files: File[]
): Promise<EmailAttachment[]> {
  const attachments: EmailAttachment[] = [];

  for (const file of files) {
    const buffer = Buffer.from(await file.arrayBuffer());
    attachments.push({
      filename: file.name,
      content: buffer,
    });
  }

  return attachments;
}
