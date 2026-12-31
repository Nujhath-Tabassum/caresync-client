"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  CreditCard,
  Search,
  ArrowRight,
  HeartPulse,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface Appointment {
  _id: string;
  appointmentDate: string;
  timeSlot: string;
  status: "Pending" | "Confirmed" | "In-Progress" | "Completed" | "Cancelled";
  paymentStatus: "Unpaid" | "Paid" | "Refunded";
  consultationType: "Online" | "In-Person";
  consultationFee: number;
  doctor?: {
    name?: string;
    specialty?: string;
    profileImage?: string;
  };
}

export default function PatientDashboard() {
  const { user, loading: authLoading } = useAuth();

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (authLoading) return;

    if (!user || user.role !== "User") {
      setLoading(false);
      return;
    }

    const fetchAppointments = async () => {
      try {
        setLoading(true);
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
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [authLoading, user]);

  const upcomingAppointments = appointments.filter(
    (appointment) =>
      ["Pending", "Confirmed", "In-Progress"].includes(appointment.status) &&
      new Date(appointment.appointmentDate) >=
        new Date(new Date().setHours(0, 0, 0, 0))
  );

  const completedAppointments = appointments.filter(
    (appointment) => appointment.status === "Completed"
  );

  const paidAppointments = appointments.filter(
    (appointment) => appointment.paymentStatus === "Paid"
  );

  const totalPaid = paidAppointments.reduce(
    (total, appointment) => total + (appointment.consultationFee || 0),
    0
  );

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const statusStyles: Record<string, string> = {
    Pending: "bg-amber-50 text-amber-700",
    Confirmed: "bg-blue-50 text-blue-700",
    "In-Progress": "bg-purple-50 text-purple-700",
    Completed: "bg-green-50 text-green-700",
    Cancelled: "bg-red-50 text-red-700",
  };

  return (
    <div className="min-h-screen bg-slate-50 px-5 py-8 md:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-teal-600">
              Patient Dashboard
            </p>

            <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
              Welcome back, {user?.name?.split(" ")[0] || "Patient"}!
            </h1>

            <p className="mt-2 text-slate-500">
              Manage your appointments and healthcare activities.
            </p>
          </div>

          <Link
            href="/doctors"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 font-semibold text-white transition hover:bg-teal-700"
          >
            <Search size={18} />
            Find a Doctor
          </Link>
        </div>

        {/* Statistics */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Appointments"
            value={appointments.length}
            icon={<CalendarDays size={22} />}
            description="All your bookings"
          />

          <StatCard
            title="Upcoming"
            value={upcomingAppointments.length}
            icon={<Clock size={22} />}
            description="Scheduled consultations"
          />

          <StatCard
            title="Completed"
            value={completedAppointments.length}
            icon={<CheckCircle2 size={22} />}
            description="Finished consultations"
          />

          <StatCard
            title="Total Paid"
            value={`৳${totalPaid.toLocaleString()}`}
            icon={<CreditCard size={22} />}
            description="Recorded paid appointments"
          />
        </div>

        {/* Main Content */}
        <div className="mt-8 grid gap-6 xl:grid-cols-3">
          {/* Recent Appointments */}
          <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm xl:col-span-2">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Recent Appointments
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Your latest consultation bookings.
                </p>
              </div>

              <Link
                href="/dashboard/patient/appointments"
                className="inline-flex items-center gap-1 text-sm font-semibold text-teal-600 hover:text-teal-700"
              >
                View All <ArrowRight size={16} />
              </Link>
            </div>

            {authLoading || loading ? (
              <div className="py-16 text-center text-slate-500">
                Loading appointments...
              </div>
            ) : error ? (
              <div className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-600">
                {error}
              </div>
            ) : !user ? (
              <div className="py-16 text-center text-slate-500">
                Please log in to view your appointments.
              </div>
            ) : appointments.length === 0 ? (
              <div className="py-16 text-center">
                <CalendarDays
                  size={40}
                  className="mx-auto text-slate-300"
                />

                <h3 className="mt-4 font-bold text-slate-800">
                  No appointments yet
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Find a specialist and book your first consultation.
                </p>

                <Link
                  href="/doctors"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700"
                >
                  Find Specialists <ArrowRight size={16} />
                </Link>
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {[...appointments]
                  .sort(
                    (a, b) =>
                      new Date(b.appointmentDate).getTime() -
                      new Date(a.appointmentDate).getTime()
                  )
                  .slice(0, 5)
                  .map((appointment) => (
                    <div
                      key={appointment._id}
                      className="flex flex-col justify-between gap-4 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                          <HeartPulse size={22} />
                        </div>

                        <div>
                          <h3 className="font-bold text-slate-800">
                            {appointment.doctor?.name || "Specialist"}
                          </h3>

                          <p className="text-sm text-slate-500">
                            {appointment.doctor?.specialty || "Consultation"}
                          </p>

                          <p className="mt-1 text-xs text-slate-400">
                            {formatDate(appointment.appointmentDate)} ·{" "}
                            {appointment.timeSlot}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            statusStyles[appointment.status] ||
                            "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {appointment.status}
                        </span>

                        <span className="text-sm font-bold text-slate-800">
                          ৳{appointment.consultationFee?.toLocaleString() ?? 0}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </section>

          {/* Healthcare Banner */}
          <section className="rounded-2xl bg-gradient-to-br from-teal-600 to-cyan-700 p-6 text-white shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
              <HeartPulse size={27} />
            </div>

            <h2 className="mt-6 text-2xl font-bold">
              Take care of your health.
            </h2>

            <p className="mt-3 text-sm leading-6 text-teal-50">
              Find verified specialists, explore consultation options and
              manage your healthcare appointments with CareSync.
            </p>

            <Link
              href="/doctors"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-teal-700 transition hover:bg-teal-50"
            >
              Explore Specialists <ArrowRight size={17} />
            </Link>
          </section>
        </div>

        {/* Quick Access */}
        <section className="mt-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">Quick Access</h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <QuickLink
              title="Find Specialists"
              description="Explore verified medical specialists."
              href="/doctors"
              icon={<Search size={21} />}
            />

            <QuickLink
              title="My Appointments"
              description="Review your consultation bookings."
              href="/dashboard/patient/appointments"
              icon={<CalendarDays size={21} />}
            />

            <QuickLink
              title="Payment History"
              description="Review your recorded transactions."
              href="/dashboard/patient/payments"
              icon={<CreditCard size={21} />}
            />
          </div>
        </section>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
  description,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>

        <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
          {icon}
        </div>
      </div>

      <h3 className="mt-4 text-3xl font-extrabold text-slate-900">{value}</h3>

      <p className="mt-1 text-xs text-slate-400">{description}</p>
    </div>
  );
}

function QuickLink({
  title,
  description,
  href,
  icon,
}: {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-4 rounded-xl border border-slate-100 p-4 transition hover:border-teal-200 hover:bg-teal-50/50"
    >
      <div className="rounded-xl bg-teal-50 p-3 text-teal-600">{icon}</div>

      <div>
        <h3 className="font-bold text-slate-800">{title}</h3>
        <p className="mt-1 text-xs text-slate-500">{description}</p>
      </div>
    </Link>
  );
}