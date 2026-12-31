"use client";

import { useEffect, useState, useCallback } from "react";
import {
  CreditCard,
  RefreshCw,
  Wallet,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { toast } from "sonner";
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";
import { useAuth } from "@/context/AuthContext";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
interface Transaction {
  _id: string;
  patient?: {
    name: string;
    email: string;
  };
  doctor?: {
    name: string;
    specialty: string;
  };
  appointmentDate: string;
  timeSlot: string;
  consultationFee: number;
  paymentStatus: "Paid" | "Refunded";
}

interface TransactionResponse {
  success: boolean;
  transactions: Transaction[];
  totalRevenue: number;
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export default function AdminTransactionsPage() {
  const { user, loading: authLoading } = useAuth();

  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [totalTransactions, setTotalTransactions] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const fetchTransactions = useCallback(async () => {
    try {
      setLoading(true);

      const params = new URLSearchParams({
        page: String(page),
        limit: "10",
      });

      if (filter !== "all") {
        params.append("paymentStatus", filter);
      }

      const response = await fetch(
        `${API_URL}/admin/transactions?${params.toString()}`,
        {
          credentials: "include",
        }
      );

      const data: TransactionResponse = await response.json();

      if (!response.ok || !data.success) {
        throw new Error("Failed to load transactions.");
      }

      setTransactions(data.transactions || []);
      setTotalRevenue(data.totalRevenue || 0);
      setTotalTransactions(data.pagination?.total || 0);
      setTotalPages(data.pagination?.totalPages || 1);
    } catch (error) {
      console.error("Transaction fetch error:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to load transactions."
      );
    } finally {
      setLoading(false);
    }
  }, [page, filter]);

  useEffect(() => {
    if (!authLoading && user?.role === "Admin") {
      fetchTransactions();
    }
  }, [authLoading, user, fetchTransactions]);

  const formatCurrency = (amount: number) =>
    `৳${Number(amount || 0).toLocaleString("en-BD")}`;

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-BD", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardSidebar role="admin" />

      <main className="ml-64 min-h-screen p-8">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                Transaction Management
              </h1>
              <p className="mt-2 text-slate-500">
                View appointment payment records and revenue.
              </p>
            </div>

            <button
              onClick={fetchTransactions}
              disabled={loading}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>

          {/* Summary cards */}
          <div className="mb-8 grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Total Paid Revenue
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-900">
                    {formatCurrency(totalRevenue)}
                  </h2>
                </div>

                <div className="rounded-lg bg-teal-50 p-3 text-teal-600">
                  <Wallet size={24} />
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Total Payment Records
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-900">
                    {totalTransactions}
                  </h2>
                </div>

                <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                  <CreditCard size={24} />
                </div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-slate-800">
              Payment Records
            </h2>

            <select
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setPage(1);
              }}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-teal-500"
            >
              <option value="all">All Transactions</option>
              <option value="Paid">Paid</option>
              <option value="Refunded">Refunded</option>
            </select>
          </div>

          {/* Table */}
          <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
            {loading ? (
              <div className="p-12 text-center text-slate-500">
                Loading transactions...
              </div>
            ) : transactions.length === 0 ? (
              <div className="p-12 text-center">
                <CreditCard
                  size={40}
                  className="mx-auto mb-3 text-slate-300"
                />
                <p className="font-medium text-slate-700">
                  No transactions found
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  Payment records will appear here when available.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-6 py-4">Patient</th>
                      <th className="px-6 py-4">Doctor</th>
                      <th className="px-6 py-4">Appointment</th>
                      <th className="px-6 py-4">Amount</th>
                      <th className="px-6 py-4">Payment Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {transactions.map((transaction) => (
                      <tr
                        key={transaction._id}
                        className="transition hover:bg-slate-50"
                      >
                        <td className="px-6 py-4">
                          <p className="font-medium text-slate-800">
                            {transaction.patient?.name || "Unknown"}
                          </p>
                          <p className="text-xs text-slate-400">
                            {transaction.patient?.email || "—"}
                          </p>
                        </td>

                        <td className="px-6 py-4">
                          <p className="font-medium text-slate-800">
                            {transaction.doctor?.name || "Unknown"}
                          </p>
                          <p className="text-xs text-slate-400">
                            {transaction.doctor?.specialty || "—"}
                          </p>
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2 text-sm text-slate-600">
                            <CalendarDays
                              size={15}
                              className="text-slate-400"
                            />
                            {formatDate(transaction.appointmentDate)}
                          </div>
                          <p className="mt-1 text-xs text-slate-400">
                            {transaction.timeSlot}
                          </p>
                        </td>

                        <td className="px-6 py-4 font-semibold text-slate-800">
                          {formatCurrency(transaction.consultationFee)}
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              transaction.paymentStatus === "Paid"
                                ? "bg-green-50 text-green-700"
                                : "bg-orange-50 text-orange-700"
                            }`}
                          >
                            {transaction.paymentStatus}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Pagination */}
          {!loading && totalPages > 1 && (
            <div className="mt-6 flex items-center justify-between">
              <p className="text-sm text-slate-500">
                Page {page} of {totalPages}
              </p>

              <div className="flex gap-2">
                <button
                  onClick={() => setPage((previous) => previous - 1)}
                  disabled={page <= 1}
                  className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={18} />
                </button>

                <button
                  onClick={() => setPage((previous) => previous + 1)}
                  disabled={page >= totalPages}
                  className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}