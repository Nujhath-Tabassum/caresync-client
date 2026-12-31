"use client";

import { useCallback, useEffect, useState } from "react";
import {
  BarChart3,
  CalendarDays,
  Star,
  Wallet,
  RefreshCw,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";
import { useAuth } from "@/context/AuthContext";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface MonthlyAppointment {
  year: number;
  month: number;
  totalAppointments: number;
}

interface DoctorRating {
  _id: string;
  doctorName: string;
  averageRating: number;
  totalReviews: number;
}

interface AnalyticsData {
  monthlyAppointments: MonthlyAppointment[];
  doctorRatings: DoctorRating[];
  totalRevenue: number;
}

export default function AdminAnalyticsPage() {
  const { user, loading: authLoading } = useAuth();

  const [analytics, setAnalytics] = useState<AnalyticsData>({
    monthlyAppointments: [],
    doctorRatings: [],
    totalRevenue: 0,
  });

  const [loading, setLoading] = useState(true);

  const fetchAnalytics = useCallback(async () => {
    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/admin/analytics`, {
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to load analytics.");
      }

      setAnalytics({
        monthlyAppointments: data.analytics?.monthlyAppointments || [],
        doctorRatings: data.analytics?.doctorRatings || [],
        totalRevenue: data.analytics?.totalRevenue || 0,
      });
    } catch (error) {
      console.error("Analytics error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to load analytics."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authLoading && user?.role === "Admin") {
      fetchAnalytics();
    }
  }, [authLoading, user, fetchAnalytics]);

  const formatCurrency = (amount: number) =>
    `৳${Number(amount || 0).toLocaleString("en-BD")}`;

  const formatMonth = (year: number, month: number) => {
    return new Date(year, month - 1).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  };

  const maxAppointments = Math.max(
    ...analytics.monthlyAppointments.map(
      (item) => item.totalAppointments
    ),
    1
  );

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardSidebar role="admin" />

      <main className="ml-64 min-h-screen p-8">
        <div className="mx-auto max-w-7xl">

          {/* Header */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                Platform Analytics
              </h1>

              <p className="mt-2 text-slate-500">
                Monitor CareSync performance and platform statistics.
              </p>
            </div>

            <button
              onClick={fetchAnalytics}
              disabled={loading}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>

          {loading ? (
            <div className="rounded-xl border border-slate-100 bg-white p-12 text-center text-slate-500">
              Loading analytics...
            </div>
          ) : (
            <>
              {/* Summary Cards */}
              <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-500">
                        Total Paid Revenue
                      </p>

                      <h2 className="mt-2 text-2xl font-bold text-slate-900">
                        {formatCurrency(analytics.totalRevenue)}
                      </h2>
                    </div>

                    <div className="rounded-lg bg-teal-50 p-3 text-teal-600">
                      <Wallet size={24} />
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-500">
                        Total Appointments
                      </p>

                      <h2 className="mt-2 text-2xl font-bold text-slate-900">
                        {analytics.monthlyAppointments.reduce(
                          (total, item) =>
                            total + item.totalAppointments,
                          0
                        )}
                      </h2>
                    </div>

                    <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                      <CalendarDays size={24} />
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-500">
                        Doctors with Ratings
                      </p>

                      <h2 className="mt-2 text-2xl font-bold text-slate-900">
                        {analytics.doctorRatings.length}
                      </h2>
                    </div>

                    <div className="rounded-lg bg-amber-50 p-3 text-amber-600">
                      <Users size={24} />
                    </div>
                  </div>
                </div>

              </div>

              {/* Monthly Appointments */}
              <div className="mb-8 rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
                <div className="mb-6 flex items-center gap-3">
                  <div className="rounded-lg bg-teal-50 p-2 text-teal-600">
                    <BarChart3 size={22} />
                  </div>

                  <div>
                    <h2 className="text-lg font-semibold text-slate-900">
                      Monthly Appointment Trends
                    </h2>

                    <p className="text-sm text-slate-500">
                      Appointment volume over time.
                    </p>
                  </div>
                </div>

                {analytics.monthlyAppointments.length === 0 ? (
                  <p className="py-10 text-center text-slate-400">
                    No appointment statistics available.
                  </p>
                ) : (
                  <div className="space-y-5">
                    {analytics.monthlyAppointments.map((item, index) => (
                      <div key={`${item.year}-${item.month}-${index}`}>
                        <div className="mb-2 flex items-center justify-between">
                          <span className="text-sm font-medium text-slate-600">
                            {formatMonth(item.year, item.month)}
                          </span>

                          <span className="text-sm font-semibold text-slate-800">
                            {item.totalAppointments} appointments
                          </span>
                        </div>

                        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-teal-500 transition-all duration-500"
                            style={{
                              width: `${
                                (item.totalAppointments /
                                  maxAppointments) *
                                100
                              }%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Doctor Ratings */}
              <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
                <div className="border-b border-slate-100 p-6">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-amber-50 p-2 text-amber-600">
                      <Star size={22} />
                    </div>

                    <div>
                      <h2 className="text-lg font-semibold text-slate-900">
                        Doctor Ratings
                      </h2>

                      <p className="text-sm text-slate-500">
                        Doctor ratings and patient review statistics.
                      </p>
                    </div>
                  </div>
                </div>

                {analytics.doctorRatings.length === 0 ? (
                  <div className="p-12 text-center text-slate-400">
                    No doctor rating information available.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                        <tr>
                          <th className="px-6 py-4">Doctor</th>
                          <th className="px-6 py-4">Average Rating</th>
                          <th className="px-6 py-4">Total Reviews</th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-slate-100">
                        {analytics.doctorRatings.map((doctor) => (
                          <tr
                            key={doctor._id}
                            className="hover:bg-slate-50"
                          >
                            <td className="px-6 py-4 font-medium text-slate-800">
                              {doctor.doctorName}
                            </td>

                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <Star
                                  size={16}
                                  className="fill-amber-400 text-amber-400"
                                />

                                <span className="font-semibold text-slate-700">
                                  {Number(
                                    doctor.averageRating || 0
                                  ).toFixed(1)}
                                  /5
                                </span>
                              </div>
                            </td>

                            <td className="px-6 py-4 text-slate-600">
                              {doctor.totalReviews || 0}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}