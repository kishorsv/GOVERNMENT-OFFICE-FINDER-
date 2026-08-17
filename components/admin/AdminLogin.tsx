"use client";

import { Loader2, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { useToast } from "@/components/ui/Toast";

export function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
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
      if (!res.ok || data.user?.role !== "admin") {
        setError(data.error ?? "Admin credentials required.");
      } else {
        toast("success", "Signed in as administrator.");
        router.replace("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error — please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-950 p-4">
      <div className="absolute inset-0 bg-grid opacity-10" aria-hidden />
      <div className="relative w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo dark size="lg" />
        </div>
        <form onSubmit={submit} className="card-civic space-y-4 p-8">
          <p className="flex items-center gap-2 text-sm font-bold text-navy-900">
            <ShieldCheck className="h-4 w-4 text-mint-600" aria-hidden /> Admin Console
          </p>
          {error && <p className="rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">{error}</p>}
          <div>
            <label htmlFor="admin-email" className="label-civic">Admin email</label>
            <input id="admin-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input-civic" placeholder="admin@…" autoComplete="email" />
          </div>
          <div>
            <label htmlFor="admin-password" className="label-civic">Password</label>
            <input id="admin-password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="input-civic" placeholder="••••••••" autoComplete="current-password" />
          </div>
          <button type="submit" disabled={busy} className="btn-primary w-full">
            {busy ? (<><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Signing in…</>) : "Sign in to Admin"}
          </button>
          <div className="rounded-xl border border-navy-900/8 bg-surface p-3.5 text-xs leading-relaxed text-navy-600">
            <p className="font-bold text-navy-800">Demo admin account</p>
            <p>Email: <code className="font-mono text-primary-700">admin@civicfind.in</code></p>
            <p>Password: <code className="font-mono text-primary-700">civicfind123</code></p>
          </div>
        </form>
      </div>
    </div>
  );
}
