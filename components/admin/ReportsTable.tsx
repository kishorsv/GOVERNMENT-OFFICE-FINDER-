"use client";

import { useState } from "react";
import type { Report } from "@/data/types";
import { useToast } from "@/components/ui/Toast";

const STATUS_STYLE: Record<Report["status"], string> = {
  open: "bg-amber-50 text-amber-700 border-amber-200",
  reviewing: "bg-primary-50 text-primary-700 border-primary-200",
  resolved: "bg-mint-50 text-mint-700 border-mint-200",
  dismissed: "bg-navy-50 text-navy-500 border-navy-200"
};

export function ReportsTable({ reports }: { reports: Report[] }) {
  const [list, setList] = useState(reports);
  const { toast } = useToast();

  const update = async (id: string, status: Report["status"]) => {
    try {
      const res = await fetch(`/api/admin/reports/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      if (!res.ok) throw new Error();
      setList((l) => l.map((r) => (r.id === id ? { ...r, status } : r)));
      toast("success", `Report marked as ${status}.`);
    } catch {
      toast("error", "Update failed.");
    }
  };

  if (list.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-navy-900/15 bg-white/60 px-6 py-14 text-center text-sm text-navy-500">
        No reports yet. Reports submitted through the “Report Incorrect Information” buttons appear here.
      </div>
    );
  }

  return (
    <div className="card-civic overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead>
            <tr className="border-b border-navy-900/8 text-[11px] uppercase tracking-wider text-navy-400">
              <th className="px-4 py-3 font-bold">Target</th>
              <th className="px-4 py-3 font-bold">Issue</th>
              <th className="px-4 py-3 font-bold">Details</th>
              <th className="px-4 py-3 font-bold">Date</th>
              <th className="px-4 py-3 font-bold">Status</th>
              <th className="px-4 py-3 text-right font-bold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map((r) => (
              <tr key={r.id} className="border-b border-navy-900/5 align-top transition-colors hover:bg-surface">
                <td className="px-4 py-3">
                  <p className="text-xs font-bold text-navy-900">{r.targetName || "—"}</p>
                  <span className="mt-1 inline-block rounded-full bg-navy-50 px-2 py-0.5 text-[10px] font-bold uppercase text-navy-500">{r.type}</span>
                </td>
                <td className="px-4 py-3 text-xs font-semibold text-navy-800">{r.issue}</td>
                <td className="max-w-[240px] px-4 py-3 text-xs text-navy-500">
                  {r.details || "—"}
                  {r.contact && <p className="mt-1 text-[10px] text-navy-400">Contact: {r.contact}</p>}
                </td>
                <td className="px-4 py-3 text-xs text-navy-600">{new Date(r.createdAt).toLocaleDateString("en-IN")}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${STATUS_STYLE[r.status]}`}>{r.status}</span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1.5">
                    <button onClick={() => update(r.id, "reviewing")} className="btn-secondary !px-2.5 !py-1.5 text-[11px]">Review</button>
                    <button onClick={() => update(r.id, "resolved")} className="btn-mint !px-2.5 !py-1.5 text-[11px]">Resolve</button>
                    <button onClick={() => update(r.id, "dismissed")} className="btn-danger !px-2.5 !py-1.5 text-[11px]">Dismiss</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
