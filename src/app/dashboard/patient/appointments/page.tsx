"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  Clock,
  HeartPulse,
  Search,
  Video,
  MapPin,
} from "lucide-react";
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";

const API_URL = "http://localhost:5000/api";

interface Appointment {
  _id: string;
  appointmentDate: string;
  timeSlot: string;
  status: string;
  paymentStatus: string;
  consultationType: string;
  consultationFee: number;
  doctor?: {
    name?: string;
    specialty?: string;
    profileImage?: string;
  };
}

type FilterType = "All" | "Upcoming" | "Completed" | "Cancelled";

export default function PatientAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filter, setFilter] = useState<FilterType>("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await fetch(`${API_URL}/appointments/my`, {
          credentials: "include",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load appointments.");
        }

        setAppointments(data.appointments || []);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  const filteredAppointments = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return appointments
      .filter((appointment) => {
        const appointmentDate = new Date(appointment.appointmentDate);
        const isUpcoming =
          appointmentDate >= today &&
          ["Pending", "Confirmed", "In-Progress"].includes(
            appointment.status
          );

        if (filter === "Upcoming" && !isUpcoming) return false;
        if (filter === "Completed" && appointment.status !== "Completed")
          return false;
        if (filter === "Cancelled" && appointment.status !== "Cancelled")
          return false;

        const doctorName = appointment.doctor?.name || "";
        const specialty = appointment.doctor?.specialty || "";

        return `${doctorName} ${specialty}`
          .toLowerCase()
          .includes(search.toLowerCase());
      })
      .sort(
        (a, b) =>
          new Date(b.appointmentDate).getTime() -
          new Date(a.appointmentDate).getTime()
      );
  }, [appointments, filter, search]);

  const statusStyles: Record<string, string> = {
    Pending: "bg-amber-50 text-amber-700",
    Confirmed: "bg-blue-50 text-blue-700",
    "In-Progress": "bg-purple-50 text-purple-700",
    Completed: "bg-green-50 text-green-700",
    Cancelled: "bg-red-50 text-red-700",
  };

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-US", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const filters: FilterType[] = [
    "All",
    "Upcoming",
    "Completed",
    "Cancelled",
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      <DashboardSidebar role="patient" />

      <main className="min-w-0 flex-1 px-5 py-8 md:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div>
            <p className="text-sm font-semibold text-teal-600">
              Patient Dashboard
            </p>

            <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
              My Appointments
            </h1>

            <p className="mt-2 text-slate-500">
              View and manage your medical consultations.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <SummaryCard
              label="Total Appointments"
              value={appointments.length}
            />
            <SummaryCard
              label="Upcoming"
              value={
                appointments.filter(
                  (appointment) =>
                    ["Pending", "Confirmed", "In-Progress"].includes(
                      appointment.status
                    ) &&
                    new Date(appointment.appointmentDate) >=
                      new Date(new Date().setHours(0, 0, 0, 0))
                ).length
              }
            />
            <SummaryCard
              label="Completed"
              value={
                appointments.filter(
                  (appointment) => appointment.status === "Completed"
                ).length
              }
            />
          </div>

          <section className="mt-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Appointment Records
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Browse your consultation history.
                </p>
              </div>

              <div className="relative w-full lg:max-w-xs">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search doctor or specialty"
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-teal-500"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {filters.map((item) => (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    filter === item
                      ? "bg-teal-600 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-teal-50 hover:text-teal-700"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="py-20 text-center text-slate-500">
                Loading your appointments...
              </div>
            ) : error ? (
              <div className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-600">
                {error}
              </div>
            ) : filteredAppointments.length === 0 ? (
              <div className="py-20 text-center">
                <CalendarDays
                  size={44}
                  className="mx-auto text-slate-300"
                />
                <h3 className="mt-4 font-bold text-slate-800">
                  No appointments found
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Your appointments matching this filter will appear here.
                </p>
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {filteredAppointments.map((appointment) => (
                  <article
                    key={appointment._id}
                    className="rounded-xl border border-slate-100 p-5 transition hover:border-teal-200"
                  >
                    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-teal-50 text-teal-600">
                          {appointment.doctor?.profileImage ? (
                            <img
                              src={appointment.doctor.profileImage}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <HeartPulse size={24} />
                          )}
                        </div>

                        <div>
                          <h3 className="font-bold text-slate-900">
                            {appointment.doctor?.name || "Specialist"}
                          </h3>

                          <p className="mt-1 text-sm text-slate-500">
                            {appointment.doctor?.specialty || "Medical consultation"}
                          </p>

                          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
                            <span className="flex items-center gap-1">
                              <CalendarDays size={14} />
                              {formatDate(appointment.appointmentDate)}
                            </span>

                            <span className="flex items-center gap-1">
                              <Clock size={14} />
                              {appointment.timeSlot}
                            </span>

                            <span className="flex items-center gap-1">
                              {appointment.consultationType === "Online" ? (
                                <Video size={14} />
                              ) : (
                                <MapPin size={14} />
                              )}
                              {appointment.consultationType}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 md:flex-col md:items-end">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            statusStyles[appointment.status] ||
                            "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {appointment.status}
                        </span>

                        <div className="text-left md:text-right">
                          <p className="font-bold text-slate-900">
                            ৳{appointment.consultationFee?.toLocaleString()}
                          </p>
                          <p
                            className={`mt-1 text-xs font-medium ${
                              appointment.paymentStatus === "Paid"
                                ? "text-green-600"
                                : "text-amber-600"
                            }`}
                          >
                            {appointment.paymentStatus}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

function SummaryCard({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <h3 className="mt-3 text-3xl font-extrabold text-slate-900">
        {value}
      </h3>
    </div>
  );
}