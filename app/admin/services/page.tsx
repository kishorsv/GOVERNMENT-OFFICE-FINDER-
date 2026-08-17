import Link from "next/link";
import { SERVICES } from "@/data/services";
import { getDepartment } from "@/data/departments";

export const dynamic = "force-dynamic";

export default function AdminServicesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-navy-900">Service Management</h1>
        <p className="mt-1 text-sm text-navy-500">
          {SERVICES.length} services. Connect services to offices by browsing the office type each service needs.
        </p>
      </div>
      <div className="card-civic overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-navy-900/8 text-[11px] uppercase tracking-wider text-navy-400">
                <th className="px-4 py-3 font-bold">Service</th>
                <th className="px-4 py-3 font-bold">Category</th>
                <th className="px-4 py-3 font-bold">Department</th>
                <th className="px-4 py-3 font-bold">Office types</th>
                <th className="px-4 py-3 font-bold">Availability</th>
                <th className="px-4 py-3 font-bold">Last verified</th>
                <th className="px-4 py-3 text-right font-bold">Action</th>
              </tr>
            </thead>
            <tbody>
              {SERVICES.map((s) => {
                const dept = getDepartment(s.departmentId);
                return (
                  <tr key={s.id} className="border-b border-navy-900/5 transition-colors hover:bg-surface">
                    <td className="px-4 py-3">
                      <p className="font-bold text-navy-900">{s.name}</p>
                      <p className="max-w-[260px] truncate text-xs text-navy-500">{s.shortDescription}</p>
                    </td>
                    <td className="px-4 py-3 text-xs font-semibold text-navy-600">{s.category}</td>
                    <td className="px-4 py-3 text-xs text-navy-600">{dept?.name ?? "—"}</td>
                    <td className="px-4 py-3 text-xs text-navy-600">{s.officeTypes.slice(0, 2).join(", ") || "—"}</td>
                    <td className="px-4 py-3 text-xs">
                      {s.onlineAvailable && <span className="mr-1.5 rounded-full bg-mint-50 px-2 py-0.5 font-bold text-mint-700">Online</span>}
                      {s.offlineAvailable && <span className="rounded-full bg-navy-50 px-2 py-0.5 font-bold text-navy-600">Offline</span>}
                    </td>
                    <td className="px-4 py-3 text-xs text-navy-600">{new Date(s.lastVerified).toLocaleDateString("en-IN")}</td>
                    <td className="px-4 py-3 text-right">
                      <Link href={`/offices?q=${encodeURIComponent(s.officeTypes[0] ?? s.name)}`} className="btn-secondary !px-3 !py-1.5 text-[11px]">
                        Connect offices
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
