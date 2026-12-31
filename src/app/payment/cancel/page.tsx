"use client";

import Link from "next/link";
import { XCircle, ArrowRight, CalendarDays, RefreshCw } from "lucide-react";

export default function PaymentCancelPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f0faf8] px-5 py-10 dark:bg-[#071226]">
      <div className="w-full max-w-lg rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-xl dark:border-slate-800 dark:bg-[#0b1930]">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-50 dark:bg-amber-500/10">
          <XCircle className="h-12 w-12 text-amber-500" />
        </div>

        <h1 className="mt-6 text-3xl font-extrabold text-slate-900 dark:text-white">
          Payment Cancelled
        </h1>

        <p className="mt-3 leading-7 text-slate-500 dark:text-slate-400">
          Your checkout was cancelled. No payment confirmation was received.
          Your appointment has not been marked as paid. You can return to your
          appointments and try again later.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <Link
            href="/dashboard/patient/appointments"
            className="flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3 font-semibold text-white transition hover:bg-teal-700"
          >
            <CalendarDays size={18} />
            Return to Appointments
          </Link>

          <Link
            href="/dashboard/patient"
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Patient Dashboard
            <ArrowRight size={18} />
          </Link>
        </div>

        <p className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
          <RefreshCw size={13} />
          You can retry payment from your appointments page.
        </p>
      </div>
    </main>
  );
}