"use client";

import { useEffect, useState } from "react";
import {
  Search,
  Stethoscope,
  CheckCircle2,
  XCircle,
  UserCheck,
  UserX,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";
import { useAuth } from "@/context/AuthContext";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface Doctor {
  _id: string;
  name: string;
  specialty: string;
  location: string;
  hospital?: string;
  consultationFee: number;
  experience: number;
  isVerified: boolean;
  isAvailable: boolean;
  profileImage?: string;
  user?: {
    _id: string;
    email: string;
    isActive: boolean;
  };
}

export default function AdminDoctorsPage() {
  const { user, loading: authLoading } = useAuth();

  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [verification, setVerification] = useState("all");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchDoctors = async () => {
    try {
      setLoading(true);

      const params = new URLSearchParams({
        search,
        page: String(page),
        limit: "10",
      });

      if (verification !== "all") {
        params.append("verification", verification);
      }

      const response = await fetch(
        `${API_URL}/admin/doctors?${params.toString()}`,
        { credentials: "include" }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load doctors.");
      }

      setDoctors(data.doctors || []);
      setTotalPages(data.totalPages || 1);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to load doctors."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading && user?.role === "Admin") {
      fetchDoctors();
    }
  }, [authLoading, user, search, verification, page]);

  const toggleAccountStatus = async (doctor: Doctor) => {
    if (!doctor.user?._id) {
      toast.error("Doctor account information is unavailable.");
      return;
    }

    const nextStatus = !doctor.user.isActive;

    try {
      setUpdatingId(doctor._id);

      const response = await fetch(
        `${API_URL}/admin/doctors/${doctor._id}/account-status`,
        {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ isActive: nextStatus }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update account.");
      }

      toast.success(
        nextStatus
          ? "Doctor account reactivated."
          : "Doctor account suspended."
      );

      await fetchDoctors();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to update account."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-teal-600" />
      </div>
    );
  }

  if (user?.role !== "Admin") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-600">Admin access required.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f0faf8]">
      <DashboardSidebar role="admin" />

      <main className="ml-64 min-h-screen p-8">
        <div className="mb-8">
          <p className="text-sm font-semibold text-teal-600">
            ADMIN MANAGEMENT
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Doctor Management
          </h1>
          <p className="mt-2 text-slate-500">
            Review doctor profiles and manage their account access.
          </p>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-teal-100 bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
                <Stethoscope size={22} />
              </div>
              <div>
                <p className="text-sm text-slate-500">Doctors displayed</p>
                <p className="text-2xl font-bold text-slate-900">
                  {doctors.length}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-teal-100 bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                <CheckCircle2 size={22} />
              </div>
              <div>
                <p className="text-sm text-slate-500">Verified on this page</p>
                <p className="text-2xl font-bold text-slate-900">
                  {doctors.filter((doctor) => doctor.isVerified).length}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-teal-100 bg-white p-5 md:flex-row">
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={19}
            />
            <input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search by name, specialty, or location..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-teal-500"
            />
          </div>

          <select
            value={verification}
            onChange={(event) => {
              setVerification(event.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none focus:border-teal-500"
          >
            <option value="all">All Doctors</option>
            <option value="verified">Verified</option>
            <option value="unverified">Unverified</option>
          </select>
        </div>

        <div className="overflow-hidden rounded-2xl border border-teal-100 bg-white">
          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-teal-600" />
            </div>
          ) : doctors.length === 0 ? (
            <div className="py-20 text-center">
              <Stethoscope
                className="mx-auto mb-3 text-slate-300"
                size={40}
              />
              <p className="font-semibold text-slate-700">
                No doctors found
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try changing your search or filter.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-teal-50 text-slate-600">
                  <tr>
                    <th className="px-5 py-4">Doctor</th>
                    <th className="px-5 py-4">Specialty</th>
                    <th className="px-5 py-4">Location</th>
                    <th className="px-5 py-4">Fee</th>
                    <th className="px-5 py-4">Verification</th>
                    <th className="px-5 py-4">Account</th>
                    <th className="px-5 py-4">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {doctors.map((doctor) => (
                    <tr key={doctor._id} className="hover:bg-slate-50">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          {doctor.profileImage ? (
                            <img
                              src={doctor.profileImage}
                              alt={doctor.name}
                              className="h-10 w-10 rounded-full object-cover"
                            />
                          ) : (
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-50 font-bold text-teal-700">
                              {doctor.name?.charAt(0).toUpperCase()}
                            </div>
                          )}
                          <div>
                            <p className="font-semibold text-slate-800">
                              {doctor.name}
                            </p>
                            <p className="text-xs text-slate-400">
                              {doctor.user?.email || "No email"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {doctor.specialty}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {doctor.location}
                      </td>

                      <td className="px-5 py-4 font-medium text-slate-700">
                        ৳{doctor.consultationFee}
                      </td>

                      <td className="px-5 py-4">
                        {doctor.isVerified ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                            <CheckCircle2 size={14} />
                            Verified
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                            <XCircle size={14} />
                            Unverified
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-4">
                        {doctor.user?.isActive === false ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
                            <UserX size={14} />
                            Suspended
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                            <UserCheck size={14} />
                            Active
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-4">
                        <button
                          onClick={() => toggleAccountStatus(doctor)}
                          disabled={
                            updatingId === doctor._id || !doctor.user?._id
                          }
                          className={`rounded-lg px-3 py-2 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50 ${
                            doctor.user?.isActive === false
                              ? "bg-emerald-600 hover:bg-emerald-700"
                              : "bg-red-500 hover:bg-red-600"
                          }`}
                        >
                          {updatingId === doctor._id
                            ? "Updating..."
                            : doctor.user?.isActive === false
                              ? "Reactivate"
                              : "Suspend"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {!loading && totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-slate-100 px-5 py-4">
              <p className="text-sm text-slate-500">
                Page {page} of {totalPages}
              </p>

              <div className="flex gap-2">
                <button
                  onClick={() => setPage((current) => current - 1)}
                  disabled={page === 1}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm disabled:opacity-40"
                >
                  Previous
                </button>

                <button
                  onClick={() => setPage((current) => current + 1)}
                  disabled={page === totalPages}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}