"use client";

import { useEffect, useState } from "react";
import {
  Search,
  Users,
  UserRound,
  Mail,
  CalendarDays,
  Loader2,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";
import { useAuth } from "@/context/AuthContext";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface Patient {
  _id: string;
  name: string;
  email: string;
  profileImage?: string;
  isActive: boolean;
  isVerified: boolean;
  createdAt: string;
}

export default function AdminPatientsPage() {
  const { user, loading: authLoading } = useAuth();

  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalPatients, setTotalPatients] = useState(0);

  useEffect(() => {
    if (authLoading || user?.role !== "Admin") return;

    const fetchPatients = async () => {
      try {
        setLoading(true);

        const params = new URLSearchParams({
          search,
          page: String(page),
          limit: "10",
        });

        const response = await fetch(
          `${API_URL}/admin/patients?${params.toString()}`,
          { credentials: "include" }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load patients.");
        }

        setPatients(data.patients || []);
        setTotalPages(data.pagination?.totalPages || 1);
        setTotalPatients(data.pagination?.total || 0);
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Failed to load patients."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPatients();
  }, [authLoading, user, search, page]);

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
            Patient Management
          </h1>
          <p className="mt-2 text-slate-500">
            View and manage registered CareSync patients.
          </p>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-teal-100 bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
                <Users size={22} />
              </div>
              <div>
                <p className="text-sm text-slate-500">Total Patients</p>
                <p className="text-2xl font-bold text-slate-900">
                  {totalPatients}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-teal-100 bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                <UserRound size={22} />
              </div>
              <div>
                <p className="text-sm text-slate-500">Displayed Patients</p>
                <p className="text-2xl font-bold text-slate-900">
                  {patients.length}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6 rounded-2xl border border-teal-100 bg-white p-5">
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={19}
            />
            <input
              type="text"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search patients by name or email..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-teal-500"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-teal-100 bg-white">
          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-teal-600" />
            </div>
          ) : patients.length === 0 ? (
            <div className="py-20 text-center">
              <Users className="mx-auto mb-3 text-slate-300" size={40} />
              <p className="font-semibold text-slate-700">
                No patients found
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try another search term.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-teal-50 text-slate-600">
                  <tr>
                    <th className="px-5 py-4">Patient</th>
                    <th className="px-5 py-4">Email</th>
                    <th className="px-5 py-4">Registration Date</th>
                    <th className="px-5 py-4">Verification</th>
                    <th className="px-5 py-4">Account Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {patients.map((patient) => (
                    <tr key={patient._id} className="hover:bg-slate-50">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          {patient.profileImage ? (
                            <img
                              src={patient.profileImage}
                              alt={patient.name}
                              className="h-10 w-10 rounded-full object-cover"
                            />
                          ) : (
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-50 font-bold text-teal-700">
                              {patient.name?.charAt(0).toUpperCase()}
                            </div>
                          )}

                          <div>
                            <p className="font-semibold text-slate-800">
                              {patient.name}
                            </p>
                            <p className="text-xs text-slate-400">
                              ID: {patient._id.slice(-8)}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        <span className="flex items-center gap-2">
                          <Mail size={15} className="text-slate-400" />
                          {patient.email}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        <span className="flex items-center gap-2">
                          <CalendarDays
                            size={15}
                            className="text-slate-400"
                          />
                          {new Date(patient.createdAt).toLocaleDateString()}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        {patient.isVerified ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                            <CheckCircle2 size={14} />
                            Verified
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                            <XCircle size={14} />
                            Not Verified
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-4">
                        {patient.isActive ? (
                          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                            Active
                          </span>
                        ) : (
                          <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
                            Suspended
                          </span>
                        )}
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
                  className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm disabled:opacity-40"
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>

                <button
                  onClick={() => setPage((current) => current + 1)}
                  disabled={page === totalPages}
                  className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm disabled:opacity-40"
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}