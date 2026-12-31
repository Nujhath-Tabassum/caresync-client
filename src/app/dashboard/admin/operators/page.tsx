"use client";

import { useCallback, useEffect, useState } from "react";
import {
    ClipboardCheck,
    UserRound,
    GraduationCap,
    MapPin,
    Building2,
    Wallet,
    Clock,
    CheckCircle,
    XCircle,
    Loader2,
    RefreshCw
} from "lucide-react";
import { toast } from "sonner";
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface DoctorProfile {
    specialty: string;
    qualifications: string[];
    experience: number;
    consultationFee: number;
    location: string;
    hospital: string;
    bio: string;
    languages: string[];
    isVerified: boolean;
}

interface OperatorApplication {
    _id: string;
    name: string;
    email: string;
    profileImage: string;
    applicationStatus: string;
    createdAt: string;
    doctorProfile: DoctorProfile | null;
}

export default function OperatorApplicationsPage() {
    const [applications, setApplications] = useState<OperatorApplication[]>([]);
    const [loading, setLoading] = useState(true);
    const [processingId, setProcessingId] = useState<string | null>(null);

    const loadApplications = useCallback(async () => {
        try {
            const response = await fetch(
                `${API_URL}/admin/operators/pending`,
                {
                    credentials: "include"
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message || "Failed to load applications."
                );
            }

            setApplications(data.operators || []);

        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to load applications."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadApplications();
    }, [loadApplications]);

    const handleApplication = async (
        id: string,
        status: "Approved" | "Rejected"
    ) => {
        setProcessingId(id);

        try {
            const response = await fetch(
                `${API_URL}/admin/operators/${id}/status`,
                {
                    method: "PATCH",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ status })
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message || "Failed to update application."
                );
            }

            toast.success(data.message);

            setApplications(previous =>
                previous.filter(operator => operator._id !== id)
            );

        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Something went wrong."
            );
        } finally {
            setProcessingId(null);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-[#071226]">
            <DashboardSidebar role="admin" />

            <main className="min-h-screen px-5 py-8 md:ml-64 md:px-10">
                <div className="mx-auto max-w-6xl">

                    {/* Header */}
                    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <p className="mb-2 text-sm font-medium text-blue-600">
                                Admin Dashboard
                            </p>

                            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                                Operator Applications
                            </h1>

                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                Review professional profiles and manage verification requests.
                            </p>
                        </div>

                        <button
                            onClick={() => {
                                setLoading(true);
                                loadApplications();
                            }}
                            disabled={loading}
                            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 dark:border-gray-700 dark:bg-[#0b1930] dark:text-white"
                        >
                            <RefreshCw size={16} />
                            Refresh
                        </button>
                    </div>

                    {/* Summary */}
                    <div className="mb-8 grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-[#0b1930]">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        Pending Applications
                                    </p>

                                    <h2 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                                        {loading ? "..." : applications.length}
                                    </h2>
                                </div>

                                <div className="rounded-xl bg-orange-100 p-3 text-orange-600 dark:bg-orange-950/40">
                                    <Clock size={24} />
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-[#0b1930]">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        Profiles Ready for Review
                                    </p>

                                    <h2 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                                        {loading
                                            ? "..."
                                            : applications.filter(
                                                item => item.doctorProfile
                                            ).length}
                                    </h2>
                                </div>

                                <div className="rounded-xl bg-blue-100 p-3 text-blue-600 dark:bg-blue-950/40">
                                    <ClipboardCheck size={24} />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Applications */}
                    <div className="mb-5">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                            Submitted Applications
                        </h2>

                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Review the information before making a decision.
                        </p>
                    </div>

                    {loading ? (
                        <div className="flex min-h-64 items-center justify-center">
                            <Loader2 className="animate-spin text-blue-600" size={32} />
                        </div>
                    ) : applications.length === 0 ? (
                        <div className="rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center dark:border-gray-800 dark:bg-[#0b1930]">
                            <CheckCircle
                                size={42}
                                className="mx-auto mb-4 text-green-500"
                            />

                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                No Pending Applications
                            </h3>

                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                All current Operator applications have been reviewed.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {applications.map(operator => {
                                const profile = operator.doctorProfile;

                                return (
                                    <div
                                        key={operator._id}
                                        className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-[#0b1930]"
                                    >
                                        {/* Operator header */}
                                        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 p-5 dark:border-gray-800">
                                            <div className="flex items-center gap-4">
                                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                                                    <UserRound size={24} />
                                                </div>

                                                <div>
                                                    <h3 className="font-semibold text-gray-900 dark:text-white">
                                                        {operator.name}
                                                    </h3>

                                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                                        {operator.email}
                                                    </p>
                                                </div>
                                            </div>

                                            <span className="rounded-full bg-orange-100 px-3 py-1.5 text-xs font-semibold text-orange-700 dark:bg-orange-950/40 dark:text-orange-300">
                                                Pending Review
                                            </span>
                                        </div>

                                        {/* Professional details */}
                                        <div className="p-5">
                                            {profile ? (
                                                <>
                                                    <div className="mb-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                                                        <div>
                                                            <p className="mb-1 text-xs text-gray-500">
                                                                Specialty
                                                            </p>
                                                            <p className="flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-white">
                                                                <ClipboardCheck size={16} className="text-blue-500" />
                                                                {profile.specialty}
                                                            </p>
                                                        </div>

                                                        <div>
                                                            <p className="mb-1 text-xs text-gray-500">
                                                                Qualifications
                                                            </p>
                                                            <p className="flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-white">
                                                                <GraduationCap size={16} className="text-blue-500" />
                                                                {profile.qualifications?.join(", ")}
                                                            </p>
                                                        </div>

                                                        <div>
                                                            <p className="mb-1 text-xs text-gray-500">
                                                                Experience
                                                            </p>
                                                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                                                                {profile.experience} years
                                                            </p>
                                                        </div>

                                                        <div>
                                                            <p className="mb-1 text-xs text-gray-500">
                                                                Consultation Fee
                                                            </p>
                                                            <p className="flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-white">
                                                                <Wallet size={16} className="text-blue-500" />
                                                                ৳{Number(profile.consultationFee).toLocaleString()}
                                                            </p>
                                                        </div>

                                                        <div>
                                                            <p className="mb-1 text-xs text-gray-500">
                                                                Location
                                                            </p>
                                                            <p className="flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-white">
                                                                <MapPin size={16} className="text-blue-500" />
                                                                {profile.location}
                                                            </p>
                                                        </div>

                                                        <div>
                                                            <p className="mb-1 text-xs text-gray-500">
                                                                Hospital / Clinic
                                                            </p>
                                                            <p className="flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-white">
                                                                <Building2 size={16} className="text-blue-500" />
                                                                {profile.hospital || "Not provided"}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    {profile.bio && (
                                                        <div className="mb-5 rounded-xl bg-gray-50 p-4 dark:bg-gray-900">
                                                            <p className="mb-2 text-xs font-semibold text-gray-500">
                                                                PROFESSIONAL BIO
                                                            </p>

                                                            <p className="text-sm leading-6 text-gray-700 dark:text-gray-300">
                                                                {profile.bio}
                                                            </p>
                                                        </div>
                                                    )}

                                                    <p className="mb-5 text-xs text-gray-500">
                                                        Applied on:{" "}
                                                        {new Date(operator.createdAt).toLocaleDateString()}
                                                    </p>

                                                </>
                                            ) : (
                                                <div className="mb-5 rounded-xl bg-orange-50 p-4 text-sm text-orange-700 dark:bg-orange-950/30 dark:text-orange-300">
                                                    This Operator has not submitted a professional profile yet. Approval is unavailable.
                                                </div>
                                            )}

                                            {/* Actions */}
                                            <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5 dark:border-gray-800">
                                                <button
                                                    onClick={() =>
                                                        handleApplication(
                                                            operator._id,
                                                            "Rejected"
                                                        )
                                                    }
                                                    disabled={processingId === operator._id}
                                                    className="flex items-center gap-2 rounded-xl border border-red-200 px-5 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50 dark:border-red-900 dark:hover:bg-red-950/30"
                                                >
                                                    {processingId === operator._id ? (
                                                        <Loader2 size={16} className="animate-spin" />
                                                    ) : (
                                                        <XCircle size={16} />
                                                    )}
                                                    Reject
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        handleApplication(
                                                            operator._id,
                                                            "Approved"
                                                        )
                                                    }
                                                    disabled={
                                                        processingId === operator._id ||
                                                        !profile
                                                    }
                                                    className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                                                >
                                                    {processingId === operator._id ? (
                                                        <Loader2 size={16} className="animate-spin" />
                                                    ) : (
                                                        <CheckCircle size={16} />
                                                    )}
                                                    Approve
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}