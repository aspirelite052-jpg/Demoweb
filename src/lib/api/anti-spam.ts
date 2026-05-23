import { FORM_LIMITS, FORM_MESSAGES } from "@/constants/forms";

export function validateAntiSpam(fields: {
  website?: string;
  formStartedAt: number;
}): { ok: true } | { ok: false; message: string; status: number } {
  if (fields.website && fields.website.length > 0) {
    return { ok: false, message: FORM_MESSAGES.spamDetected, status: 400 };
  }

  const elapsedMs = Date.now() - fields.formStartedAt;
  const minMs = FORM_LIMITS.minSubmitSeconds * 1000;
  const maxMs = FORM_LIMITS.maxSubmitHours * 60 * 60 * 1000;

  if (elapsedMs < minMs) {
    return { ok: false, message: FORM_MESSAGES.spamDetected, status: 400 };
  }

  if (elapsedMs > maxMs) {
    return {
      ok: false,
      message: "Form session expired. Please refresh and try again.",
      status: 400,
    };
  }

  return { ok: true };
}
