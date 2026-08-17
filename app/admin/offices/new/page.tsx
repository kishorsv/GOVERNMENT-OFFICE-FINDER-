"use client";

import { ArrowLeft, Loader2, MapPin, PlusCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { OFFICE_CATEGORIES } from "@/data/types";
import { useToast } from "@/components/ui/Toast";

export default function NewOfficePage() {
  const [form, setForm] = useState({
    name: "",
    officeType: "Government Office",
    category: "administrative",
    address: "",
    city: "",
    district: "",
    state: "Karnataka",
    pinCode: "",
    lat: "",
    lng: "",
    description: ""
  });
  const [busy, setBusy] = useState(false);
  const [created, setCreated] = useState<string | null>(null);
  const { toast } = useToast();

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/admin/offices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, lat: Number(form.lat), lng: Number(form.lng) })
      });
      const data = await res.json();
      if (!res.ok) {
        toast("error", data.error ?? "Could not create office.");
      } else {
        toast("success", `Office "${data.office.name}" created — staged as unverified.`);
        setCreated(`/offices/${data.office.slug}`);
      }
    } catch {
      toast("error", "Network error.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link href="/admin/offices" className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-500 hover:text-navy-800">
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Back to Office Management
      </Link>
      <div>
        <h1 className="text-2xl font-extrabold text-navy-900">Add Office</h1>
        <p className="mt-1 text-sm text-navy-500">
          New records are staged as <strong className="font-semibold">unverified</strong> and appear in search
          immediately. Verify them from the office table after adding a source.
        </p>
      </div>

      {created && (
        <div className="rounded-2xl border border-mint-200 bg-mint-50 p-5">
          <p className="text-sm font-bold text-mint-800">Office created ✓</p>
          <Link href={created} className="mt-1 block text-xs font-semibold text-mint-700 underline">View the office page →</Link>
        </div>
      )}

      <form onSubmit={submit} className="card-civic space-y-4 p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="label-civic" htmlFor="o-name">Office name *</label>
            <input id="o-name" required value={form.name} onChange={set("name")} className="input-civic" placeholder="e.g. Belagavi District Office" />
          </div>
          <div>
            <label className="label-civic" htmlFor="o-type">Office type</label>
            <input id="o-type" value={form.officeType} onChange={set("officeType")} className="input-civic" placeholder="e.g. District Office" />
          </div>
          <div>
            <label className="label-civic" htmlFor="o-cat">Category</label>
            <select id="o-cat" value={form.category} onChange={set("category")} className="input-civic">
              {OFFICE_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>{c.emoji} {c.label}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="label-civic" htmlFor="o-address">Address</label>
            <input id="o-address" value={form.address} onChange={set("address")} className="input-civic" placeholder="Street / locality (public info only)" />
          </div>
          <div>
            <label className="label-civic" htmlFor="o-city">City *</label>
            <input id="o-city" required value={form.city} onChange={set("city")} className="input-civic" placeholder="e.g. Belagavi" />
          </div>
          <div>
            <label className="label-civic" htmlFor="o-district">District *</label>
            <input id="o-district" required value={form.district} onChange={set("district")} className="input-civic" placeholder="e.g. Belagavi" />
          </div>
          <div>
            <label className="label-civic" htmlFor="o-state">State *</label>
            <input id="o-state" required value={form.state} onChange={set("state")} className="input-civic" />
          </div>
          <div>
            <label className="label-civic" htmlFor="o-pin">PIN code</label>
            <input id="o-pin" value={form.pinCode} onChange={set("pinCode")} className="input-civic" placeholder="590001" maxLength={6} inputMode="numeric" />
          </div>
          <div>
            <label className="label-civic" htmlFor="o-lat">Latitude *</label>
            <input id="o-lat" required value={form.lat} onChange={set("lat")} className="input-civic" placeholder="15.8497" inputMode="decimal" />
          </div>
          <div>
            <label className="label-civic" htmlFor="o-lng">Longitude *</label>
            <input id="o-lng" required value={form.lng} onChange={set("lng")} className="input-civic" placeholder="74.4977" inputMode="decimal" />
          </div>
          <div className="sm:col-span-2">
            <label className="label-civic" htmlFor="o-desc">Description</label>
            <textarea id="o-desc" value={form.description} onChange={set("description")} rows={3} className="input-civic resize-none" placeholder="Short factual description — no invented contact details." />
          </div>
        </div>
        <div className="flex items-center justify-between rounded-xl bg-surface px-4 py-3 text-[11px] leading-relaxed text-navy-500">
          <span className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-navy-400" aria-hidden /> Coordinates required for the map. Never enter unpublished phone numbers or emails.</span>
        </div>
        <button type="submit" disabled={busy} className="btn-primary w-full">
          {busy ? (<><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Creating…</>) : (<><PlusCircle className="h-4 w-4" aria-hidden /> Create office (unverified)</>)}
        </button>
      </form>
    </div>
  );
}
