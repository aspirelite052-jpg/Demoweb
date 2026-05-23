/** Shared form limits and copy */
export const FORM_LIMITS = {
  nameMin: 2,
  nameMax: 120,
  companyMax: 160,
  phoneMin: 6,
  phoneMax: 24,
  emailMax: 254,
  messageMin: 10,
  messageMax: 5000,
  requirementsMin: 10,
  requirementsMax: 8000,
  maxFiles: 3,
  maxFileSizeBytes: 4 * 1024 * 1024, // 4 MB (Vercel-friendly)
  minSubmitSeconds: 3,
  maxSubmitHours: 24,
} as const;

export const ALLOWED_FILE_TYPES = {
  "application/pdf": [".pdf"],
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"],
  "image/webp": [".webp"],
  "text/plain": [".txt"],
  "text/csv": [".csv"],
  "application/vnd.ms-excel": [".xls"],
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [
    ".xlsx",
  ],
  "application/msword": [".doc"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [
    ".docx",
  ],
} as const;

export const ALLOWED_FILE_EXTENSIONS = Object.values(ALLOWED_FILE_TYPES).flat();

export const FORM_MESSAGES = {
  genericError:
    "We could not process your request. Please try again or call us during business hours.",
  rateLimited:
    "Too many requests. Please wait a moment or contact us by phone.",
  spamDetected: "Submission blocked. Please contact us directly by phone.",
  quoteSuccess:
    "Your quote request has been received. Our sales team will respond during business hours.",
  contactSuccess:
    "Thank you. Your message has been received and we will respond shortly.",
} as const;
