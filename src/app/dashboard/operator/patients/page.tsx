"use client";

import { useEffect, useState } from "react";
import {
  Users,
  Search,
  CalendarDays,
  Clock,
  Loader2,
  Mail,
  Video,
  MapPin,
  ClipboardList,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface Patient {
  _id: string;
  name: string;
  email: string;
  profileImage?: string;
}

interface Appointment {
  _id: string;
  patient: Patient;
  appointmentDate: string;
  timeSlot: string;
  consultationType: "Online" | "In-Person";
  consultationFee: number;
  status: string;
  paymentStatus: string;
}

export default function OperatorPatientsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchPatients = async () => {
    try {
      const response = await fetch(
        `${API_URL}/appointments/operator/patients`,
        {
          credentials: "include",
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load patients.");
      }

      setAppointments(data.appointments || []);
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

  useEffect(() => {
    fetchPatients();
  }, []);

  // Confirm or reject an appointment
  const handleAppointmentStatus = async (
    appointmentId: string,
    status: "Confirmed" | "Cancelled"
  ) => {
    if (updatingId) return;

    try {
      setUpdatingId(appointmentId);

      const response = await fetch(
        `${API_URL}/appointments/operator/${appointmentId}/status`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to update appointment status."
        );
      }

      setAppointments((previousAppointments) =>
        previousAppointments.map((appointment) =>
          appointment._id === appointmentId
            ? { ...appointment, status }
            : appointment
        )
      );

      toast.success(
        status === "Confirmed"
          ? "Appointment confirmed successfully!"
          : "Appointment rejected successfully."
      );
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredAppointments = appointments.filter((appointment) => {
    const patientName = appointment.patient?.name || "";
    const patientEmail = appointment.patient?.email || "";

    const matchesSearch =
      patientName.toLowerCase().includes(search.toLowerCase()) ||
      patientEmail.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || appointment.status === filter;

    return matchesSearch && matchesFilter;
  });

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400";
      case "Pending":
        return "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400";
      case "Completed":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400";
      case "Cancelled":
        return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";
      case "In-Progress":
        return "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400";
      default:
        return "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300";
    }
  };

  const totalPatients = new Set(
    appointments
      .map((appointment) => appointment.patient?._id)
      .filter(Boolean)
  ).size;

  const pendingAppointments = appointments.filter(
    (appointment) => appointment.status === "Pending"
  ).length;

  const completedAppointments = appointments.filter(
    (appointment) => appointment.status === "Completed"
  ).length;

  return (
    <div className="min-h-screen bg-[#f0faf8] dark:bg-[#071226]">
      <DashboardSidebar role="operator" />

      <main className="min-h-screen px-4 py-8 pt-24 md:ml-64 md:px-8 md:pt-10">
        <div className="mx-auto max-w-7xl">

          {/* Header */}
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-teal-600 dark:text-teal-400">
              Operator Dashboard
            </p>

            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              My Patients
            </h1>

            <p className="mt-2 text-slate-500 dark:text-slate-400">
              View patients, manage appointment requests, and track consultations.
            </p>
          </div>

          {/* Statistics */}
          <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0b1930]">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Total Patients
                </p>
                <Users className="text-teal-600 dark:text-teal-400" size={22} />
              </div>

              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                {totalPatients}
              </h2>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0b1930]">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Pending Appointments
                </p>
                <ClipboardList className="text-amber-500" size={22} />
              </div>

              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                {pendingAppointments}
              </h2>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0b1930]">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Completed Appointments
                </p>
                <CalendarDays className="text-green-600" size={22} />
              </div>

              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                {completedAppointments}
              </h2>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search patients by name or email..."
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-slate-900 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:border-slate-700 dark:bg-[#0b1930] dark:text-white dark:focus:ring-teal-900/40"
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-teal-500 dark:border-slate-700 dark:bg-[#0b1930] dark:text-white"
            >
              <option value="All">All Appointments</option>
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="In-Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          {/* Patient List */}
          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2
                size={35}
                className="animate-spin text-teal-600"
              />
            </div>
          ) : filteredAppointments.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center dark:border-slate-700 dark:bg-[#0b1930]">
              <Users
                size={42}
                className="mx-auto mb-3 text-slate-400"
              />

              <h3 className="font-semibold text-slate-900 dark:text-white">
                No patients found
              </h3>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Patient appointments will appear here when someone books a consultation.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {filteredAppointments.map((appointment) => (
                <div
                  key={appointment._id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-[#0b1930]"
                >
                  {/* Patient Information */}
                  <div className="mb-5 flex items-center gap-4">
                    {appointment.patient?.profileImage ? (
                      <img
                        src={appointment.patient.profileImage}
                        alt={appointment.patient.name}
                        className="h-14 w-14 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-100 text-xl font-bold text-teal-700 dark:bg-teal-900/40 dark:text-teal-400">
                        {appointment.patient?.name?.charAt(0).toUpperCase() || "P"}
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-slate-900 dark:text-white">
                        {appointment.patient?.name || "Unknown Patient"}
                      </h3>

                      <p className="mt-1 flex items-center gap-2 truncate text-sm text-slate-500 dark:text-slate-400">
                        <Mail size={14} />
                        {appointment.patient?.email || "No email available"}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                        appointment.status
                      )}`}
                    >
                      {appointment.status}
                    </span>
                  </div>

                  {/* Appointment Details */}
                  <div className="space-y-3 border-t border-slate-200 pt-4 text-sm dark:border-slate-700">

                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                        <CalendarDays size={16} />
                        Date
                      </span>

                      <span className="font-medium text-slate-900 dark:text-white">
                        {new Date(
                          appointment.appointmentDate
                        ).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                        <Clock size={16} />
                        Time
                      </span>

                      <span className="font-medium text-slate-900 dark:text-white">
                        {appointment.timeSlot}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                        {appointment.consultationType === "Online" ? (
                          <Video size={16} />
                        ) : (
                          <MapPin size={16} />
                        )}
                        Consultation
                      </span>

                      <span className="font-medium text-slate-900 dark:text-white">
                        {appointment.consultationType}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 dark:text-slate-400">
                        Consultation Fee
                      </span>

                      <span className="font-semibold text-slate-900 dark:text-white">
                        ৳{appointment.consultationFee}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 dark:text-slate-400">
                        Payment
                      </span>

                      <span className="font-medium text-slate-900 dark:text-white">
                        {appointment.paymentStatus}
                      </span>
                    </div>
                  </div>

                  {/* Appointment Approval Actions */}
                  {appointment.status === "Pending" && (
                    <div className="mt-5 flex gap-3 border-t border-slate-200 pt-5 dark:border-slate-700">
                      <button
                        type="button"
                        onClick={() =>
                          handleAppointmentStatus(
                            appointment._id,
                            "Confirmed"
                          )
                        }
                        disabled={updatingId !== null}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {updatingId === appointment._id ? (
                          <Loader2 size={17} className="animate-spin" />
                        ) : (
                          <CheckCircle2 size={17} />
                        )}
                        Confirm
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleAppointmentStatus(
                            appointment._id,
                            "Cancelled"
                          )
                        }
                        disabled={updatingId !== null}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-900/40 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40"
                      >
                        {updatingId === appointment._id ? (
                          <Loader2 size={17} className="animate-spin" />
                        ) : (
                          <XCircle size={17} />
                        )}
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}