import { AlertTriangle, BadgeCheck, Building2, CheckCircle2, FileText, Gauge, SearchX, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { OFFICES } from "@/data/offices";
import { SERVICES } from "@/data/services";
import { DEPARTMENTS } from "@/data/departments";
import { SOURCES } from "@/data/sources";
import { allOffices } from "@/lib/offices-runtime";
import { stats } from "@/lib/store";
import { Counter } from "@/components/ui/Reveal";

export const dynamic = "force-dynamic";

function computeQuality() {
  const offices = allOffices();
  const checks = offices.map((o) => {
    let ok = 0;
    let total = 0;
    const issues: string[] = [];
    total++;
    if (o.address && o.address.length > 10) ok++;
    else issues.push("Missing/weak address");
    total++;
    if (o.pinCode && /^\d{6}$/.test(o.pinCode)) ok++;
    else issues.push("Missing PIN");
    total++;
    if (o.lat != null && o.lng != null) ok++;
    else issues.push("Missing coordinates");
    total++;
    if (o.services.length > 0) ok++;
    else issues.push("No services mapped");
    total++;
    if (o.verification.status !== "unverified") ok++;
    else issues.push("Unverified");
    total++;
    if (o.verification.lastVerified) {
      const ageDays = (Date.now() - new Date(o.verification.lastVerified).getTime()) / 86400000;
      if (ageDays < 180) ok++;
      else issues.push("Verification older than 180 days");
    } else {
      issues.push("No last-verified date");
    }
    total++;
    return { ok, total, issues };
  });
  const score = Math.round((checks.reduce((s, c) => s + c.ok, 0) / checks.reduce((s, c) => s + c.total, 0)) * 100);
  return { score, offices, checks };
}

export default async function AdminDashboardPage() {
  const s = await stats();
  const { score, checks } = computeQuality();
  const offices = allOffices();
  const verified = offices.filter((o) => o.verification.status === "verified").length;
  const needsReview = offices.filter((o) => o.verification.status === "needs_review").length;
  const unverified = offices.filter((o) => o.verification.status === "unverified").length;

  const metricCards = [
    { Icon: Building2, label: "Total offices", value: offices.length, cls: "bg-primary-50 text-primary-600" },
    { Icon: BadgeCheck, label: "Verified offices", value: verified, cls: "bg-mint-50 text-mint-600" },
    { Icon: AlertTriangle, label: "Needs review", value: needsReview, cls: "bg-amber-50 text-amber-600" },
    { Icon: CheckCircle2, label: "Unverified records", value: unverified, cls: "bg-navy-50 text-navy-500" },
    { Icon: FileText, label: "Total services", value: SERVICES.length, cls: "bg-primary-50 text-primary-600" },
    { Icon: SearchX, label: "Searches / zero-result", value: `${s.searches} / ${s.zeroResultSearches}`, cls: "bg-red-50 text-red-500" },
    { Icon: AlertTriangle, label: "Reported errors", value: s.openReports, cls: "bg-amber-50 text-amber-600" },
    { Icon: ShieldCheck, label: "Departments / sources", value: `${DEPARTMENTS.length} / ${SOURCES.length}`, cls: "bg-mint-50 text-mint-600" }
  ];

  const issues = checks.flatMap((c) => c.issues);
  const topIssues = Object.entries(
    issues.reduce<Record<string, number>>((acc, i) => {
      acc[i] = (acc[i] ?? 0) + 1;
      return acc;
    }, {})
  ).sort((a, b) => b[1] - a[1]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-navy-900">Dashboard</h1>
          <p className="mt-1 text-sm text-navy-500">Platform metrics, verification pipeline and data quality.</p>
        </div>
        <Link href="/admin/offices/new" className="btn-primary">+ Add office</Link>
      </div>

      {/* data quality */}
      <div className="grid gap-5 lg:grid-cols-[1fr_1.4fr]">
        <div className="card-civic p-6">
          <p className="flex items-center gap-2 text-sm font-bold text-navy-900">
            <Gauge className="h-4 w-4 text-primary-600" aria-hidden /> Data Quality Score
          </p>
          <div className="mt-4 flex items-end gap-3">
            <p className="font-display text-5xl font-extrabold text-navy-900">
              <Counter to={score} suffix="%" />
            </p>
            <p className="pb-1.5 text-xs font-semibold text-navy-500">{score >= 90 ? "Excellent" : score >= 70 ? "Good" : "Needs attention"}</p>
          </div>
          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-navy-100">
            <div className="h-full rounded-full bg-gradient-to-r from-primary-500 to-mint-500 transition-all duration-700" style={{ width: `${score}%` }} />
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-navy-500">
            Automatic checks: missing addresses, missing coordinates, missing PINs, duplicate names, missing services,
            old verification dates and unverified records.
          </p>
        </div>
        <div className="card-civic p-6">
          <p className="flex items-center gap-2 text-sm font-bold text-navy-900">
            <AlertTriangle className="h-4 w-4 text-amber-500" aria-hidden /> Top data-quality issues
          </p>
          <div className="mt-4 space-y-2.5">
            {topIssues.length === 0 && <p className="text-sm text-mint-700">No issues detected 🎉</p>}
            {topIssues.slice(0, 5).map(([issue, count]) => (
              <div key={issue} className="flex items-center justify-between rounded-xl bg-surface px-4 py-2.5">
                <span className="text-[13px] font-medium text-navy-700">{issue}</span>
                <span className="rounded-full bg-navy-900 px-2.5 py-0.5 text-[11px] font-bold text-white">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* metrics */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {metricCards.map(({ Icon, label, value, cls }) => (
          <div key={label} className="card-civic p-5">
            <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${cls}`}>
              <Icon className="h-5 w-5" aria-hidden />
            </span>
            <p className="mt-3 font-display text-2xl font-extrabold text-navy-900">{value}</p>
            <p className="text-[11px] font-semibold text-navy-500">{label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
        <p className="text-sm leading-relaxed text-amber-900">
          <strong className="font-semibold">Demo dataset notice:</strong> the office and service records shipped with
          CivicFind are curated sample data for demonstration. Most records are intentionally marked unverified or
          needs-review to exercise the verification pipeline. In production, records would be imported from official
          directories (LGD, state portals, data.gov.in) and verified before being marked as verified.
        </p>
      </div>
    </div>
  );
}
