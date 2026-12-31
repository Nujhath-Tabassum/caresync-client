"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle,
  Clock,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface PaymentDetails {
  bookingReference: string;
  amount: number;
  currency: string;
  status: string;
  paidAt: string | null;
}

export default function PaymentSuccessPage() {
  const router = useRouter();

  const [payment, setPayment] = useState<PaymentDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        const sessionId = new URLSearchParams(
          window.location.search
        ).get("session_id");

        if (!sessionId) {
          throw new Error("Payment session ID was not found.");
        }

        const response = await fetch(
          `${API_URL}/payments/status/${encodeURIComponent(sessionId)}`,
          {
            credentials: "include",
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to verify payment.");
        }

        setPayment(data.payment);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to verify payment."
        );
      } finally {
        setLoading(false);
      }
    };

    verifyPayment();
  }, []);

  // Automatically redirect after verification finishes
  useEffect(() => {
    if (loading) return;

    const timer = setTimeout(() => {
      router.replace("/dashboard/patient");
    }, 3000);

    return () => clearTimeout(timer);
  }, [loading, router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f0faf8] px-5 py-10 dark:bg-[#071226]">
      <div className="w-full max-w-lg rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-xl dark:border-slate-800 dark:bg-[#0b1930]">
        {loading ? (
          <>
            <RefreshCw className="mx-auto h-14 w-14 animate-spin text-teal-600" />

            <h1 className="mt-6 text-2xl font-bold text-slate-900 dark:text-white">
              Verifying Your Payment
            </h1>

            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
              Please wait while we verify your transaction.
            </p>
          </>
        ) : error ? (
          <>
            <AlertCircle className="mx-auto h-16 w-16 text-amber-500" />

            <h1 className="mt-6 text-2xl font-bold text-slate-900 dark:text-white">
              Verification Pending
            </h1>

            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
              {error}
            </p>
          </>
        ) : payment?.status === "Paid" ? (
          <>
            <CheckCircle className="mx-auto h-16 w-16 text-teal-600" />

            <h1 className="mt-6 text-3xl font-extrabold text-slate-900 dark:text-white">
              Payment Successful!
            </h1>

            <p className="mt-3 text-slate-500 dark:text-slate-400">
              Your payment has been verified successfully.
            </p>

            <div className="mt-8 rounded-2xl bg-teal-50 p-5 text-left dark:bg-teal-500/10">
              <div className="flex justify-between gap-3 border-b border-teal-100 pb-4 dark:border-teal-900">
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  Booking Reference
                </span>

                <span className="break-all text-right text-sm font-bold text-slate-900 dark:text-white">
                  {payment.bookingReference}
                </span>
              </div>

              <div className="flex justify-between py-4">
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  Amount Paid
                </span>

                <span className="font-bold text-slate-900 dark:text-white">
                  ৳{payment.amount.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between border-t border-teal-100 pt-4 dark:border-teal-900">
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  Payment Status
                </span>

                <span className="text-sm font-bold text-teal-600">
                  Paid
                </span>
              </div>

              {payment.paidAt && (
                <div className="mt-4 flex justify-between gap-3">
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    Payment Date
                  </span>

                  <span className="text-right text-sm text-slate-700 dark:text-slate-300">
                    {new Date(payment.paidAt).toLocaleString()}
                  </span>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <Clock className="mx-auto h-16 w-16 text-amber-500" />

            <h1 className="mt-6 text-2xl font-bold text-slate-900 dark:text-white">
              Payment Processing
            </h1>

            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
              Your payment status is still being processed. You can check it
              from your dashboard.
            </p>
          </>
        )}

        {!loading && (
          <p className="mt-7 text-sm text-slate-500 dark:text-slate-400">
            Redirecting to your patient dashboard in 3 seconds...
          </p>
        )}
      </div>
    </main>
  );
}