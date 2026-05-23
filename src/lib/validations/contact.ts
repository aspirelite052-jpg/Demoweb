import { z } from "zod";
import { FORM_LIMITS } from "@/constants/forms";

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(FORM_LIMITS.nameMin, "Name is required")
    .max(FORM_LIMITS.nameMax),
  company: z.string().trim().max(FORM_LIMITS.companyMax).optional().or(z.literal("")),
  phone: z
    .string()
    .trim()
    .min(FORM_LIMITS.phoneMin, "Valid phone number required")
    .max(FORM_LIMITS.phoneMax)
    .regex(/^[\d\s+()-]+$/, "Invalid phone format"),
  email: z.string().trim().email("Valid email required").max(FORM_LIMITS.emailMax),
  message: z
    .string()
    .trim()
    .min(FORM_LIMITS.messageMin, "Message is required")
    .max(FORM_LIMITS.messageMax),
  formStartedAt: z.coerce.number().int().positive(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
