import type { QuoteClientData } from "@/lib/validations/quote";

export type QuoteFormState = QuoteClientData & {
  files: File[];
};

export type FieldErrors = Partial<Record<keyof QuoteClientData | "files", string>>;

export const initialQuoteState = (
  defaultCategory?: string
): QuoteFormState => ({
  categories: defaultCategory ? [defaultCategory] : [],
  name: "",
  company: "",
  phone: "",
  email: "",
  urgency: "standard",
  requirements: "",
  formStartedAt: Date.now(),
  files: [],
});
