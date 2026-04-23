import type { ReactNode } from "react";

import { AdminGuard } from "@/components/AdminGuard";
import { AdminShell } from "@/components/admin/AdminShell";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <AdminGuard>
      <AdminShell>{children}</AdminShell>
    </AdminGuard>
  );
}
