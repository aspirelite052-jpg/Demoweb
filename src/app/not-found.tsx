import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-industrial flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
      <h1 className="font-heading text-4xl font-bold text-primary">404</h1>
      <p className="mt-4 text-muted">The page you requested could not be found.</p>
      <Button asChild className="mt-8">
        <Link href="/">Return to Homepage</Link>
      </Button>
    </div>
  );
}
