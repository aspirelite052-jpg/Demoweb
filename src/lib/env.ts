import { z } from "zod";

const serverSchema = z.object({
  RESEND_API_KEY: z.string().min(1, "RESEND_API_KEY is required"),
  RESEND_FROM_EMAIL: z.string().email("RESEND_FROM_EMAIL must be a valid email"),
  QUOTE_NOTIFICATION_EMAILS: z.string().min(3),
  CONTACT_NOTIFICATION_EMAILS: z.string().optional(),
  QUOTE_RATE_LIMIT_PER_HOUR: z.coerce.number().int().positive().default(8),
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
});

const clientSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
});

export type ServerEnv = z.infer<typeof serverSchema>;

let cachedServerEnv: ServerEnv | null = null;

/** Validated server environment — call only in server contexts (API routes, server components). */
export function getServerEnv(): ServerEnv {
  if (cachedServerEnv) return cachedServerEnv;

  const parsed = serverSchema.safeParse(process.env);
  if (!parsed.success) {
    const message = parsed.error.issues
      .map((i) => `${i.path.join(".")}: ${i.message}`)
      .join("; ");
    throw new Error(`Invalid server environment: ${message}`);
  }

  cachedServerEnv = parsed.data;
  return cachedServerEnv;
}

export function getClientSiteUrl(): string {
  const parsed = clientSchema.safeParse({
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  });
  if (parsed.success && parsed.data.NEXT_PUBLIC_SITE_URL) {
    return parsed.data.NEXT_PUBLIC_SITE_URL;
  }
  return "https://jbezzina.store";
}

export function getQuoteNotificationEmails(): string[] {
  const env = getServerEnv();
  return env.QUOTE_NOTIFICATION_EMAILS.split(",")
    .map((e) => e.trim())
    .filter(Boolean);
}

export function getContactNotificationEmails(): string[] {
  const env = getServerEnv();
  const list =
    env.CONTACT_NOTIFICATION_EMAILS ?? env.QUOTE_NOTIFICATION_EMAILS;
  return list
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);
}

export function isResendConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.RESEND_FROM_EMAIL);
}
