import type { FaqItem } from "@/lib/schema";

interface FaqSectionProps {
  title: string;
  faqs: FaqItem[];
  id?: string;
}

export function FaqSection({
  title,
  faqs,
  id = "faq",
}: FaqSectionProps) {
  return (
    <section
      className="section-padding-sm border-t border-steel-200 bg-steel-50"
      aria-labelledby={`${id}-heading`}
    >
      <div className="container-industrial max-w-3xl">
        <p className="section-eyebrow">FAQ</p>
        <h2 id={`${id}-heading`} className="section-heading">
          {title}
        </h2>
        <dl className="mt-10 border border-steel-200 bg-surface">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className={`px-6 py-6 sm:px-8 ${
                index > 0 ? "border-t border-steel-200" : ""
              }`}
            >
              <dt className="font-heading text-base font-bold text-primary">
                {faq.question}
              </dt>
              <dd className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
