import { listReports } from "@/lib/store";
import { ReportsTable } from "@/components/admin/ReportsTable";

export const dynamic = "force-dynamic";

export default async function AdminReportsPage() {
  const reports = await listReports();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-navy-900">Reports</h1>
        <p className="mt-1 text-sm text-navy-500">
          Community-submitted corrections ({reports.length}). Review, mark as reviewing, resolve or dismiss — every
          change is audited.
        </p>
      </div>
      <ReportsTable reports={reports} />
    </div>
  );
}
