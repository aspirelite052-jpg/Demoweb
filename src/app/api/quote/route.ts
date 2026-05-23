import { NextResponse } from "next/server";
import { FORM_MESSAGES } from "@/constants/forms";
import { validateAntiSpam } from "@/lib/api/anti-spam";
import { filesToAttachments, validateUploadedFiles } from "@/lib/api/files";
import {
  getQuoteNotificationEmails,
  getServerEnv,
  isResendConfigured,
} from "@/lib/env";
import {
  buildQuoteConfirmationHtml,
  buildQuoteEmailHtml,
} from "@/lib/email/templates";
import { sendEmail } from "@/lib/email/resend";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { quoteFormSchema } from "@/lib/validations/quote";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(request: Request) {
  try {
    if (!isResendConfigured()) {
      return NextResponse.json(
        { error: "Email service is not configured." },
        { status: 503 }
      );
    }

    const env = getServerEnv();
    const ip = getClientIp(request);
    const rate = checkRateLimit(
      `quote:${ip}`,
      env.QUOTE_RATE_LIMIT_PER_HOUR,
      60 * 60 * 1000
    );

    if (!rate.allowed) {
      return NextResponse.json(
        { error: FORM_MESSAGES.rateLimited },
        {
          status: 429,
          headers: rate.retryAfterSeconds
            ? { "Retry-After": String(rate.retryAfterSeconds) }
            : undefined,
        }
      );
    }

    const formData = await request.formData();

    const raw = {
      categories: formData.getAll("categories").map(String),
      name: String(formData.get("name") ?? ""),
      company: String(formData.get("company") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      email: String(formData.get("email") ?? ""),
      urgency: String(formData.get("urgency") ?? "standard"),
      requirements: String(formData.get("requirements") ?? ""),
      website: String(formData.get("website") ?? ""),
      formStartedAt: Number(formData.get("formStartedAt")),
    };

    const spam = validateAntiSpam({
      website: raw.website,
      formStartedAt: raw.formStartedAt,
    });
    if (!spam.ok) {
      return NextResponse.json({ error: spam.message }, { status: spam.status });
    }

    const parsed = quoteFormSchema.safeParse(raw);
    if (!parsed.success) {
      const first = parsed.error.issues[0];
      return NextResponse.json(
        { error: first?.message ?? "Invalid form data" },
        { status: 400 }
      );
    }

    const uploaded = formData
      .getAll("files")
      .filter((f): f is File => f instanceof File);
    const fileCheck = validateUploadedFiles(uploaded);
    if (!fileCheck.ok) {
      return NextResponse.json({ error: fileCheck.message }, { status: 400 });
    }

    const attachments = await filesToAttachments(fileCheck.files);
    const fileNames = fileCheck.files.map((f) => f.name);
    const data = parsed.data;

    await sendEmail({
      to: getQuoteNotificationEmails(),
      subject: `[Quote] ${data.company} — ${data.name}`,
      html: buildQuoteEmailHtml(data, fileNames),
      replyTo: data.email,
      attachments: attachments.length > 0 ? attachments : undefined,
    });

    await sendEmail({
      to: [data.email],
      subject: "Quote request received — Joseph Bezzina & Co Ltd",
      html: buildQuoteConfirmationHtml(data.name),
    });

    return NextResponse.json({
      success: true,
      message: FORM_MESSAGES.quoteSuccess,
    });
  } catch (error) {
    console.error("[api/quote]", error);
    return NextResponse.json(
      { error: FORM_MESSAGES.genericError },
      { status: 500 }
    );
  }
}
