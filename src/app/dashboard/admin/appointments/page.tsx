"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  Search,
  Loader2,
  ChevronLeft,
  ChevronRight,
  UserRound,
  Stethoscope,
} from "lucide-react";
import { toast } from "sonner";
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";
import { useAuth } from "@/context/AuthContext";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface Appointment {
  _id: string;
  appointmentDate: string;
  timeSlot: string;
  status: string;
  paymentStatus: string;
  consultationType: string;
  consultationFee: number;
  patient?: {
    name: string;
    email: string;
  };
  doctor?: {
    name: string;
    specialty: string;
  };
}

export default function AdminAppointmentsPage() {
  const { user, loading: authLoading } = useAuth();

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("all");
  const [paymentStatus, setPaymentStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (authLoading || user?.role !== "Admin") return;

    const fetchAppointments = async () => {
      try {
        setLoading(true);

        const params = new URLSearchParams({
          page: String(page),
          limit: "10",
        });

        if (status !== "all") params.append("status", status);
        if (paymentStatus !== "all") {
          params.append("paymentStatus", paymentStatus);
        }

        const response = await fetch(
          `${API_URL}/admin/appointments?${params.toString()}`,
          { credentials: "include" }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load appointments.");
        }

        setAppointments(data.appointments || []);
        setTotal(data.pagination?.total || 0);
        setTotalPages(data.pagination?.totalPages || 1);
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Failed to load appointments."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [authLoading, user, status, paymentStatus, page]);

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

  const statusStyle = (value: string) => {
    const styles: Record<string, string> = {
      Pending: "bg-amber-50 text-amber-700",
      Confirmed: "bg-blue-50 text-blue-700",
      "In-Progress": "bg-purple-50 text-purple-700",
      Completed: "bg-emerald-50 text-emerald-700",
      Cancelled: "bg-red-50 text-red-700",
      Paid: "bg-emerald-50 text-emerald-700",
      Unpaid: "bg-amber-50 text-amber-700",
      Refunded: "bg-slate-100 text-slate-700",
    };

    return styles[value] || "bg-slate-100 text-slate-600";
  };

  return (
    <div className="min-h-screen bg-[#f0faf8]">
      <DashboardSidebar role="admin" />

      <main className="ml-64 min-h-screen p-8">
        <div className="mb-8">
          <p className="text-sm font-semibold text-teal-600">
            ADMIN MANAGEMENT
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Appointment Management
          </h1>
          <p className="mt-2 text-slate-500">
            Monitor patient bookings and appointment records.
          </p>
        </div>

        <div className="mb-6 rounded-2xl border border-teal-100 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
              <CalendarDays size={22} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total Appointments</p>
              <p className="text-2xl font-bold text-slate-900">{total}</p>
            </div>
          </div>
        </div>

        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-teal-100 bg-white p-5 md:flex-row">
          <select
            value={status}
            onChange={(event) => {
              setStatus(event.target.value);
              setPage(1);
            }}
            className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-teal-500"
          >
            <option value="all">All Appointment Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="In-Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>

          <select
            value={paymentStatus}
            onChange={(event) => {
              setPaymentStatus(event.target.value);
              setPage(1);
            }}
            className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-teal-500"
          >
            <option value="all">All Payment Statuses</option>
            <option value="Paid">Paid</option>
            <option value="Unpaid">Unpaid</option>
            <option value="Refunded">Refunded</option>
          </select>
        </div>

        <div className="overflow-hidden rounded-2xl border border-teal-100 bg-white">
          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-teal-600" />
            </div>
          ) : appointments.length === 0 ? (
            <div className="py-20 text-center">
              <CalendarDays
                className="mx-auto mb-3 text-slate-300"
                size={40}
              />
              <p className="font-semibold text-slate-700">
                No appointments found
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try changing the filters.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-teal-50 text-slate-600">
                  <tr>
                    <th className="px-5 py-4">Patient</th>
                    <th className="px-5 py-4">Doctor</th>
                    <th className="px-5 py-4">Date & Time</th>
                    <th className="px-5 py-4">Consultation</th>
                    <th className="px-5 py-4">Fee</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Payment</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {appointments.map((appointment) => (
                    <tr key={appointment._id} className="hover:bg-slate-50">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <UserRound size={17} className="text-teal-600" />
                          <div>
                            <p className="font-semibold text-slate-800">
                              {appointment.patient?.name || "Unknown"}
                            </p>
                            <p className="text-xs text-slate-400">
                              {appointment.patient?.email || "No email"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <Stethoscope size={17} className="text-teal-600" />
                          <div>
                            <p className="font-semibold text-slate-800">
                              {appointment.doctor?.name || "Unknown"}
                            </p>
                            <p className="text-xs text-slate-400">
                              {appointment.doctor?.specialty || "N/A"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        <p>
                          {new Date(
                            appointment.appointmentDate
                          ).toLocaleDateString()}
                        </p>
                        <p className="text-xs text-slate-400">
                          {appointment.timeSlot}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {appointment.consultationType}
                      </td>

                      <td className="px-5 py-4 font-semibold text-slate-700">
                        ৳{appointment.consultationFee}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(
                            appointment.status
                          )}`}
                        >
                          {appointment.status}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(
                            appointment.paymentStatus
                          )}`}
                        >
                          {appointment.paymentStatus}
                        </span>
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