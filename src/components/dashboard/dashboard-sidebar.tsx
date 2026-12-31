"use client";

import { useState } from "react";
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
  Heart,
  Home,
  Menu,
  X,
} from "lucide-react";

type SidebarRole = "patient" | "operator" | "admin";

interface DashboardSidebarProps {
  role: SidebarRole;
}

const navigation = {
  patient: [
    { label: "Dashboard", href: "/dashboard/patient", icon: LayoutDashboard },
    { label: "Appointments", href: "/dashboard/patient/appointments", icon: CalendarDays },
    { label: "Saved Specialists", href: "/dashboard/patient/saved", icon: Heart },
    { label: "Payment History", href: "/dashboard/patient/payments", icon: CreditCard },
    { label: "My Profile", href: "/profile", icon: UserRound },
  ],
  operator: [
    { label: "Dashboard", href: "/dashboard/operator", icon: LayoutDashboard },
    { label: "My Patients", href: "/dashboard/operator/patients", icon: Users },
    { label: "My Schedule", href: "/dashboard/operator/schedule", icon: CalendarDays },
    { label: "Prescriptions", href: "/dashboard/operator/prescriptions", icon: FileText },
    { label: "Manage Slots", href: "/dashboard/operator/slots", icon: Clock },
    { label: "My Profile", href: "/profile", icon: UserRound },
  ],
  admin: [
    { label: "Dashboard", href: "/dashboard/admin", icon: LayoutDashboard },
    { label: "Operator Applications", href: "/dashboard/admin/operators", icon: ClipboardList },
    { label: "Doctors", href: "/dashboard/admin/doctors", icon: Stethoscope },
    { label: "Patients", href: "/dashboard/admin/patients", icon: Users },
    { label: "Appointments", href: "/dashboard/admin/appointments", icon: CalendarDays },
    { label: "Transactions", href: "/dashboard/admin/transactions", icon: Receipt },
    { label: "Analytics", href: "/dashboard/admin/analytics", icon: BarChart3 },
    { label: "Contact Messages", href: "/dashboard/admin/messages", icon: MessageSquare },
    { label: "My Profile", href: "/profile", icon: UserRound },
  ],
};

const roleTitle = {
  patient: "Patient Portal",
  operator: "Operator Portal",
  admin: "Admin Portal",
};

export default function DashboardSidebar({ role }: DashboardSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const [mobileOpen, setMobileOpen] = useState(false);
  const links = navigation[role];

  const handleLogout = async () => {
    try {
      await logout();
      setMobileOpen(false);
      toast.success("Logged out successfully.");
      router.replace("/login");
    } catch {
      toast.error("Logout failed. Please try again.");
    }
  };

  const isActive = (href: string) => {
    if (href === "/profile") return pathname === href;
    if (href === `/dashboard/${role}`) return pathname === href;

    return pathname === href || pathname.startsWith(href + "/");
  };

  const NavigationLinks = () => (
    <>
      <Link
        href="/"
        onClick={() => setMobileOpen(false)}
        className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-teal-50 hover:text-teal-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-teal-400"
      >
        <Home size={19} />
        <span>Back to Home</span>
      </Link>

      <div className="my-4 border-y border-slate-100 px-4 py-5 dark:border-slate-700">
        <p className="truncate text-sm font-semibold text-slate-800 dark:text-white">
          {user?.name || "Welcome"}
        </p>

        <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">
          {user?.email || ""}
        </p>

        <span className="mt-3 inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 dark:bg-teal-900/30 dark:text-teal-400">
          {roleTitle[role]}
        </span>
      </div>

      <nav className="space-y-1">
        {links.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                active
                  ? "bg-teal-50 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400"
                  : "text-slate-600 hover:bg-teal-50 hover:text-teal-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-teal-400"
              }`}
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );

  const LogoutButton = () => (
    <button
      onClick={handleLogout}
      className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50 dark:hover:bg-red-950/30"
    >
      <LogOut size={19} />
      Logout
    </button>
  );

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 shadow-sm dark:border-slate-700 dark:bg-slate-950 md:hidden">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white">
            <HeartPulse size={21} />
          </div>

          <span className="text-xl font-extrabold text-slate-900 dark:text-white">
            Care<span className="text-teal-600">Sync</span>
          </span>
        </Link>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close sidebar" : "Open sidebar"}
          aria-expanded={mobileOpen}
          className="rounded-xl bg-slate-100 p-2.5 text-slate-700 transition hover:bg-teal-50 hover:text-teal-700 dark:bg-slate-800 dark:text-white"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {mobileOpen && (
        <button
          aria-label="Close navigation menu"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      <aside
        className={`fixed bottom-0 left-0 top-16 z-50 flex w-72 flex-col border-r border-slate-100 bg-white shadow-xl transition-transform duration-300 dark:border-slate-700 dark:bg-slate-950 md:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex-1 overflow-y-auto px-3 py-5">
          <NavigationLinks />
        </div>

        <div className="border-t border-slate-100 p-3 dark:border-slate-700">
          <LogoutButton />
        </div>
      </aside>

      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 flex-col border-r border-slate-100 bg-white dark:border-slate-700 dark:bg-slate-950 md:flex">
        <Link
          href="/"
          className="flex h-20 shrink-0 items-center gap-3 border-b border-slate-100 px-6 transition hover:bg-teal-50 dark:border-slate-700 dark:hover:bg-slate-900"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white">
            <HeartPulse size={23} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              CareSync
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {roleTitle[role]}
            </p>
          </div>
        </Link>

        <div className="flex-1 overflow-y-auto px-3 py-5">
          <NavigationLinks />
        </div>

        <div className="shrink-0 border-t border-slate-100 p-3 dark:border-slate-700">
          <LogoutButton />
        </div>
      </aside>
    </>
  );
}