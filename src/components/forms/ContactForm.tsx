"use client";

import { useId, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { FORM_MESSAGES } from "@/constants/forms";
import { FormAlert } from "@/components/forms/FormAlert";
import { FormField } from "@/components/forms/FormField";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactFormSchema } from "@/lib/validations/contact";
import { siteConfig, formatPhoneTel } from "@/lib/site";

type FieldErrors = Partial<
  Record<"name" | "company" | "phone" | "email" | "message" | "_form", string>
>;

export function ContactForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const formStartedAt = useRef(Date.now());
  const honeypotId = useId();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});
    setErrorMessage("");

    const honeypot = (
      document.getElementById(honeypotId) as HTMLInputElement | null
    )?.value;

    const payload = {
      name,
      company,
      phone,
      email,
      message,
      website: honeypot ?? "",
      formStartedAt: formStartedAt.current,
    };

    const parsed = contactFormSchema.safeParse(payload);
    if (!parsed.success) {
      const fieldErrors: FieldErrors = {};
      parsed.error.issues.forEach((issue) => {
        const key = issue.path[0] as keyof FieldErrors;
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await res.json()) as { error?: string };

      if (!res.ok) throw new Error(data.error ?? FORM_MESSAGES.genericError);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : FORM_MESSAGES.genericError
      );
    }
  }

  if (status === "success") {
    return (
      <FormAlert
        variant="success"
        title="Message received"
        message={FORM_MESSAGES.contactSuccess}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {status === "error" && (
        <FormAlert variant="error" title="Could not send message" message={errorMessage} />
      )}

      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label htmlFor={honeypotId}>Website</label>
        <input type="text" id={honeypotId} tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="contact-name" label="Name" required error={errors.name}>
          <Input
            id="contact-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
          />
        </FormField>
        <FormField id="contact-company" label="Company" error={errors.company}>
          <Input
            id="contact-company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            autoComplete="organization"
          />
        </FormField>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="contact-phone" label="Phone" required error={errors.phone}>
          <Input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            autoComplete="tel"
          />
        </FormField>
        <FormField id="contact-email" label="Email" required error={errors.email}>
          <Input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </FormField>
      </div>
      <FormField id="contact-message" label="Message" required error={errors.message}>
        <Textarea
          id="contact-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your enquiry, products required, or project details."
        />
      </FormField>
      <Button
        type="submit"
        variant="cta"
        size="lg"
        className="w-full sm:w-auto"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            Sending…
          </>
        ) : (
          "Send message"
        )}
      </Button>
      <p className="text-xs text-muted">
        Urgent enquiries:{" "}
        <a
          href={`tel:${formatPhoneTel(siteConfig.phones[0])}`}
          className="font-medium text-accent hover:underline"
        >
          {siteConfig.phones[0]}
        </a>
      </p>
    </form>
  );
}
