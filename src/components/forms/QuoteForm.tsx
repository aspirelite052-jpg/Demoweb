"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

const QuoteWizard = dynamic(
  () =>
    import("@/components/forms/quote/QuoteWizard").then((m) => m.QuoteWizard),
  {
    loading: () => (
      <div
        className="flex min-h-[320px] items-center justify-center text-muted"
        role="status"
        aria-label="Loading quote form"
      >
        <Loader2 className="h-8 w-8 animate-spin text-accent" />
      </div>
    ),
    ssr: false,
  }
);

interface QuoteFormProps {
  defaultCategory?: string;
}

export function QuoteForm({ defaultCategory }: QuoteFormProps) {
  return <QuoteWizard defaultCategory={defaultCategory} />;
}
