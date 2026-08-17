import { DEPARTMENTS } from "@/data/departments";
import { SERVICES } from "@/data/services";
import { OFFICES } from "@/data/offices";

export const dynamic = "force-dynamic";

export default function AdminDepartmentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-navy-900">Department Management</h1>
        <p className="mt-1 text-sm text-navy-500">{DEPARTMENTS.length} departments with service and office coverage.</p>
      </div>
      <div className="card-civic overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-navy-900/8 text-[11px] uppercase tracking-wider text-navy-400">
                <th className="px-4 py-3 font-bold">Department</th>
                <th className="px-4 py-3 font-bold">Level</th>
                <th className="px-4 py-3 font-bold">Services</th>
                <th className="px-4 py-3 font-bold">Offices</th>
                <th className="px-4 py-3 font-bold">Official website</th>
              </tr>
            </thead>
            <tbody>
              {DEPARTMENTS.map((d) => (
                <tr key={d.id} className="border-b border-navy-900/5 transition-colors hover:bg-surface">
                  <td className="px-4 py-3">
                    <p className="font-bold text-navy-900">{d.name}</p>
                    <p className="max-w-[320px] truncate text-xs text-navy-500">{d.description}</p>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    <span className="rounded-full bg-navy-50 px-2 py-0.5 font-bold text-navy-600">{d.level}{d.state ? ` · ${d.state}` : ""}</span>
                  </td>
                  <td className="px-4 py-3 text-xs font-bold text-navy-800">{SERVICES.filter((s) => s.departmentId === d.id).length}</td>
                  <td className="px-4 py-3 text-xs font-bold text-navy-800">{OFFICES.filter((o) => o.departmentId === d.id).length}</td>
                  <td className="px-4 py-3 text-xs">
                    {d.website ? (
                      <a href={d.website} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary-700 hover:underline">
                        {d.website.replace(/^https?:\/\//, "")}
                      </a>
                    ) : (
                      "—"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
