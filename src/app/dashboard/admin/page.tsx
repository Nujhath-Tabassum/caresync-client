"use client";

import { useEffect, useState } from "react";
import {
    Users,
    Stethoscope,
    CalendarDays,
    CreditCard,
    Clock,
    CheckCircle,
    TrendingUp,
    ClipboardCheck,
    Loader2,
    AlertCircle
} from "lucide-react";
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface DashboardStats {
    totalUsers: number;
    totalDoctors: number;
    totalAppointments: number;
    totalTransactions: number;
    pendingApplications: number;
    verifiedDoctors: number;
}

export default function AdminDashboardPage() {
    const [stats, setStats] = useState<DashboardStats>({
        totalUsers: 0,
        totalDoctors: 0,
        totalAppointments: 0,
        totalTransactions: 0,
        pendingApplications: 0,
        verifiedDoctors: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboardStats = async () => {
            try {
                const response = await fetch(`${API_URL}/admin/dashboard-stats`, {
                    credentials: "include"
                });

                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(data.message || "Failed to load dashboard.");
                }

                setStats(data.stats);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Something went wrong."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardStats();
    }, []);

    const statCards = [
        {
            title: "Total Users",
            value: stats.totalUsers,
            icon: Users,
            description: "Registered patients"
        },
        {
            title: "Total Doctors",
            value: stats.totalDoctors,
            icon: Stethoscope,
            description: "Registered operators"
        },
        {
            title: "Total Appointments",
            value: stats.totalAppointments,
            icon: CalendarDays,
            description: "All appointments"
        },
        {
            title: "Total Transactions",
            value: stats.totalTransactions,
            icon: CreditCard,
            description: "Recorded transactions"
        },
        {
            title: "Pending Applications",
            value: stats.pendingApplications,
            icon: Clock,
            description: "Awaiting verification"
        },
        {
            title: "Verified Doctors",
            value: stats.verifiedDoctors,
            icon: CheckCircle,
            description: "Approved professionals"
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-[#071226]">
            <DashboardSidebar role="admin" />

            <main className="min-h-screen px-5 py-8 md:ml-64 md:px-10">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-8">
                        <p className="mb-2 text-sm font-medium text-teal-600">
                            CareSync Administration
                        </p>

                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            Admin Dashboard
                        </h1>

                        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                            Monitor users, doctors, appointments and platform activities.
                        </p>
                    </div>

                    {loading ? (
                        <div className="flex min-h-64 items-center justify-center">
                            <Loader2 className="animate-spin text-teal-600" size={35} />
                        </div>
                    ) : error ? (
                        <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400">
                            <div className="flex items-center gap-2 font-semibold">
                                <AlertCircle size={20} />
                                Dashboard statistics unavailable
                            </div>
                            <p className="mt-2 text-sm">{error}</p>
                        </div>
                    ) : (
                        <>
                            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                                {statCards.map((card) => {
                                    const Icon = card.icon;

                                    return (
                                        <div
                                            key={card.title}
                                            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-800 dark:bg-[#0b1930]"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                                        {card.title}
                                                    </p>

                                                    <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
                                                        {card.value}
                                                    </h2>
                                                </div>

                                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-teal-500/10 dark:text-teal-400">
                                                    <Icon size={24} />
                                                </div>
                                            </div>

                                            <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
                                                {card.description}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="mt-8 grid gap-6 lg:grid-cols-2">

                                <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-[#0b1930]">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                                            <ClipboardCheck size={23} />
                                        </div>

                                        <div>
                                            <h2 className="font-bold text-gray-900 dark:text-white">
                                                Operator Verification
                                            </h2>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                                Review professional applications.
                                            </p>
                                        </div>
                                    </div>

                                    <p className="mt-5 text-3xl font-bold text-gray-900 dark:text-white">
                                        {stats.pendingApplications}
                                    </p>

                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        Applications waiting for approval
                                    </p>

                                    <a
                                        href="/dashboard/admin/operators"
                                        className="mt-5 inline-flex rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
                                    >
                                        Review Applications
                                    </a>
                                </div>

                                <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-[#0b1930]">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
                                            <TrendingUp size={23} />
                                        </div>

                                        <div>
                                            <h2 className="font-bold text-gray-900 dark:text-white">
                                                Platform Management
                                            </h2>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                                Manage CareSync activities.
                                            </p>
                                        </div>
                                    </div>

                                    <p className="mt-5 text-sm leading-6 text-gray-500 dark:text-gray-400">
                                        Monitor registered patients, review doctor profiles,
                                        manage appointments and oversee platform transactions.
                                    </p>

                                    <a
                                        href="/dashboard/admin/doctors"
                                        className="mt-5 inline-flex rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
                                    >
                                        Manage Doctors
                                    </a>
                                </div>

                            </div>
                        </>
                    )}
                </div>
            </main>
        </div>
    );
}