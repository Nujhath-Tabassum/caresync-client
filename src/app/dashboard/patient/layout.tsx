import type { ReactNode } from "react";
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";

export default function PatientDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardSidebar role="patient" />

      <main className="ml-64 min-h-screen min-w-0">
        {children}
      </main>
    </div>
  );
}