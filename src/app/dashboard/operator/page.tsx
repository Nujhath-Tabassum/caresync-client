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
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#071226]">
      <DashboardSidebar role="operator" />

      <main className="md:ml-64 p-5 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-8">
            <p className="text-sm text-[#64748b] dark:text-slate-400 mb-2">
              Operator Dashboard
            </p>

            <h1 className="text-2xl md:text-3xl font-bold text-[#071226] dark:text-white">
              Welcome to your Dashboard
            </h1>

            <p className="text-sm text-[#64748b] dark:text-slate-400 mt-2">
              Manage your consultations, schedule, and patients from here.
            </p>
          </div>

          {/* Professional Profile Completion */}
          {!loading && !hasProfessionalProfile && (
            <div className="bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 rounded-2xl p-6 mb-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <BriefcaseMedical className="w-5 h-5 text-blue-600 dark:text-blue-400" />

                    <h2 className="text-lg font-bold text-[#071226] dark:text-white">
                      Complete Your Professional Profile
                    </h2>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
                    You haven't submitted your professional details yet.
                    Complete your profile so the Admin can review and approve
                    your application.
                  </p>
                </div>

                <Link
                  href="/dashboard/operator/profile"
                  className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl text-sm font-medium transition shrink-0"
                >
                  Complete Profile
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-10">
            {statCards.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="bg-white dark:bg-[#0b1930] border border-slate-200 dark:border-slate-800 rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between mb-5">
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {stat.title}
                    </p>

                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                  </div>

                  <h2 className="text-3xl font-bold text-[#071226] dark:text-white">
                    {loading ? "..." : stat.value}
                  </h2>

                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                    {stat.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Quick Actions */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#071226] dark:text-white mb-5">
              Quick Actions
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {quickActions.map((action) => {
                const Icon = action.icon;

                return (
                  <Link
                    key={action.title}
                    href={action.href}
                    className="group bg-white dark:bg-[#0b1930] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:border-blue-400 dark:hover:border-blue-500 transition"
                  >
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                      </div>

                      <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-blue-500 transition" />
                    </div>

                    <h3 className="font-semibold text-[#071226] dark:text-white mb-2">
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
          <div className="bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 rounded-2xl p-6">
            <h3 className="font-semibold text-[#071226] dark:text-white mb-2">
              Your workspace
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