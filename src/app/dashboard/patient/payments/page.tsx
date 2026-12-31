"use client";

import { useEffect, useMemo, useState } from "react";
import jsPDF from "jspdf";
import {
  CreditCard,
  Receipt,
  CalendarDays,
  CheckCircle2,
  Clock,
  Wallet,
  Download,
} from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface Appointment {
  _id: string;
  appointmentDate: string;
  timeSlot: string;
  consultationFee: number;
  paymentStatus: "Paid" | "Unpaid" | "Refunded";
  status: string;
  consultationType: string;
  bookingReference?: string;
  transactionId?: string;
  stripePaymentIntentId?: string;
  doctor?: {
    name?: string;
    specialty?: string;
  };
}

const filters = ["All", "Paid", "Unpaid", "Refunded"];

export default function PatientPaymentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filter, setFilter] = useState("All");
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
          throw new Error(data.message || "Unable to load payment history.");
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

  const payments = useMemo(() => {
    return appointments
      .filter((appointment) => {
        return filter === "All" || appointment.paymentStatus === filter;
      })
      .sort(
        (a, b) =>
          new Date(b.appointmentDate).getTime() -
          new Date(a.appointmentDate).getTime()
      );
  }, [appointments, filter]);

  const paidAmount = appointments
    .filter((item) => item.paymentStatus === "Paid")
    .reduce((total, item) => total + item.consultationFee, 0);

  const unpaidAmount = appointments
    .filter((item) => item.paymentStatus === "Unpaid")
    .reduce((total, item) => total + item.consultationFee, 0);

  const refundedAmount = appointments
    .filter((item) => item.paymentStatus === "Refunded")
    .reduce((total, item) => total + item.consultationFee, 0);

  const formatDate = (date: string) => {
    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "Date unavailable";

    return parsedDate.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const downloadReceipt = (appointment: Appointment) => {
    if (appointment.paymentStatus !== "Paid") return;

    const pdf = new jsPDF();

    const bookingReference =
      appointment.bookingReference || appointment._id;

    const transactionId =
      appointment.transactionId ||
      appointment.stripePaymentIntentId ||
      "Not available";

    // Header
    pdf.setFontSize(24);
    pdf.setTextColor(13, 148, 136);
    pdf.setFont("helvetica", "bold");
    pdf.text("CareSync", 20, 25);

    pdf.setFontSize(10);
    pdf.setTextColor(100, 116, 139);
    pdf.setFont("helvetica", "normal");
    pdf.text("Next-Gen Telehealth & Specialist Care", 20, 33);

    pdf.setDrawColor(226, 232, 240);
    pdf.line(20, 42, 190, 42);

    // Receipt title
    pdf.setFontSize(18);
    pdf.setTextColor(15, 23, 42);
    pdf.setFont("helvetica", "bold");
    pdf.text("PAYMENT RECEIPT", 20, 58);

    pdf.setFontSize(10);
    pdf.setTextColor(100, 116, 139);
    pdf.setFont("helvetica", "normal");
    pdf.text(`Receipt Date: ${new Date().toLocaleDateString("en-GB")}`, 20, 67);

    // Payment status
    pdf.setFillColor(220, 252, 231);
    pdf.roundedRect(145, 50, 45, 12, 3, 3, "F");

    pdf.setFontSize(9);
    pdf.setTextColor(21, 128, 61);
    pdf.setFont("helvetica", "bold");
    pdf.text("PAID", 167.5, 57.5, { align: "center" });

    // Appointment information
    pdf.setFontSize(12);
    pdf.setTextColor(15, 23, 42);
    pdf.setFont("helvetica", "bold");
    pdf.text("Appointment Details", 20, 88);

    pdf.setDrawColor(226, 232, 240);
    pdf.line(20, 94, 190, 94);

    const details = [
      ["Specialist", appointment.doctor?.name || "Specialist"],
      ["Specialty", appointment.doctor?.specialty || "Consultation"],
      ["Appointment Date", formatDate(appointment.appointmentDate)],
      ["Time Slot", appointment.timeSlot || "Not specified"],
      ["Consultation Type", appointment.consultationType || "Not specified"],
      ["Appointment Status", appointment.status || "Not specified"],
    ];

    let y = 106;

    details.forEach(([label, value]) => {
      pdf.setFontSize(10);
      pdf.setFont("helvetica", "normal");
      pdf.setTextColor(100, 116, 139);
      pdf.text(label, 20, y);

      pdf.setFont("helvetica", "bold");
      pdf.setTextColor(30, 41, 59);
      pdf.text(value, 100, y);

      y += 12;
    });

    // Payment information
    y += 8;

    pdf.setFontSize(12);
    pdf.setTextColor(15, 23, 42);
    pdf.setFont("helvetica", "bold");
    pdf.text("Payment Details", 20, y);

    y += 8;

    pdf.setDrawColor(226, 232, 240);
    pdf.line(20, y, 190, y);

    y += 12;

    pdf.setFontSize(10);
    pdf.setFont("helvetica", "normal");
    pdf.setTextColor(100, 116, 139);
    pdf.text("Booking Reference", 20, y);

    pdf.setTextColor(30, 41, 59);
    pdf.setFont("helvetica", "bold");
    pdf.text(bookingReference, 100, y);

    y += 12;

    pdf.setFont("helvetica", "normal");
    pdf.setTextColor(100, 116, 139);
    pdf.text("Transaction ID", 20, y);

    pdf.setFont("helvetica", "bold");
    pdf.setTextColor(30, 41, 59);

    const transactionLines = pdf.splitTextToSize(transactionId, 85);
    pdf.text(transactionLines, 100, y);

    y += Math.max(12, transactionLines.length * 5 + 5);

    // Total amount
    pdf.setFillColor(240, 253, 250);
    pdf.roundedRect(20, y, 170, 22, 3, 3, "F");

    pdf.setFontSize(11);
    pdf.setTextColor(15, 23, 42);
    pdf.setFont("helvetica", "bold");
    pdf.text("Total Amount Paid", 27, y + 14);

    pdf.setFontSize(16);
    pdf.setTextColor(13, 148, 136);
    pdf.text(
      `BDT ${appointment.consultationFee.toLocaleString("en-US")}`,
      183,
      y + 14,
      { align: "right" }
    );

    // Footer
    pdf.setFontSize(9);
    pdf.setTextColor(100, 116, 139);
    pdf.setFont("helvetica", "normal");
    pdf.text("Thank you for choosing CareSync.", 105, 270, {
      align: "center",
    });

    pdf.text(
      "This document is a payment receipt generated by CareSync.",
      105,
      277,
      { align: "center" }
    );

    pdf.save(`CareSync-Receipt-${appointment._id.slice(-8)}.pdf`);
  };

  return (
    <main className="min-h-screen w-full min-w-0 bg-slate-50 px-5 py-8 dark:bg-[#071226] md:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div>
          <p className="text-sm font-semibold text-teal-600 dark:text-teal-400">
            Patient Dashboard
          </p>

          <h1 className="mt-1 text-3xl font-extrabold text-slate-900 dark:text-white">
            Payment History
          </h1>

          <p className="mt-2 text-slate-500 dark:text-slate-400">
            Review your consultation payments and download receipts.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <SummaryCard
            title="Total Paid"
            amount={paidAmount}
            icon={<CheckCircle2 size={22} />}
            description="Recorded successful payments"
          />

          <SummaryCard
            title="Pending Payments"
            amount={unpaidAmount}
            icon={<Clock size={22} />}
            description="Appointments not yet paid"
          />

          <SummaryCard
            title="Refunded"
            amount={refundedAmount}
            icon={<Wallet size={22} />}
            description="Recorded refunded amounts"
          />
        </div>

        {/* Payment Records */}
        <section className="mt-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0b1930]">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Payment Records
              </h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Payment status associated with your appointments.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {filters.map((item) => (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    filter === item
                      ? "bg-teal-600 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-teal-50 hover:text-teal-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="py-20 text-center text-slate-500 dark:text-slate-400">
              Loading payment records...
            </div>
          ) : error ? (
            <div className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-400">
              {error}
            </div>
          ) : payments.length === 0 ? (
            <div className="py-20 text-center">
              <Receipt
                size={44}
                className="mx-auto text-slate-300 dark:text-slate-600"
              />

              <h3 className="mt-4 font-bold text-slate-800 dark:text-white">
                No payment records found
              </h3>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Your payment records will appear here when you book consultations.
              </p>
            </div>
          ) : (
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead>
                  <tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400 dark:border-slate-700">
                    <th className="px-4 py-4 font-semibold">Specialist</th>
                    <th className="px-4 py-4 font-semibold">Date</th>
                    <th className="px-4 py-4 font-semibold">Consultation</th>
                    <th className="px-4 py-4 font-semibold">Amount</th>
                    <th className="px-4 py-4 font-semibold">Payment Status</th>
                    <th className="px-4 py-4 font-semibold">Receipt</th>
                  </tr>
                </thead>

                <tbody>
                  {payments.map((payment) => (
                    <tr
                      key={payment._id}
                      className="border-b border-slate-50 last:border-0 dark:border-slate-800"
                    >
                      <td className="px-4 py-5">
                        <p className="font-semibold text-slate-800 dark:text-white">
                          {payment.doctor?.name || "Specialist"}
                        </p>

                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                          {payment.doctor?.specialty || "Consultation"}
                        </p>
                      </td>

                      <td className="px-4 py-5">
                        <p className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                          <CalendarDays size={15} />
                          {formatDate(payment.appointmentDate)}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          {payment.timeSlot}
                        </p>
                      </td>

                      <td className="px-4 py-5 text-sm text-slate-600 dark:text-slate-300">
                        {payment.consultationType}
                      </td>

                      <td className="px-4 py-5 font-bold text-slate-800 dark:text-white">
                        ৳{payment.consultationFee?.toLocaleString() ?? 0}
                      </td>

                      <td className="px-4 py-5">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                            payment.paymentStatus === "Paid"
                              ? "bg-green-50 text-green-700 dark:bg-green-950/40 dark:text-green-400"
                              : payment.paymentStatus === "Refunded"
                                ? "bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400"
                                : "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400"
                          }`}
                        >
                          {payment.paymentStatus}
                        </span>
                      </td>

                      <td className="px-4 py-5">
                        {payment.paymentStatus === "Paid" ? (
                          <button
                            onClick={() => downloadReceipt(payment)}
                            className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-teal-700"
                          >
                            <Download size={15} />
                            Download
                          </button>
                        ) : (
                          <span className="text-xs text-slate-400">
                            Not available
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Information */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 dark:border-blue-900/50 dark:bg-blue-950/30">
          <CreditCard
            className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400"
            size={20}
          />

          <p className="text-sm leading-6 text-blue-800 dark:text-blue-300">
            PDF receipts are available for successful payments only. Each
            receipt includes the appointment and payment information returned
            by the CareSync server.
          </p>
        </div>
      </div>
    </main>
  );
}

function SummaryCard({
  title,
  amount,
  icon,
  description,
}: {
  title: string;
  amount: number;
  icon: React.ReactNode;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0b1930]">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          {title}
        </p>

        <div className="rounded-xl bg-teal-50 p-3 text-teal-600 dark:bg-teal-950/40 dark:text-teal-400">
          {icon}
        </div>
      </div>

      <h3 className="mt-4 text-3xl font-extrabold text-slate-900 dark:text-white">
        ৳{amount.toLocaleString()}
      </h3>

      <p className="mt-1 text-xs text-slate-400">{description}</p>
    </div>
  );
}