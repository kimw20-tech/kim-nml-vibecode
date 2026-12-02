"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navigationItems = [
  { href: "/", label: "Home" },
  { href: "/components", label: "Components" },
];

export function MobileNavigation() {
  const pathname = usePathname();

  return (
    <div className="sm:hidden">
      <Sheet>
        <SheetTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open navigation menu"
            />
          }
        >
          <Menu aria-hidden="true" className="size-5" />
        </SheetTrigger>
        <SheetContent
          side="right"
          className="w-full max-w-none gap-6 border-l-0 p-6 sm:hidden"
        >
          <SheetHeader className="border-b px-0 pb-5">
            <SheetTitle className="text-left">Menu</SheetTitle>
          </SheetHeader>
          <nav aria-label="Mobile navigation">
            <ul className="flex flex-col gap-2">
              {navigationItems.map(({ href, label }) => {
                const isActive = pathname === href;

                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={isActive ? "page" : undefined}
                      className="flex min-h-12 items-center rounded-md px-4 text-base font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground active:bg-accent active:text-foreground visited:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground aria-[current=page]:hover:bg-primary aria-[current=page]:hover:text-primary-foreground aria-[current=page]:active:bg-primary aria-[current=page]:active:text-primary-foreground aria-[current=page]:visited:text-primary-foreground"
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}
