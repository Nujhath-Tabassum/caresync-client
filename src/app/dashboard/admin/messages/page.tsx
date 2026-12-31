"use client";

import { useCallback, useEffect, useState } from "react";
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";
import {
  Mail,
  Search,
  RefreshCw,
  MessageSquare,
  Clock,
  CheckCircle,
  Eye,
  X,
} from "lucide-react";
import { toast } from "sonner";

interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "New" | "Reviewed" | "Resolved";
  createdAt: string;
}

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [selected, setSelected] = useState<ContactMessage | null>(null);

  const fetchMessages = useCallback(async () => {
    try {
      setLoading(true);

      const params = new URLSearchParams({
        search,
        status,
        limit: "50",
      });

      const response = await fetch(`${API}/admin/messages?${params}`, {
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to load messages.");
      }

      setMessages(data.messages || []);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }, [search, status]);

  useEffect(() => {
    const timer = setTimeout(fetchMessages, 300);
    return () => clearTimeout(timer);
  }, [fetchMessages]);

  const updateStatus = async (
    id: string,
    newStatus: ContactMessage["status"]
  ) => {
    try {
      const response = await fetch(`${API}/admin/messages/${id}/status`, {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Could not update status.");
      }

      toast.success("Message status updated.");

      setSelected((previous) =>
        previous?._id === id
          ? { ...previous, status: newStatus }
          : previous
      );

      fetchMessages();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Update failed."
      );
    }
  };

  const counts = {
    total: messages.length,
    new: messages.filter((item) => item.status === "New").length,
    reviewed: messages.filter((item) => item.status === "Reviewed").length,
    resolved: messages.filter((item) => item.status === "Resolved").length,
  };

  const statusStyle = (value: string) => {
    if (value === "New") return "bg-blue-50 text-blue-700";
    if (value === "Reviewed") return "bg-amber-50 text-amber-700";
    return "bg-teal-50 text-teal-700";
  };

  return (
    <div className="min-h-screen bg-[#f6faf9]">
    <DashboardSidebar role="admin" />

    <main className="ml-64 min-h-screen p-5 md:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-teal-600">
              ADMINISTRATION
            </p>
            <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
              Contact Messages
            </h1>
            <p className="mt-2 text-slate-500">
              View and manage messages submitted by CareSync visitors.
            </p>
          </div>

          <button
            onClick={fetchMessages}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-teal-500"
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Total Messages",
              value: counts.total,
              icon: MessageSquare,
              color: "text-slate-700",
            },
            {
              label: "New",
              value: counts.new,
              icon: Mail,
              color: "text-blue-600",
            },
            {
              label: "Reviewed",
              value: counts.reviewed,
              icon: Eye,
              color: "text-amber-600",
            },
            {
              label: "Resolved",
              value: counts.resolved,
              icon: CheckCircle,
              color: "text-teal-600",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    {item.label}
                  </p>
                  <Icon size={21} className={item.color} />
                </div>
                <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
                  {loading ? "..." : item.value}
                </h2>
              </div>
            );
          })}
        </div>

        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-5 md:flex-row">
          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, subject or message..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 outline-none focus:border-teal-500"
            />
          </div>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-teal-500"
          >
            <option value="all">All Messages</option>
            <option value="New">New</option>
            <option value="Reviewed">Reviewed</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-5">
            <h2 className="font-bold text-slate-900">All Messages</h2>
          </div>

          {loading ? (
            <div className="p-12 text-center text-slate-500">
              Loading messages...
            </div>
          ) : messages.length === 0 ? (
            <div className="p-12 text-center">
              <Mail className="mx-auto mb-4 text-slate-300" size={40} />
              <h3 className="font-bold text-slate-700">
                No messages found
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Submitted contact messages will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Sender</th>
                    <th className="px-6 py-4">Subject</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {messages.map((item) => (
                    <tr key={item._id} className="hover:bg-slate-50">
                      <td className="px-6 py-5">
                        <p className="font-semibold text-slate-900">
                          {item.name}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                          {item.email}
                        </p>
                      </td>

                      <td className="px-6 py-5 text-sm font-medium text-slate-700">
                        {item.subject}
                      </td>

                      <td className="px-6 py-5 text-sm text-slate-500">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle(item.status)}`}
                        >
                          {item.status}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <button
                          onClick={() => setSelected(item)}
                          className="rounded-lg bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-700 hover:bg-teal-100"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

          {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-7 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-slate-900">
                Message Details
              </h2>

              <button
                onClick={() => setSelected(null)}
                className="rounded-full p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-7 space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase text-slate-400">
                  Sender
                </p>
                <p className="mt-1 font-semibold">{selected.name}</p>
                <p className="text-sm text-teal-600">{selected.email}</p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase text-slate-400">
                  Subject
                </p>
                <p className="mt-1 font-semibold">{selected.subject}</p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase text-slate-400">
                  Message
                </p>
                <p className="mt-2 whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-sm leading-7 text-slate-700">
                  {selected.message}
                </p>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold uppercase text-slate-400">
                  Update Status
                </p>

                <select
                  value={selected.status}
                  onChange={(e) =>
                    updateStatus(
                      selected._id,
                      e.target.value as ContactMessage["status"]
                    )
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-teal-500"
                >
                  <option value="New">New</option>
                  <option value="Reviewed">Reviewed</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Clock size={14} />
                {new Date(selected.createdAt).toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  </div>
  );
}