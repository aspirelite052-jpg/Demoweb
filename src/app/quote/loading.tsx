import { Skeleton } from "@/components/ui/Skeleton";

export default function QuoteLoading() {
  return (
    <div className="container-industrial section-padding">
      <Skeleton className="h-4 w-40" />
      <Skeleton className="mt-6 h-10 w-2/3 max-w-xl" />
      <Skeleton className="mt-10 h-12 w-full max-w-md" />
      <Skeleton className="mt-8 h-64 w-full" />
    </div>
  );
}
