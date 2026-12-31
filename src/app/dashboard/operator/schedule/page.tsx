
"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  Search,
  Loader2,
  UserRound,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";

const API_URL = "http://localhost:5000/api";

interface Patient {
  _id: string;
  name: string;
  email: string;
}

interface Appointment {
  _id: string;
  patient: Patient;
  appointmentDate: string;
  timeSlot: string;
  consultationType: string;
  consultationFee: number;
  status: string;
  paymentStatus: string;
  attendanceStatus: string;
}

const statuses = [
  "All",
  "Pending",
  "Confirmed",
  "In-Progress",
  "Completed",
  "Cancelled",
];

export default function OperatorSchedulePage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [updating, setUpdating] = useState<string | null>(null);

  const fetchAppointments = async () => {
    try {
      const response = await fetch(
        `${API_URL}/appointments/operator/patients`,
        { credentials: "include" }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load appointments.");
      }

      setAppointments(data.appointments || []);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const updateStatus = async (id: string, status: string) => {
    setUpdating(id);

    try {
      const response = await fetch(
        `${API_URL}/appointments/operator/${id}/status`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update status.");
      }

      toast.success("Appointment status updated.");
      await fetchAppointments();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Update failed."
      );
    } finally {
      setUpdating(null);
    }
  };

  const updateAttendance = async (
    id: string,
    attendanceStatus: string
  ) => {
    setUpdating(id);

    try {
      const response = await fetch(
        `${API_URL}/appointments/operator/${id}/attendance`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ attendanceStatus }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update attendance.");
      }

      toast.success("Attendance updated.");
      await fetchAppointments();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Update failed."
      );
    } finally {
      setUpdating(null);
    }
  };

  const filteredAppointments = appointments.filter((appointment) => {
    const matchesStatus =
      filter === "All" || appointment.status === filter;

    const matchesSearch = `${appointment.patient?.name || ""} ${
      appointment.patient?.email || ""
    }`
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  const counts = {
    total: appointments.length,
    pending: appointments.filter((a) => a.status === "Pending").length,
    confirmed: appointments.filter((a) => a.status === "Confirmed").length,
    completed: appointments.filter((a) => a.status === "Completed").length,
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#071226]">
      <DashboardSidebar role="operator" />

      <main className="min-h-screen px-4 py-8 md:ml-64 md:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Appointment Schedule
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Manage consultations, appointment status and attendance.
            </p>
          </div>

          {/* Statistics */}
          <div className="mb-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { label: "Total Appointments", value: counts.total },
              { label: "Pending", value: counts.pending },
              { label: "Confirmed", value: counts.confirmed },
              { label: "Completed", value: counts.completed },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0b1930]"
              >
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {item.label}
                </p>
                <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Search */}
          <div className="mb-5 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 dark:border-slate-800 dark:bg-[#0b1930]">
            <Search size={18} className="text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search patient name or email..."
              className="w-full bg-transparent py-3 text-sm text-slate-900 outline-none dark:text-white"
            />
          </div>

          {/* Filters */}
          <div className="mb-6 flex flex-wrap gap-2">
            {statuses.map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  filter === status
                    ? "bg-blue-600 text-white"
                    : "bg-white text-slate-600 hover:bg-slate-100 dark:bg-[#0b1930] dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {/* Appointment List */}
          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="animate-spin text-blue-600" size={32} />
            </div>
          ) : filteredAppointments.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center dark:border-slate-800 dark:bg-[#0b1930]">
              <CalendarDays
                size={40}
                className="mx-auto mb-3 text-slate-400"
              />
              <h3 className="font-semibold text-slate-800 dark:text-white">
                No appointments found
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Appointments will appear here when patients book consultations.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredAppointments.map((appointment) => (
                <div
                  key={appointment._id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0b1930]"
                >
                  <div className="flex flex-col justify-between gap-4 lg:flex-row">
                    <div className="flex gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-500/10">
                        <UserRound size={22} />
                      </div>

                      <div>
                        <h3 className="font-semibold text-slate-900 dark:text-white">
                          {appointment.patient?.name || "Unknown patient"}
                        </h3>
                        <p className="text-sm text-slate-500">
                          {appointment.patient?.email}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500">
                          <span className="flex items-center gap-1">
                            <CalendarDays size={15} />
                            {new Date(
                              appointment.appointmentDate
                            ).toLocaleDateString()}
                          </span>

                          <span className="flex items-center gap-1">
                            <Clock size={15} />
                            {appointment.timeSlot}
                          </span>
                        </div>

                        <p className="mt-2 text-sm text-slate-500">
                          {appointment.consultationType} · Fee: ৳
                          {appointment.consultationFee} · Payment:{" "}
                          {appointment.paymentStatus}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 lg:min-w-52">
                      <span className="rounded-full bg-blue-50 px-3 py-2 text-center text-xs font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
                        {appointment.status}
                      </span>

                      <span className="rounded-full bg-slate-100 px-3 py-2 text-center text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        Attendance: {appointment.attendanceStatus || "Not Marked"}
                      </span>

                      {appointment.status === "Pending" && (
                        <button
                          disabled={updating === appointment._id}
                          onClick={() =>
                            updateStatus(appointment._id, "Confirmed")
                          }
                          className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
                        >
                          {updating === appointment._id ? "Updating..." : "Confirm"}
                        </button>
                      )}

                      {appointment.status === "Confirmed" && (
                        <button
                          disabled={updating === appointment._id}
                          onClick={() =>
                            updateStatus(appointment._id, "In-Progress")
                          }
                          className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
                        >
                          Start Consultation
                        </button>
                      )}

                      {appointment.status === "In-Progress" && (
                        <button
                          disabled={updating === appointment._id}
                          onClick={() =>
                            updateStatus(appointment._id, "Completed")
                          }
                          className="rounded-lg bg-green-600 px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
                        >
                          Complete Consultation
                        </button>
                      )}

                      {["Confirmed", "In-Progress", "Completed"].includes(
                        appointment.status
                      ) && (
                        <div className="flex gap-2">
                          <button
                            disabled={updating === appointment._id}
                            onClick={() =>
                              updateAttendance(
                                appointment._id,
                                "Attended"
                              )
                            }
                            title="Mark as attended"
                            className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-green-50 px-2 py-2 text-xs font-medium text-green-700 disabled:opacity-50 dark:bg-green-500/10 dark:text-green-400"
                          >
                            <CheckCircle size={15} />
                            Attended
                          </button>

                          {appointment.status !== "Completed" && (
                            <button
                              disabled={updating === appointment._id}
                              onClick={() =>
                                updateAttendance(
                                  appointment._id,
                                  "No Show"
                                )
                              }
                              title="Mark as no show"
                              className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-red-50 px-2 py-2 text-xs font-medium text-red-700 disabled:opacity-50 dark:bg-red-500/10 dark:text-red-400"
                            >
                              <XCircle size={15} />
                              No Show
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
