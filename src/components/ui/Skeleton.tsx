import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn("animate-pulse rounded-industrial bg-steel-200", className)}
      aria-hidden
    />
  );
}

export function PageSkeleton() {
  return (
    <div className="container-industrial py-14">
      <Skeleton className="h-4 w-48" />
      <Skeleton className="mt-6 h-10 w-2/3 max-w-lg" />
      <Skeleton className="mt-4 h-5 w-full max-w-2xl" />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-48" />
        ))}
      </div>
    </div>
  );
}
