"use client";

import {
  Activity,
  Building2,
  FileText,
  FolderKanban,
  Globe,
  Landmark,
  LayoutDashboard,
  LogOut,
  ShieldCheck
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { Logo } from "@/components/brand/Logo";
import { useToast } from "@/components/ui/Toast";

const NAV = [
  { href: "/admin", label: "Dashboard", Icon: LayoutDashboard },
  { href: "/admin/offices", label: "Office Management", Icon: Building2 },
  { href: "/admin/services", label: "Service Management", Icon: FileText },
  { href: "/admin/departments", label: "Departments", Icon: Landmark },
  { href: "/admin/sources", label: "Sources", Icon: Globe },
  { href: "/admin/reports", label: "Reports", Icon: Activity },
  { href: "/admin/audit", label: "Audit Logs", Icon: FolderKanban }
];

export function AdminShell({ adminName, children }: { adminName: string; children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();

  const signOut = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    toast("info", "Signed out of the admin console.");
    router.replace("/");
  };

  return (
    <div className="flex min-h-screen bg-surface">
      {/* sidebar */}
      <aside className="fixed inset-y-0 left-0 z-[700] hidden w-60 flex-col border-r border-navy-900/10 bg-navy-950 text-white lg:flex">
        <div className="px-5 py-5">
          <Logo dark />
        </div>
        <p className="mx-5 mb-2 flex items-center gap-1.5 rounded-lg bg-mint-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-mint-300">
          <ShieldCheck className="h-3 w-3" aria-hidden /> Admin Console
        </p>
        <nav className="flex-1 space-y-1 px-3" aria-label="Admin navigation">
          {NAV.map(({ href, label, Icon }) => {
            const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13px] font-semibold transition-colors ${
                  active ? "bg-primary-600 text-white" : "text-white/65 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden /> {label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-white/10 p-4">
          <p className="truncate text-xs font-semibold text-white/80">{adminName}</p>
          <button onClick={signOut} className="mt-2 flex items-center gap-2 text-xs font-semibold text-white/55 transition-colors hover:text-white">
            <LogOut className="h-3.5 w-3.5" aria-hidden /> Sign out
          </button>
        </div>
      </aside>

      {/* mobile top bar */}
      <div className="fixed inset-x-0 top-0 z-[700] flex items-center justify-between border-b border-navy-900/10 bg-navy-950 px-4 py-3 lg:hidden">
        <Logo dark />
        <button onClick={signOut} className="text-xs font-bold text-white/70" aria-label="Sign out">
          <LogOut className="h-5 w-5" aria-hidden />
        </button>
      </div>

      {/* mobile nav */}
      <nav className="fixed inset-x-0 bottom-0 z-[700] flex justify-around border-t border-navy-900/10 bg-navy-950 px-1 py-2 lg:hidden" aria-label="Admin mobile navigation">
        {NAV.slice(0, 5).map(({ href, label, Icon }) => (
          <Link key={href} href={href} className="flex flex-col items-center gap-1 px-2 text-[9px] font-bold text-white/60">
            <Icon className="h-4 w-4" aria-hidden /> {label.split(" ")[0]}
          </Link>
        ))}
      </nav>

      <main className="min-w-0 flex-1 px-4 pb-24 pt-20 lg:ml-60 lg:px-8 lg:pb-10 lg:pt-8">
        {children}
      </main>
    </div>
  );
}
