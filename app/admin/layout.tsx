import { requireAdmin } from "@/lib/auth";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminShell } from "@/components/admin/AdminShell";

export const metadata = { title: "Admin · CivicFind" };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  if (!admin) {
    return <AdminLogin />;
  }
  return <AdminShell adminName={admin.name}>{children}</AdminShell>;
}
