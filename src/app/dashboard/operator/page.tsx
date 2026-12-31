"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  Users,
  CheckCircle,
  Wallet,
  ArrowUpRight,
  CalendarPlus,
  ClipboardList,
  BarChart3,
  BriefcaseMedical,
} from "lucide-react";
import Link from "next/link";
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";
import { toast } from "sonner";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface DashboardStats {
  totalAppointments: number;
  todaysAppointments: number;
  pendingQueue: number;
  completedAppointments: number;
  totalEarnings: number;
}

const initialStats: DashboardStats = {
  totalAppointments: 0,
  todaysAppointments: 0,
  pendingQueue: 0,
  completedAppointments: 0,
  totalEarnings: 0,
};

const quickActions = [
  {
    title: "Manage Schedule",
    description: "Create and manage consultation slots.",
    icon: CalendarPlus,
    href: "/dashboard/operator/schedule",
  },
  {
    title: "Patient Queue",
    description: "View and manage patient appointments.",
    icon: ClipboardList,
    href: "/dashboard/operator/schedule",
  },
  {
    title: "View Analytics",
    description: "Review consultation and earnings statistics.",
    icon: BarChart3,
    href: "/dashboard/operator/analytics",
  },
];

export default function OperatorDashboard() {
  const [stats, setStats] = useState<DashboardStats>(initialStats);
  const [loading, setLoading] = useState(true);
  const [hasProfessionalProfile, setHasProfessionalProfile] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch(
          `${API_URL}/appointments/operator/dashboard-stats`,
          {
            method: "GET",
            credentials: "include",
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Failed to load dashboard statistics."
          );
        }

        setHasProfessionalProfile(data.hasProfessionalProfile !== false);

        setStats({
          ...initialStats,
          ...data.stats,
        });
      } catch (error) {
        console.error("Dashboard statistics error:", error);
        toast.error("Unable to load dashboard statistics.");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      title: "Total Appointments",
      value: stats.totalAppointments,
      description: "All appointments",
      icon: CalendarDays,
    },
    {
      title: "Today's Appointments",
      value: stats.todaysAppointments,
      description: "Scheduled for today",
      icon: Clock,
    },
    {
      title: "Pending Queue",
      value: stats.pendingQueue,
      description: "Awaiting consultation",
      icon: Users,
    },
    {
      title: "Completed",
      value: stats.completedAppointments,
      description: "Completed consultations",
      icon: CheckCircle,
    },
    {
      title: "Total Earnings",
      value: `৳${stats.totalEarnings.toLocaleString()}`,
      description: "From completed appointments",
      icon: Wallet,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f0faf8] dark:bg-[#071226]">
      <DashboardSidebar role="operator" />

      <main className="p-5 md:ml-64 md:p-8">
        <div className="mx-auto max-w-7xl">
          {/* Welcome Section */}
          <div className="mb-8">
            <p className="mb-2 text-sm text-slate-500 dark:text-slate-400">
              Operator Dashboard
            </p>

            <h1 className="text-2xl font-bold text-slate-900 dark:text-white md:text-3xl">
              Welcome to your Dashboard
            </h1>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Manage your consultations, schedule, and patients from here.
            </p>
          </div>

          {/* Professional Profile Completion */}
          {!loading && !hasProfessionalProfile && (
            <div className="mb-8 rounded-2xl border border-teal-200 bg-teal-50 p-6 dark:border-teal-500/20 dark:bg-teal-900/20">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <BriefcaseMedical className="h-5 w-5 text-teal-600 dark:text-teal-400" />

                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                      Complete Your Professional Profile
                    </h2>
                  </div>

                  <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-300">
                    You haven't submitted your professional details yet.
                    Complete your profile so the Admin can review and approve
                    your application.
                  </p>
                </div>

                <Link
                  href="/dashboard/operator/profile"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-teal-700"
                >
                  Complete Profile
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          )}

          {/* Statistics */}
          <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {statCards.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-teal-200 dark:border-slate-800 dark:bg-[#0b1930] dark:hover:border-teal-800"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {stat.title}
                    </p>

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 dark:bg-teal-900/30">
                      <Icon className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                    </div>
                  </div>

                  <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    {loading ? "..." : stat.value}
                  </h2>

                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    {stat.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Quick Actions */}
          <section className="mb-10">
            <h2 className="mb-5 text-xl font-bold text-slate-900 dark:text-white">
              Quick Actions
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {quickActions.map((action) => {
                const Icon = action.icon;

                return (
                  <Link
                    key={action.title}
                    href={action.href}
                    className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-teal-400 hover:shadow-md dark:border-slate-800 dark:bg-[#0b1930] dark:hover:border-teal-600"
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 dark:bg-teal-900/30">
                        <Icon className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                      </div>

                      <ArrowUpRight className="h-5 w-5 text-slate-400 transition group-hover:text-teal-600 dark:group-hover:text-teal-400" />
                    </div>

                    <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">
                      {action.title}
                    </h3>

                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {action.description}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Information */}
          <div className="rounded-2xl border border-teal-100 bg-teal-50 p-6 dark:border-teal-500/20 dark:bg-teal-900/20">
            <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">
              Your Workspace
            </h3>

            <p className="text-sm text-slate-600 dark:text-slate-300">
              Monitor your appointments, track completed consultations,
              review your earnings, and manage your patients from one place.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}