import Link from "next/link";
import { Sparkles } from "lucide-react";
import { SiteNavigation } from "@/components/site-navigation";
import { MobileNavigation } from "@/components/mobile-navigation";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="w-full border-b border-border bg-background px-6 py-4 sm:px-8">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-[1fr_auto_auto] items-center gap-3 sm:grid-cols-[1fr_auto_1fr] sm:gap-0">
        <Link
          href="/"
          aria-label="Vibe home"
          className="inline-flex items-center gap-2 rounded-sm font-semibold tracking-tight text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Sparkles aria-hidden="true" className="size-5 text-primary" />
          <span>Vibe</span>
        </Link>
        <div className="hidden sm:block sm:col-start-2">
          <SiteNavigation />
        </div>
        <div className="sm:hidden">
          <MobileNavigation />
        </div>
        <div className="flex justify-end sm:col-start-3">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
