"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { DASHBOARD_NAV_ITEMS } from "@/constants/routes";
import { cn } from "@/lib/utils";

export function DashboardNav() {
  const pathname = usePathname();

  return (
    // Mobile: baris horizontal yang bisa di-scroll. Desktop: sidebar vertikal.
    <nav className="border-foreground/10 -mx-4 flex gap-1 overflow-x-auto border-b px-4 pb-2 text-sm sm:mx-0 sm:w-48 sm:shrink-0 sm:flex-col sm:border-b-0 sm:px-0 sm:pb-0">
      {DASHBOARD_NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "text-foreground/70 hover:bg-foreground/5 hover:text-foreground rounded-md px-3 py-2 whitespace-nowrap",
              isActive && "bg-foreground/5 text-foreground font-medium",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
