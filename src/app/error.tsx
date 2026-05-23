"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-industrial flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
      <p className="section-eyebrow mx-auto">Error</p>
      <h1 className="font-heading text-2xl font-bold text-primary">
        Something went wrong
      </h1>
      <p className="mt-4 max-w-md text-muted">
        We apologise for the inconvenience. Please try again or contact our team
        directly.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button type="button" variant="cta" size="lg" onClick={reset}>
          Try again
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/">Return home</Link>
        </Button>
      </div>
    </div>
  );
}
