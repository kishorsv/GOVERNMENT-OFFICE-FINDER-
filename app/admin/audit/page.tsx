import { listAuditLogs } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function AdminAuditPage() {
  const logs = await listAuditLogs();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-navy-900">Audit Logs</h1>
        <p className="mt-1 text-sm text-navy-500">
          Every administrator change — verification updates, archives and report reviews — is recorded with the acting
          admin and timestamp.
        </p>
      </div>
      {logs.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-navy-900/15 bg-white/60 px-6 py-14 text-center text-sm text-navy-500">
          No audit entries yet. Admin actions will appear here.
        </div>
      ) : (
        <div className="card-civic overflow-hidden">
          <ul className="divide-y divide-navy-900/5">
            {logs.map((log) => (
              <li key={log.id} className="flex flex-wrap items-start gap-3 px-5 py-3.5">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary-500" aria-hidden />
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-navy-800">
                    <strong className="font-bold">{log.adminEmail}</strong> · {log.action}
                    <span className="mx-1 text-navy-400">→</span>
                    {log.targetType}
                    {log.targetId && <code className="ml-1 text-[11px] text-navy-400">{log.targetId}</code>}
                  </p>
                  <p className="mt-0.5 text-xs text-navy-500">{log.details}</p>
                </div>
                <time className="text-[11px] font-medium text-navy-400" dateTime={log.createdAt}>
                  {new Date(log.createdAt).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                </time>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
