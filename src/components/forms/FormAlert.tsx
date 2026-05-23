import { AlertCircle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface FormAlertProps {
  variant: "success" | "error";
  title: string;
  message?: string;
  className?: string;
}

export function FormAlert({ variant, title, message, className }: FormAlertProps) {
  const isSuccess = variant === "success";

  return (
    <div
      className={cn(
        "rounded-industrial-lg border p-6 sm:p-8",
        isSuccess
          ? "border-green-200 bg-green-50 text-green-950"
          : "border-red-200 bg-red-50 text-red-950",
        className
      )}
      role={isSuccess ? "status" : "alert"}
      aria-live="polite"
    >
      <div className="flex gap-4">
        {isSuccess ? (
          <CheckCircle2 className="h-6 w-6 shrink-0 text-green-600" aria-hidden />
        ) : (
          <AlertCircle className="h-6 w-6 shrink-0 text-red-600" aria-hidden />
        )}
        <div>
          <h3 className="font-heading text-lg font-bold">{title}</h3>
          {message && (
            <p className="mt-2 text-sm leading-relaxed opacity-90">{message}</p>
          )}
        </div>
      </div>
    </div>
  );
}
