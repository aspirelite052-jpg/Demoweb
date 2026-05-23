import { QUOTE_STEPS, type QuoteStepId } from "@/constants/quote";
import { cn } from "@/lib/utils";

interface QuoteProgressProps {
  currentStep: QuoteStepId;
}

export function QuoteProgress({ currentStep }: QuoteProgressProps) {
  return (
    <nav aria-label="Quote form progress" className="mb-8">
      <ol className="flex items-center">
        {QUOTE_STEPS.map((step, index) => {
          const isComplete = step.id < currentStep;
          const isCurrent = step.id === currentStep;

          return (
            <li
              key={step.id}
              className={cn(
                "flex flex-1 items-center",
                index < QUOTE_STEPS.length - 1 && "after:content-['']"
              )}
            >
              <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-3">
                <span
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-industrial font-heading text-sm font-bold",
                    isComplete && "bg-accent text-accent-foreground",
                    isCurrent && "border-2 border-accent bg-surface text-accent",
                    !isComplete && !isCurrent && "border border-steel-300 bg-steel-50 text-steel-400"
                  )}
                  aria-current={isCurrent ? "step" : undefined}
                >
                  {isComplete ? "✓" : step.id}
                </span>
                <span
                  className={cn(
                    "hidden text-center text-xs font-semibold uppercase tracking-wider sm:block sm:text-left",
                    isCurrent ? "text-primary" : "text-muted"
                  )}
                >
                  {step.shortLabel}
                </span>
              </div>
              {index < QUOTE_STEPS.length - 1 && (
                <div
                  className={cn(
                    "mx-2 hidden h-px flex-1 sm:block",
                    isComplete ? "bg-accent" : "bg-steel-200"
                  )}
                  aria-hidden
                />
              )}
            </li>
          );
        })}
      </ol>
      <p className="mt-3 text-center text-sm text-muted sm:hidden">
        Step {currentStep} of {QUOTE_STEPS.length}:{" "}
        {QUOTE_STEPS.find((s) => s.id === currentStep)?.label}
      </p>
    </nav>
  );
}
