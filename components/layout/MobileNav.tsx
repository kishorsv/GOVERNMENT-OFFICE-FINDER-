"use client";

import { Compass, Home, LayoutDashboard, Map as MapIcon, Server } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n";

const ITEMS = [
  { href: "/", key: "nav.home", Icon: Home },
  { href: "/map", key: "nav.map", Icon: MapIcon },
  { href: "/services", key: "nav.services", Icon: Server },
  { href: "/dashboard", key: "nav.dashboard", Icon: LayoutDashboard },
  { href: "/ai", key: "nav.assistant", Icon: Compass }
];

export function MobileNav() {
  const pathname = usePathname();
  const { t } = useI18n();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-[450] border-t border-navy-900/10 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden" aria-label="Mobile navigation">
      <div className="grid grid-cols-5">
        {ITEMS.map(({ href, key, Icon }) => {
          const active = pathname === href || (href !== "/" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-1 py-2.5 text-[10px] font-semibold transition-colors ${
                active ? "text-primary-600" : "text-navy-500 hover:text-navy-800"
              }`}
              aria-current={active ? "page" : undefined}
            >
              <Icon className="h-5 w-5" aria-hidden />
              {t(key)}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
