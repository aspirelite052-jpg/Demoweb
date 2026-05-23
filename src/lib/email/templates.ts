import type { ContactFormData } from "@/lib/validations/contact";
import type { QuoteFormData } from "@/lib/validations/quote";
import { QUOTE_CATEGORY_OPTIONS, QUOTE_URGENCY_OPTIONS } from "@/constants/quote";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function layout(title: string, body: string): string {
  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>${escapeHtml(title)}</title></head>
<body style="font-family:Arial,sans-serif;line-height:1.5;color:#0f172a;max-width:640px;margin:0 auto;padding:24px;">
  <div style="border-bottom:3px solid #ea580c;padding-bottom:12px;margin-bottom:24px;">
    <strong style="font-size:18px;">Joseph Bezzina &amp; Co Ltd</strong><br>
    <span style="color:#64748b;font-size:13px;">Industrial &amp; Engineering Supply · Marsa, Malta</span>
  </div>
  ${body}
  <p style="margin-top:32px;font-size:12px;color:#94a3b8;">Automated notification from jbezzina.store</p>
</body>
</html>`;
}

export function buildQuoteEmailHtml(data: QuoteFormData, fileNames: string[]): string {
  const categoryLabels = data.categories
    .map(
      (slug) =>
        QUOTE_CATEGORY_OPTIONS.find((c) => c.value === slug)?.label ?? slug
    )
    .join(", ");

  const urgencyLabel =
    QUOTE_URGENCY_OPTIONS.find((u) => u.value === data.urgency)?.label ??
    data.urgency;

  const body = `
    <h2 style="margin:0 0 16px;font-size:20px;">New quote request</h2>
    <table style="width:100%;border-collapse:collapse;font-size:14px;">
      <tr><td style="padding:8px 0;color:#64748b;width:140px;">Contact</td><td style="padding:8px 0;"><strong>${escapeHtml(data.name)}</strong></td></tr>
      <tr><td style="padding:8px 0;color:#64748b;">Company</td><td style="padding:8px 0;">${escapeHtml(data.company)}</td></tr>
      <tr><td style="padding:8px 0;color:#64748b;">Phone</td><td style="padding:8px 0;"><a href="tel:${escapeHtml(data.phone)}">${escapeHtml(data.phone)}</a></td></tr>
      <tr><td style="padding:8px 0;color:#64748b;">Email</td><td style="padding:8px 0;"><a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a></td></tr>
      <tr><td style="padding:8px 0;color:#64748b;">Urgency</td><td style="padding:8px 0;">${escapeHtml(urgencyLabel)}</td></tr>
      <tr><td style="padding:8px 0;color:#64748b;vertical-align:top;">Categories</td><td style="padding:8px 0;">${escapeHtml(categoryLabels)}</td></tr>
    </table>
    <h3 style="margin:24px 0 8px;font-size:16px;">Requirements</h3>
    <pre style="white-space:pre-wrap;background:#f1f5f9;padding:16px;border-radius:4px;font-size:13px;margin:0;">${escapeHtml(data.requirements)}</pre>
    ${
      fileNames.length > 0
        ? `<p style="margin-top:16px;font-size:14px;"><strong>Attachments:</strong> ${escapeHtml(fileNames.join(", "))}</p>`
        : ""
    }
  `;

  return layout("New Quote Request", body);
}

export function buildContactEmailHtml(data: ContactFormData): string {
  const body = `
    <h2 style="margin:0 0 16px;font-size:20px;">New contact enquiry</h2>
    <table style="width:100%;border-collapse:collapse;font-size:14px;">
      <tr><td style="padding:8px 0;color:#64748b;width:140px;">Name</td><td style="padding:8px 0;"><strong>${escapeHtml(data.name)}</strong></td></tr>
      ${data.company ? `<tr><td style="padding:8px 0;color:#64748b;">Company</td><td style="padding:8px 0;">${escapeHtml(data.company)}</td></tr>` : ""}
      <tr><td style="padding:8px 0;color:#64748b;">Phone</td><td style="padding:8px 0;">${escapeHtml(data.phone)}</td></tr>
      <tr><td style="padding:8px 0;color:#64748b;">Email</td><td style="padding:8px 0;">${escapeHtml(data.email)}</td></tr>
    </table>
    <h3 style="margin:24px 0 8px;font-size:16px;">Message</h3>
    <pre style="white-space:pre-wrap;background:#f1f5f9;padding:16px;border-radius:4px;font-size:13px;margin:0;">${escapeHtml(data.message)}</pre>
  `;
  return layout("New Contact Enquiry", body);
}

export function buildQuoteConfirmationHtml(name: string): string {
  const body = `
    <h2 style="margin:0 0 16px;font-size:20px;">Quote request received</h2>
    <p>Dear ${escapeHtml(name)},</p>
    <p>Thank you for contacting Joseph Bezzina &amp; Co Ltd. We have received your quotation request and our team will review it during business hours.</p>
    <p>For urgent enquiries, please call us on <strong>+356 2122 6647</strong>.</p>
    <p style="margin-top:24px;">Regards,<br><strong>Joseph Bezzina &amp; Co Ltd</strong><br>Marsa Industrial Area, Malta</p>
  `;
  return layout("Quote Request Received", body);
}
