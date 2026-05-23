import { NextResponse } from "next/server";
import { FORM_MESSAGES } from "@/constants/forms";
import { validateAntiSpam } from "@/lib/api/anti-spam";
import {
  getContactNotificationEmails,
  getServerEnv,
  isResendConfigured,
} from "@/lib/env";
import { buildContactEmailHtml } from "@/lib/email/templates";
import { sendEmail } from "@/lib/email/resend";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { contactFormSchema } from "@/lib/validations/contact";

export const runtime = "nodejs";
export const maxDuration = 15;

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
      `contact:${ip}`,
      env.QUOTE_RATE_LIMIT_PER_HOUR,
      60 * 60 * 1000
    );

    if (!rate.allowed) {
      return NextResponse.json(
        { error: FORM_MESSAGES.rateLimited },
        { status: 429 }
      );
    }

    const body = (await request.json()) as Record<string, unknown>;
    const spam = validateAntiSpam({
      website: typeof body.website === "string" ? body.website : "",
      formStartedAt: Number(body.formStartedAt),
    });
    if (!spam.ok) {
      return NextResponse.json({ error: spam.message }, { status: spam.status });
    }

    const parsed = contactFormSchema.safeParse({
      name: body.name,
      company: body.company,
      phone: body.phone,
      email: body.email,
      message: body.message,
      formStartedAt: body.formStartedAt,
    });
    if (!parsed.success) {
      const first = parsed.error.issues[0];
      return NextResponse.json(
        { error: first?.message ?? "Invalid form data" },
        { status: 400 }
      );
    }

    const data = parsed.data;

    await sendEmail({
      to: getContactNotificationEmails(),
      subject: `[Contact] ${data.name}${data.company ? ` — ${data.company}` : ""}`,
      html: buildContactEmailHtml(data),
      replyTo: data.email,
    });

    return NextResponse.json({
      success: true,
      message: FORM_MESSAGES.contactSuccess,
    });
  } catch (error) {
    console.error("[api/contact]", error);
    return NextResponse.json(
      { error: FORM_MESSAGES.genericError },
      { status: 500 }
    );
  }
}
