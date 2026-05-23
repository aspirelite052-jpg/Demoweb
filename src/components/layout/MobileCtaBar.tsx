import Link from "next/link";
import { FileText, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPhoneTel, siteConfig } from "@/lib/site";

/** Fixed quote + call bar for mobile worksite use */
export function MobileCtaBar() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-steel-700 bg-primary p-3 shadow-industrial-lg lg:hidden"
      role="complementary"
      aria-label="Quick contact"
    >
      <div className="container-industrial flex gap-3">
        <Button
          asChild
          variant="hero-outline"
          size="default"
          className="min-h-[48px] flex-1 border-steel-500 text-sm"
        >
          <a href={`tel:${formatPhoneTel(siteConfig.phones[0])}`}>
            <Phone className="h-4 w-4 shrink-0" aria-hidden />
            Call
          </a>
        </Button>
        <Button asChild variant="cta" size="default" className="min-h-[48px] flex-[1.4] text-sm">
          <Link href="/quote">
            <FileText className="h-4 w-4 shrink-0" aria-hidden />
            Get Quote
          </Link>
        </Button>
      </div>
    </div>
  );
}
