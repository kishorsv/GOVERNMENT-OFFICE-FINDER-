"use client";

import { Bookmark, Clock3, Heart, History, Loader2, LogOut, Search, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { getOffice } from "@/data/offices";
import { getService } from "@/data/services";
import { POPULAR_SERVICE_IDS } from "@/data/services";
import { UPDATES } from "@/data/updates";
import { OfficeCard } from "@/components/cards/OfficeCard";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { UpdateCard } from "@/components/cards/UpdateCard";
import { useToast } from "@/components/ui/Toast";
import { useSaved } from "@/lib/useSaved";
import { PageHero } from "@/components/layout/PageHero";

interface Me {
  id: string;
  name: string;
  email: string;
  role: string;
}

export function DashboardClient() {
  const [user, setUser] = useState<Me | null>(null);
  const [checked, setChecked] = useState(false);
  const { refresh, savedOffices, savedServices } = useSaved();

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        setUser(d.user);
        setChecked(true);
      })
      .catch(() => setChecked(true));
  }, []);

  if (!checked) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary-600" aria-hidden />
      </div>
    );
  }

  if (!user) return <SignInCard onSignedIn={(u) => { setUser(u); refresh(); }} />;

  const offices = [...savedOffices].map(getOffice).filter(Boolean);
  const services = [...savedServices].map(getService).filter(Boolean);
  const popular = POPULAR_SERVICE_IDS.map(getService).filter(Boolean).slice(0, 4);

  return (
    <>
      <PageHero
        eyebrow="My CivicFind"
        title={`Welcome, ${user.name.split(" ")[0]}`}
        description="Your saved offices, services and recent searches — all in one place. Nothing sensitive is stored beyond what you choose to save."
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={async () => {
              await fetch("/api/auth/logout", { method: "POST" });
              setUser(null);
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-bold text-white backdrop-blur transition-colors hover:bg-white/10"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden /> Sign out
          </button>
          {user.role === "admin" && (
            <Link href="/admin" className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-navy-900 transition-colors hover:bg-primary-50">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden /> Admin dashboard
            </Link>
          )}
        </div>
      </PageHero>

      <div className="section-pad pt-10">
        <div className="container-civic space-y-10">
          {/* stat cards */}
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { Icon: Bookmark, label: "Saved Offices", count: offices.length },
              { Icon: Heart, label: "Saved Services", count: services.length },
              { Icon: History, label: "Recent Searches", count: 0 }
            ].map(({ Icon, label, count }) => (
              <div key={label} className="card-civic flex items-center gap-4 p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="font-display text-2xl font-extrabold text-navy-900">{count}</p>
                  <p className="text-xs font-semibold text-navy-500">{label}</p>
                </div>
              </div>
            ))}
          </div>

          <RecentSearches />

          {/* saved offices */}
          <section aria-labelledby="saved-offices">
            <h2 id="saved-offices" className="flex items-center gap-2 text-xl font-bold text-navy-900">
              <Bookmark className="h-5 w-5 text-primary-600" aria-hidden /> Saved Offices
            </h2>
            {offices.length > 0 ? (
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {offices.map((o, i) => (
                  <OfficeCard key={o!.id} office={o!} index={i} />
                ))}
              </div>
            ) : (
              <EmptyHint
                title="No saved offices yet"
                body="Tap “Save” on any office to keep it here for quick access."
                cta={{ label: "Find offices", href: "/offices" }}
              />
            )}
          </section>

          {/* saved services */}
          <section aria-labelledby="saved-services">
            <h2 id="saved-services" className="flex items-center gap-2 text-xl font-bold text-navy-900">
              <Heart className="h-5 w-5 text-primary-600" aria-hidden /> Saved Services
            </h2>
            {services.length > 0 ? (
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {services.map((s) => (
                  <ServiceCard key={s!.id} service={s!} />
                ))}
              </div>
            ) : (
              <EmptyHint
                title="No saved services yet"
                body="Save services you use often to see documents and offices quickly."
                cta={{ label: "Explore services", href: "/services" }}
              />
            )}
          </section>

          {/* recommended + updates */}
          <div className="grid gap-8 lg:grid-cols-2">
            <section aria-labelledby="recommended">
              <h2 id="recommended" className="flex items-center gap-2 text-xl font-bold text-navy-900">
                <Sparkles className="h-5 w-5 text-primary-600" aria-hidden /> Recommended Services
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {popular.map((s) => (
                  <ServiceCard key={s!.id} service={s!} />
                ))}
              </div>
            </section>
            <section aria-labelledby="updates">
              <h2 id="updates" className="flex items-center gap-2 text-xl font-bold text-navy-900">
                <Clock3 className="h-5 w-5 text-primary-600" aria-hidden /> Important Updates
              </h2>
              <div className="mt-5 space-y-4">
                {UPDATES.filter((u) => u.important).slice(0, 3).map((u) => (
                  <UpdateCard key={u.id} update={u} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}

function RecentSearches() {
  const [history, setHistory] = useState<{ q: string; at: string }[]>([]);
  useEffect(() => {
    fetch("/api/me/saved")
      .then((r) => r.json())
      .then((d) => setHistory(d.user?.recentSearches ?? []))
      .catch(() => {});
  }, []);
  if (history.length === 0) return null;
  return (
    <section aria-labelledby="recent">
      <h2 id="recent" className="flex items-center gap-2 text-xl font-bold text-navy-900">
        <History className="h-5 w-5 text-primary-600" aria-hidden /> Recent Searches
      </h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {history.map((h) => (
          <Link key={h.at} href={`/offices?q=${encodeURIComponent(h.q)}`} className="chip">
            <Search className="h-3 w-3 text-navy-400" aria-hidden /> {h.q}
            <span className="ml-1 text-[10px] text-navy-400">{new Date(h.at).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function EmptyHint({ title, body, cta }: { title: string; body: string; cta: { label: string; href: string } }) {
  return (
    <div className="mt-5 flex flex-col items-center rounded-2xl border border-dashed border-navy-900/15 bg-white/60 px-6 py-10 text-center">
      <p className="font-semibold text-navy-800">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-navy-500">{body}</p>
      <Link href={cta.href} className="btn-primary mt-4 !py-2.5 text-xs">{cta.label}</Link>
    </div>
  );
}

function SignInCard({ onSignedIn }: { onSignedIn: (u: Me) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const { toast } = useToast();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok || !data.user) {
        setError(data.error ?? "Login failed.");
      } else {
        onSignedIn(data.user);
        toast("success", `Welcome back, ${data.user.name.split(" ")[0]}!`);
      }
    } catch {
      setError("Network error — please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="My CivicFind"
        title="Save what matters. Find it faster."
        description="Create a free account (or use the demo account) to save offices and services and keep a record of your recent searches. Searching and the map never require an account."
      />
      <div className="section-pad pt-10">
        <div className="container-civic mx-auto max-w-md">
          <form onSubmit={submit} className="card-civic space-y-4 p-7">
            <h2 className="text-lg font-bold text-navy-900">Sign in</h2>
            {error && <p className="rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">{error}</p>}
            <div>
              <label htmlFor="email" className="label-civic">Email</label>
              <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input-civic" placeholder="you@example.com" autoComplete="email" />
            </div>
            <div>
              <label htmlFor="password" className="label-civic">Password</label>
              <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="input-civic" placeholder="••••••••" autoComplete="current-password" />
            </div>
            <button type="submit" disabled={busy} className="btn-primary w-full">
              {busy ? "Signing in…" : "Sign in"}
            </button>
            <div className="rounded-xl border border-navy-900/8 bg-surface p-4 text-xs leading-relaxed text-navy-600">
              <p className="font-bold text-navy-800">Demo account (for preview)</p>
              <p className="mt-1">Email: <code className="font-mono text-primary-700">citizen@demo.civicfind.in</code></p>
              <p>Password: <code className="font-mono text-primary-700">civicfind123</code></p>
              <p className="mt-1 text-navy-500">Passwords are hashed with scrypt. No Aadhaar, bank or sensitive data is ever collected.</p>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
