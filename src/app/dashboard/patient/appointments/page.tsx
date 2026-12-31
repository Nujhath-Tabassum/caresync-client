
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  Clock,
  HeartPulse,
  Search,
  Video,
  MapPin,
  RefreshCw,
  XCircle,
  AlertTriangle,
  CreditCard,
} from "lucide-react";
import { toast } from "sonner";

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
  doctor?: {
    name?: string;
    specialty?: string;
    profileImage?: string;
  };
}

type FilterType = "All" | "Upcoming" | "Completed" | "Cancelled";

const statusStyles: Record<string, string> = {
  Pending: "bg-amber-50 text-amber-700",
  Confirmed: "bg-blue-50 text-blue-700",
  "In-Progress": "bg-purple-50 text-purple-700",
  Completed: "bg-green-50 text-green-700",
  Cancelled: "bg-red-50 text-red-700",
};

const activeStatuses = ["Pending", "Confirmed", "In-Progress"];

function getDateOnly(date: string) {
  return date.slice(0, 10);
}

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function isUpcoming(appointment: Appointment) {
  return (
    getDateOnly(appointment.appointmentDate) >= getTodayDate() &&
    activeStatuses.includes(appointment.status)
  );
}

function formatDate(date: string) {
  return new Date(`${getDateOnly(date)}T00:00:00`).toLocaleDateString(
    "en-US",
    {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );
}

export default function PatientAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filter, setFilter] = useState<FilterType>("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [payingId, setPayingId] = useState<string | null>(null);

  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<
    string | null
  >(null);

  const fetchAppointments = async (showLoading = true) => {
    try {
      if (showLoading) {
        setLoading(true);
      }

      setError("");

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
      if (showLoading) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const filteredAppointments = useMemo(() => {
    return appointments
      .filter((appointment) => {
        if (filter === "Upcoming" && !isUpcoming(appointment)) {
          return false;
        }

        if (
          filter === "Completed" &&
          appointment.status !== "Completed"
        ) {
          return false;
        }

        if (
          filter === "Cancelled" &&
          appointment.status !== "Cancelled"
        ) {
          return false;
        }

        const doctorName = appointment.doctor?.name || "";
        const specialty = appointment.doctor?.specialty || "";

        return `${doctorName} ${specialty}`
          .toLowerCase()
          .includes(search.toLowerCase());
      })
      .sort(
        (a, b) =>
          new Date(a.appointmentDate).getTime() -
          new Date(b.appointmentDate).getTime()
      );
  }, [appointments, filter, search]);

  const upcomingCount = appointments.filter(isUpcoming).length;

  const completedCount = appointments.filter(
    (appointment) => appointment.status === "Completed"
  ).length;

  const handleCancel = (appointmentId: string) => {
    setSelectedAppointmentId(appointmentId);
    setShowCancelModal(true);
  };

  const confirmCancellation = async () => {
    if (!selectedAppointmentId) return;

    try {
      setCancellingId(selectedAppointmentId);

      const response = await fetch(
        `${API_URL}/appointments/${selectedAppointmentId}/cancel`,
        {
          method: "PATCH",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to cancel appointment.");
      }

      toast.success("Appointment cancelled successfully!");

      setShowCancelModal(false);
      setSelectedAppointmentId(null);

      await fetchAppointments(false);
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Failed to cancel appointment."
      );
    } finally {
      setCancellingId(null);
    }
  };

  const closeCancelModal = () => {
    if (cancellingId) return;

    setShowCancelModal(false);
    setSelectedAppointmentId(null);
  };

  const handlePayment = async (appointmentId: string) => {
    try {
      setPayingId(appointmentId);

      const response = await fetch(
        `${API_URL}/payments/create-checkout-session`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ appointmentId }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to start payment.");
      }

      if (!data.checkoutUrl) {
        throw new Error("Checkout URL was not returned.");
      }

      window.location.assign(data.checkoutUrl);
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Payment could not be started."
      );

      setPayingId(null);
    }
  };

  const filters: FilterType[] = [
    "All",
    "Upcoming",
    "Completed",
    "Cancelled",
  ];

  return (
    <main className="min-h-screen w-full min-w-0 bg-slate-50 px-5 py-8 md:px-8 lg:px-10 dark:bg-[#071226]">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-teal-600">
              Patient Dashboard
            </p>

            <h1 className="mt-1 text-3xl font-extrabold text-slate-900 dark:text-white">
              My Appointments
            </h1>

            <p className="mt-2 text-slate-500 dark:text-slate-400">
              View and manage your medical consultations.
            </p>
          </div>

          <button
            onClick={() => fetchAppointments()}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-teal-500 hover:text-teal-600 disabled:opacity-50 dark:border-slate-700 dark:bg-[#0b1930] dark:text-slate-200"
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <SummaryCard
            label="Total Appointments"
            value={appointments.length}
          />

          <SummaryCard label="Upcoming" value={upcomingCount} />

          <SummaryCard label="Completed" value={completedCount} />
        </div>

        <section className="mt-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0b1930]">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Appointment Records
              </h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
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
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-800 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-[#071226] dark:text-white"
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
                    : "bg-slate-100 text-slate-600 hover:bg-teal-50 hover:text-teal-700 dark:bg-slate-800 dark:text-slate-300"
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

              <button
                onClick={() => fetchAppointments()}
                className="ml-3 font-semibold underline"
              >
                Try again
              </button>
            </div>
          ) : filteredAppointments.length === 0 ? (
            <div className="py-20 text-center">
              <CalendarDays
                size={44}
                className="mx-auto text-slate-300"
              />

              <h3 className="mt-4 font-bold text-slate-800 dark:text-white">
                No appointments found
              </h3>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Your appointments matching this filter will appear here.
              </p>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {filteredAppointments.map((appointment) => (
                <article
                  key={appointment._id}
                  className="rounded-xl border border-slate-100 p-5 transition hover:border-teal-200 dark:border-slate-700"
                >
                  <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-teal-50 text-teal-600">
                        {appointment.doctor?.profileImage ? (
                          <img
                            src={appointment.doctor.profileImage}
                            alt="Doctor"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <HeartPulse size={24} />
                        )}
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-bold text-slate-900 dark:text-white">
                          {appointment.doctor?.name || "Specialist"}
                        </h3>

                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                          {appointment.doctor?.specialty ||
                            "Medical consultation"}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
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
                        <p className="font-bold text-slate-900 dark:text-white">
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

                      {appointment.status === "Pending" && (
                        <button
                          onClick={() => handleCancel(appointment._id)}
                          disabled={cancellingId === appointment._id}
                          className="flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                        >
                          <XCircle size={15} />
                          Cancel Appointment
                        </button>
                      )}

                      {["Confirmed", "In-Progress"].includes(
                        appointment.status
                      ) &&
                        appointment.paymentStatus !== "Paid" && (
                          <button
                            onClick={() => handlePayment(appointment._id)}
                            disabled={payingId === appointment._id}
                            className="flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <CreditCard size={15} />
                            {payingId === appointment._id
                              ? "Redirecting..."
                              : "Pay Now"}
                          </button>
                        )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      {showCancelModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={closeCancelModal}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="cancel-title"
            aria-describedby="cancel-description"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-[#0b1930]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-red-100 dark:bg-red-500/10">
              <AlertTriangle className="h-7 w-7 text-red-600 dark:text-red-400" />
            </div>

            <h2
              id="cancel-title"
              className="text-center text-xl font-bold text-slate-900 dark:text-white"
            >
              Cancel Appointment?
            </h2>

            <p
              id="cancel-description"
              className="mt-3 text-center text-sm leading-6 text-slate-600 dark:text-slate-400"
            >
              Are you sure you want to cancel this appointment?
              This action cannot be undone.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={closeCancelModal}
                disabled={cancellingId !== null}
                className="flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Keep Appointment
              </button>

              <button
                type="button"
                onClick={confirmCancellation}
                disabled={cancellingId !== null}
                className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {cancellingId !== null
                  ? "Cancelling..."
                  : "Yes, Cancel"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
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
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0b1930]">
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
        {label}
      </p>

      <h3 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white">
        {value}
      </h3>
    </div>
  );
}