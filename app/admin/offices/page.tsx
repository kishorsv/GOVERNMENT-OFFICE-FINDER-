import Link from "next/link";
import { Plus } from "lucide-react";
import { allOfficesWithFlags } from "@/lib/offices-runtime";
import { OfficeAdminTable } from "@/components/admin/OfficeAdminTable";

export const dynamic = "force-dynamic";

export default function AdminOfficesPage() {
  const offices = allOfficesWithFlags();
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-navy-900">Office Management</h1>
          <p className="mt-1 text-sm text-navy-500">
            {offices.length} offices · create, edit verification, archive. Every change is written to the audit log.
          </p>
        </div>
        <Link href="/admin/offices/new" className="btn-primary">
          <Plus className="h-4 w-4" aria-hidden /> Add Office
        </Link>
      </div>
      <OfficeAdminTable offices={offices} />
    </div>
  );
}
