import { z } from "zod";
import { FORM_LIMITS } from "@/constants/forms";
import { QUOTE_CATEGORY_OPTIONS, QUOTE_URGENCY_OPTIONS } from "@/constants/quote";

const categoryValues = QUOTE_CATEGORY_OPTIONS.map((c) => c.value) as [
  string,
  ...string[],
];

const urgencyValues = QUOTE_URGENCY_OPTIONS.map((u) => u.value) as [
  string,
  ...string[],
];

export const quoteFormSchema = z.object({
  categories: z
    .array(z.enum(categoryValues))
    .min(1, "Select at least one product category"),
  name: z
    .string()
    .trim()
    .min(FORM_LIMITS.nameMin, "Name is required")
    .max(FORM_LIMITS.nameMax),
  company: z
    .string()
    .trim()
    .min(1, "Company name is required")
    .max(FORM_LIMITS.companyMax),
  phone: z
    .string()
    .trim()
    .min(FORM_LIMITS.phoneMin, "Valid phone number required")
    .max(FORM_LIMITS.phoneMax)
    .regex(/^[\d\s+()-]+$/, "Invalid phone format"),
  email: z.string().trim().email("Valid email required").max(FORM_LIMITS.emailMax),
  urgency: z.enum(urgencyValues).default("standard"),
  requirements: z
    .string()
    .trim()
    .min(FORM_LIMITS.requirementsMin, "Please describe your requirements")
    .max(FORM_LIMITS.requirementsMax),
  formStartedAt: z.coerce.number().int().positive(),
});

export type QuoteFormData = z.infer<typeof quoteFormSchema>;

export const quoteClientSchema = quoteFormSchema;

export type QuoteClientData = z.infer<typeof quoteClientSchema>;
