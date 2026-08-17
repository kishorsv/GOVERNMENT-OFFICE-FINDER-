"use client";

import { Archive, ArchiveRestore, CheckCircle2, ExternalLink } from "lucide-react";
import { useMemo, useState } from "react";
import type { Office } from "@/data/types";
import { VerificationBadge } from "@/components/ui/VerificationBadge";
import { useToast } from "@/components/ui/Toast";

export function OfficeAdminTable({ offices }: { offices: Office[] }) {
  const [q, setQ] = useState("");
  const [list, setList] = useState(offices);
  const { toast } = useToast();

  const filtered = useMemo(
    () => list.filter((o) => o.name.toLowerCase().includes(q.toLowerCase()) || o.city.toLowerCase().includes(q.toLowerCase()) || o.officeType.toLowerCase().includes(q.toLowerCase())),
    [list, q]
  );

  const act = async (id: string, body: Record<string, unknown>, success: string) => {
    try {
      const res = await fetch(`/api/admin/office/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      if (!res.ok) throw new Error();
      toast("success", success);
    } catch {
      toast("error", "Action failed.");
    }
  };

  const setStatus = async (office: Office, status: Office["verification"]["status"]) => {
    await act(office.id, { action: "verify", status }, `Verification set to ${status}.`);
    // optimistic update
    setList((l) => l.map((o) => (o.id === office.id ? { ...o, verification: { ...o.verification, status, lastVerified: new Date().toISOString().slice(0, 10) } } : o)));
  };

  const toggleArchive = async (office: Office) => {
    const archived = office.archivedFlag;
    await act(office.id, { action: "archive", archived: !archived }, archived ? "Office restored." : "Office archived.");
  };

  return (
    <div className="card-civic overflow-hidden">
      <div className="border-b border-navy-900/8 p-4">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by name, city or office type…"
          className="input-civic max-w-md"
          aria-label="Search offices"
        />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead>
            <tr className="border-b border-navy-900/8 text-[11px] uppercase tracking-wider text-navy-400">
              <th className="px-4 py-3 font-bold">Office</th>
              <th className="px-4 py-3 font-bold">Location</th>
              <th className="px-4 py-3 font-bold">Verification</th>
              <th className="px-4 py-3 font-bold">Last verified</th>
              <th className="px-4 py-3 text-right font-bold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((o) => (
              <tr key={o.id} className="border-b border-navy-900/5 transition-colors hover:bg-surface">
                <td className="px-4 py-3">
                  <p className="font-bold text-navy-900">{o.name}</p>
                  <p className="text-xs text-navy-500">{o.officeType}</p>
                </td>
                <td className="px-4 py-3 text-xs text-navy-600">
                  {o.city}, {o.district}
                  <span className="block text-[10px] text-navy-400">{o.state}</span>
                </td>
                <td className="px-4 py-3">
                  <select
                    value={o.verification.status}
                    onChange={(e) => setStatus(o, e.target.value as Office["verification"]["status"])}
                    className="rounded-lg border border-navy-900/12 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-800 focus:border-primary-500 focus:outline-none"
                    aria-label={`Verification status for ${o.name}`}
                  >
                    <option value="verified">Verified</option>
                    <option value="needs_review">Needs review</option>
                    <option value="unverified">Unverified</option>
                  </select>
                </td>
                <td className="px-4 py-3 text-xs text-navy-600">
                  {o.verification.lastVerified ? new Date(o.verification.lastVerified).toLocaleDateString("en-IN") : "—"}
                  <span className="block text-[10px] text-navy-400">Updated {new Date(o.verification.lastUpdated).toLocaleDateString("en-IN")}</span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <a
                      href={`/offices/${o.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy-50 text-navy-600 transition-colors hover:bg-navy-100"
                      aria-label={`Open ${o.name}`}
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                    </a>
                    <button
                      onClick={() => toggleArchive(o)}
                      className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                        o.archivedFlag ? "bg-mint-50 text-mint-600 hover:bg-mint-100" : "bg-navy-50 text-navy-500 hover:bg-amber-50 hover:text-amber-600"
                      }`}
                      aria-label={o.archivedFlag ? `Restore ${o.name}` : `Archive ${o.name}`}
                      title={o.archivedFlag ? "Restore" : "Archive"}
                    >
                      {o.archivedFlag ? <ArchiveRestore className="h-3.5 w-3.5" aria-hidden /> : <Archive className="h-3.5 w-3.5" aria-hidden />}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="px-4 py-10 text-center text-sm text-navy-500">No offices match “{q}”.</p>}
      </div>
    </div>
  );
}
