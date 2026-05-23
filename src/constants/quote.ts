import { productCategories } from "@/lib/products";

export const QUOTE_STEPS = [
  { id: 1, label: "Products", shortLabel: "Products" },
  { id: 2, label: "Details", shortLabel: "Details" },
  { id: 3, label: "Review", shortLabel: "Review" },
] as const;

export type QuoteStepId = (typeof QUOTE_STEPS)[number]["id"];

export const QUOTE_CATEGORY_OPTIONS = productCategories.map((c) => ({
  value: c.slug,
  label: c.title,
}));

export const QUOTE_URGENCY_OPTIONS = [
  { value: "standard", label: "Standard — within business hours" },
  { value: "urgent", label: "Urgent — same day if possible" },
  { value: "planned", label: "Planned — future project / tender" },
] as const;
