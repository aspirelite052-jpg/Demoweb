"use client";

import { useCallback, useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Loader2, Upload } from "lucide-react";
import {
  ALLOWED_FILE_EXTENSIONS,
  FORM_LIMITS,
  FORM_MESSAGES,
} from "@/constants/forms";
import {
  QUOTE_CATEGORY_OPTIONS,
  QUOTE_URGENCY_OPTIONS,
  type QuoteStepId,
} from "@/constants/quote";
import { FormAlert } from "@/components/forms/FormAlert";
import { FormField } from "@/components/forms/FormField";
import { QuoteProgress } from "@/components/forms/quote/QuoteProgress";
import {
  type FieldErrors,
  type QuoteFormState,
  initialQuoteState,
} from "@/components/forms/quote/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { quoteClientSchema } from "@/lib/validations/quote";
import { cn } from "@/lib/utils";
import { siteConfig, formatPhoneTel } from "@/lib/site";

interface QuoteWizardProps {
  defaultCategory?: string;
}

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export function QuoteWizard({ defaultCategory }: QuoteWizardProps) {
  const [step, setStep] = useState<QuoteStepId>(1);
  const [form, setForm] = useState<QuoteFormState>(() =>
    initialQuoteState(defaultCategory)
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const honeypotId = useId();
  const formStartedAt = useRef(form.formStartedAt);

  const update = useCallback(
    <K extends keyof QuoteFormState>(key: K, value: QuoteFormState[K]) => {
      setForm((prev) => ({ ...prev, [key]: value }));
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as keyof FieldErrors];
        return next;
      });
    },
    []
  );

  const toggleCategory = (slug: string) => {
    setForm((prev) => {
      const exists = prev.categories.includes(slug);
      const categories = exists
        ? prev.categories.filter((c) => c !== slug)
        : [...prev.categories, slug];
      return { ...prev, categories };
    });
    setErrors((prev) => {
      const next = { ...prev };
      delete next.categories;
      return next;
    });
  };

  const validateStep = (current: QuoteStepId): boolean => {
    if (current === 1) {
      const r = quoteClientSchema.pick({ categories: true }).safeParse(form);
      if (!r.success) {
        setErrors({ categories: r.error.issues[0]?.message });
        return false;
      }
    }

    if (current === 2) {
      const r = quoteClientSchema
        .pick({
          name: true,
          company: true,
          phone: true,
          email: true,
          urgency: true,
          requirements: true,
        })
        .safeParse(form);
      if (!r.success) {
        const fieldErrors: FieldErrors = {};
        r.error.issues.forEach((issue) => {
          const key = issue.path[0] as keyof FieldErrors;
          if (!fieldErrors[key]) fieldErrors[key] = issue.message;
        });
        setErrors(fieldErrors);
        return false;
      }
    }

    setErrors({});
    return true;
  };

  const goNext = () => {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(s + 1, 3) as QuoteStepId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goBack = () => {
    setStep((s) => Math.max(s - 1, 1) as QuoteStepId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFiles = (list: FileList | null) => {
    if (!list) return;
    const incoming = Array.from(list);
    const combined = [...form.files, ...incoming].slice(0, FORM_LIMITS.maxFiles);
    update("files", combined);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removeFile = (index: number) => {
    update(
      "files",
      form.files.filter((_, i) => i !== index)
    );
  };

  const submit = async () => {
    if (!validateStep(2)) {
      setStep(2);
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    const body = new FormData();
    form.categories.forEach((c) => body.append("categories", c));
    body.append("name", form.name);
    body.append("company", form.company);
    body.append("phone", form.phone);
    body.append("email", form.email);
    body.append("urgency", form.urgency);
    body.append("requirements", form.requirements);
    body.append("formStartedAt", String(formStartedAt.current));
    body.append("website", "");
    form.files.forEach((f) => body.append("files", f));

    const honeypot = (
      document.getElementById(honeypotId) as HTMLInputElement | null
    )?.value;
    if (honeypot) {
      body.set("website", honeypot);
    }

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        body,
      });
      const data = (await res.json()) as { success?: boolean; message?: string; error?: string };

      if (!res.ok) {
        throw new Error(data.error ?? FORM_MESSAGES.genericError);
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : FORM_MESSAGES.genericError
      );
    }
  };

  if (status === "success") {
    return (
      <FormAlert
        variant="success"
        title="Quote request submitted"
        message={FORM_MESSAGES.quoteSuccess}
      />
    );
  }

  const categoryLabels = form.categories
    .map((s) => QUOTE_CATEGORY_OPTIONS.find((c) => c.value === s)?.label ?? s)
    .join(", ");

  return (
    <div className="relative">
      <QuoteProgress currentStep={step} />

      {status === "error" && (
        <FormAlert
          variant="error"
          title="Submission failed"
          message={errorMessage}
          className="mb-6"
        />
      )}

      {/* Honeypot — hidden from users */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label htmlFor={honeypotId}>Website</label>
        <input type="text" id={honeypotId} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {step === 1 && (
        <fieldset>
          <legend className="sr-only">Select product categories</legend>
          <p className="mb-6 text-sm text-muted">
            Select all product lines relevant to your enquiry. You can choose multiple
            categories.
          </p>
          <div
            className="grid gap-3 sm:grid-cols-2"
            aria-describedby={errors.categories ? "categories-error" : undefined}
          >
            {QUOTE_CATEGORY_OPTIONS.map((cat) => {
              const selected = form.categories.includes(cat.value);
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => toggleCategory(cat.value)}
                  className={cn(
                    "flex min-h-[52px] items-center rounded-industrial border px-4 py-3 text-left text-sm font-medium transition-colors",
                    selected
                      ? "border-accent bg-accent-muted text-primary"
                      : "border-steel-200 bg-surface text-primary hover:border-steel-300"
                  )}
                  aria-pressed={selected}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
          {errors.categories && (
            <p id="categories-error" className="mt-3 text-sm font-medium text-red-600" role="alert">
              {errors.categories}
            </p>
          )}
        </fieldset>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField id="quote-name" label="Contact name" required error={errors.name}>
              <Input
                id="quote-name"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                autoComplete="name"
              />
            </FormField>
            <FormField id="quote-company" label="Company" required error={errors.company}>
              <Input
                id="quote-company"
                value={form.company}
                onChange={(e) => update("company", e.target.value)}
                autoComplete="organization"
              />
            </FormField>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField id="quote-phone" label="Phone" required error={errors.phone}>
              <Input
                id="quote-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                autoComplete="tel"
              />
            </FormField>
            <FormField id="quote-email" label="Email" required error={errors.email}>
              <Input
                id="quote-email"
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                autoComplete="email"
              />
            </FormField>
          </div>
          <FormField id="quote-urgency" label="Urgency">
            <select
              id="quote-urgency"
              value={form.urgency}
              onChange={(e) => update("urgency", e.target.value as QuoteFormState["urgency"])}
              className="flex h-12 min-h-[44px] w-full rounded-industrial border border-steel-300 bg-surface px-4 text-sm text-primary focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/20"
            >
              {QUOTE_URGENCY_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </FormField>
          <FormField
            id="quote-requirements"
            label="Requirements"
            required
            error={errors.requirements}
            hint="Part numbers, quantities, specifications, or project details."
          >
            <Textarea
              id="quote-requirements"
              value={form.requirements}
              onChange={(e) => update("requirements", e.target.value)}
              className="min-h-[160px]"
            />
          </FormField>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-8">
          <div className="industrial-panel-accent p-6 text-sm">
            <h3 className="font-heading font-bold text-primary">Review your request</h3>
            <dl className="mt-4 space-y-3">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Categories</dt>
                <dd className="mt-1 text-primary">{categoryLabels || "—"}</dd>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Contact</dt>
                  <dd className="mt-1">{form.name}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Company</dt>
                  <dd className="mt-1">{form.company}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Phone</dt>
                  <dd className="mt-1">{form.phone}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Email</dt>
                  <dd className="mt-1">{form.email}</dd>
                </div>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Requirements</dt>
                <dd className="mt-1 whitespace-pre-wrap text-muted">{form.requirements}</dd>
              </div>
            </dl>
          </div>

          <FormField
            id="quote-files"
            label="Attachments (optional)"
            hint={`Up to ${FORM_LIMITS.maxFiles} files, 4 MB each. ${ALLOWED_FILE_EXTENSIONS.join(", ")}`}
          >
            <input
              ref={fileInputRef}
              id="quote-files"
              type="file"
              multiple
              accept={ALLOWED_FILE_EXTENSIONS.join(",")}
              className="sr-only"
              onChange={(e) => handleFiles(e.target.files)}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-industrial border-2 border-dashed border-steel-300 bg-steel-50 px-4 text-sm font-medium text-primary transition-colors hover:border-accent hover:bg-accent-muted"
            >
              <Upload className="h-5 w-5 text-accent" aria-hidden />
              Upload specifications or drawings
            </button>
            {form.files.length > 0 && (
              <ul className="mt-3 space-y-2">
                {form.files.map((file, i) => (
                  <li
                    key={`${file.name}-${i}`}
                    className="flex items-center justify-between gap-2 rounded-industrial border border-steel-200 bg-surface px-3 py-2 text-sm"
                  >
                    <span className="truncate">{file.name}</span>
                    <button
                      type="button"
                      onClick={() => removeFile(i)}
                      className="shrink-0 text-xs font-semibold text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </FormField>

          <p className="text-xs leading-relaxed text-muted">
            By submitting, you agree to be contacted regarding this quotation. For
            urgent supply, call{" "}
            <a
              href={`tel:${formatPhoneTel(siteConfig.phones[0])}`}
              className="font-medium text-accent hover:underline"
            >
              {siteConfig.phones[0]}
            </a>
            .
          </p>
        </div>
      )}

      {/* Sticky actions — mobile-friendly */}
      <div className="sticky bottom-0 -mx-6 mt-10 border-t border-steel-200 bg-surface/95 px-6 py-4 backdrop-blur sm:-mx-8 sm:px-8 lg:static lg:mx-0 lg:mt-10 lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          {step > 1 ? (
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={goBack}
              disabled={status === "submitting"}
              className="w-full sm:w-auto"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Back
            </Button>
          ) : (
            <div className="hidden sm:block" />
          )}

          {step < 3 ? (
            <Button
              type="button"
              variant="cta"
              size="lg"
              onClick={goNext}
              className="w-full sm:ml-auto sm:w-auto"
            >
              Continue
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          ) : (
            <Button
              type="button"
              variant="cta"
              size="lg"
              onClick={submit}
              disabled={status === "submitting"}
              className="w-full sm:ml-auto sm:w-auto"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                  Submitting…
                </>
              ) : (
                "Submit quote request"
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
