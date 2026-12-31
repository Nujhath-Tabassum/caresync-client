"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import {
  LayoutDashboard,
  CalendarDays,
  CreditCard,
  UserRound,
  Users,
  ClipboardList,
  Clock,
  FileText,
  Stethoscope,
  Receipt,
  BarChart3,
  MessageSquare,
  LogOut,
  HeartPulse,
} from "lucide-react";

type SidebarRole = "patient" | "operator" | "admin";

interface DashboardSidebarProps {
  role: SidebarRole;
}

const navigation = {
  patient: [
    {
      label: "Dashboard",
      href: "/dashboard/patient",
      icon: LayoutDashboard,
    },
    {
      label: "Appointments",
      href: "/dashboard/patient/appointments",
      icon: CalendarDays,
    },
    {
      label: "Payment History",
      href: "/dashboard/patient/payments",
      icon: CreditCard,
    },
    {
      label: "My Profile",
      href: "/profile",
      icon: UserRound,
    },
  ],

  operator: [
    {
      label: "Dashboard",
      href: "/dashboard/operator",
      icon: LayoutDashboard,
    },
    {
      label: "My Patients",
      href: "/dashboard/operator/patients",
      icon: Users,
    },
    {
      label: "My Schedule",
      href: "/dashboard/operator/schedule",
      icon: CalendarDays,
    },
    {
      label: "Prescriptions",
      href: "/dashboard/operator/prescriptions",
      icon: FileText,
    },
    {
      label: "Manage Slots",
      href: "/dashboard/operator/slots",
      icon: Clock,
    },
    {
      label: "My Profile",
      href: "/profile",
      icon: UserRound,
    },
  ],

  admin: [
    {
      label: "Dashboard",
      href: "/dashboard/admin",
      icon: LayoutDashboard,
    },
    {
      label: "Operator Applications",
      href: "/dashboard/admin/operators",
      icon: ClipboardList,
    },
    {
      label: "Doctors",
      href: "/dashboard/admin/doctors",
      icon: Stethoscope,
    },
    {
      label: "Patients",
      href: "/dashboard/admin/patients",
      icon: Users,
    },
    {
      label: "Appointments",
      href: "/dashboard/admin/appointments",
      icon: CalendarDays,
    },
    {
      label: "Transactions",
      href: "/dashboard/admin/transactions",
      icon: Receipt,
    },
    {
      label: "Analytics",
      href: "/dashboard/admin/analytics",
      icon: BarChart3,
    },
    {
      label: "Contact Messages",
      href: "/dashboard/admin/messages",
      icon: MessageSquare,
    },
    {
      label: "My Profile",
      href: "/profile",
      icon: UserRound,
    },
  ],
};

export default function DashboardSidebar({
  role,
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out successfully.");
      router.replace("/login");
    } catch {
      toast.error("Logout failed. Please try again.");
    }
  };

  const roleTitle = {
    patient: "Patient Portal",
    operator: "Operator Portal",
    admin: "Admin Portal",
  };

  const links = navigation[role];

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-slate-100 bg-white">
      {/* Logo */}
      <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white">
          <HeartPulse size={23} />
        </div>

        <div>
          <h1 className="text-xl font-bold text-slate-900">
            CareSync
          </h1>
          <p className="text-xs text-slate-500">
            {roleTitle[role]}
          </p>
        </div>
      </div>

      {/* User Information */}
      <div className="border-b border-slate-100 px-5 py-5">
        <p className="truncate text-sm font-semibold text-slate-800">
          {user?.name || "Welcome"}
        </p>

        <p className="mt-1 truncate text-xs text-slate-500">
          {user?.email || ""}
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
        {links.map((item) => {
          const Icon = item.icon;

          const isActive =
            pathname === item.href ||
            (item.href !== `/dashboard/${role}` &&
              item.href !== "/profile" &&
              pathname.startsWith(item.href + "/"));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-teal-50 text-teal-700"
                  : "text-slate-600 hover:bg-teal-50 hover:text-teal-700"
              }`}
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="border-t border-slate-100 p-3">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
        >
          <LogOut size={19} />
          Logout
        </button>
      </div>
    </aside>
  );
}