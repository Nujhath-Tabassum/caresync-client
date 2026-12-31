
"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  Plus,
  Trash2,
  Power,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface Slot {
  _id: string;
  date: string;
  startTime: string;
  endTime: string;
  consultationFee: number;
  consultationType: "Online" | "In-Person";
  isAvailable: boolean;
}

export default function OperatorSlotsPage() {
  const [slots, setSlots] = useState<Slot[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [today, setToday] = useState("");

  const [form, setForm] = useState({
    date: "",
    startTime: "",
    endTime: "",
    consultationFee: "",
    consultationType: "Online",
  });

  // Fetch operator slots
  const fetchSlots = async () => {
    try {
      const response = await fetch(`${API_URL}/slots/my`, {
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load slots.");
      }

      setSlots(data.slots || []);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to load slots."
      );
    } finally {
      setLoading(false);
    }
  };

  // Initialize current date and fetch slots
  useEffect(() => {
    setToday(new Date().toISOString().split("T")[0]);
    fetchSlots();
  }, []);

  // Handle form changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Create consultation slot
  const handleCreateSlot = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/slots`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          ...form,
          consultationFee: Number(form.consultationFee),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create slot.");
      }

      toast.success("Consultation slot created successfully!");

      setForm({
        date: "",
        startTime: "",
        endTime: "",
        consultationFee: "",
        consultationType: "Online",
      });

      await fetchSlots();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to create slot."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Toggle slot availability
  const handleToggle = async (id: string) => {
    try {
      const response = await fetch(`${API_URL}/slots/${id}/toggle`, {
        method: "PATCH",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update slot.");
      }

      toast.success(data.message);
      await fetchSlots();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to update slot."
      );
    }
  };

  // Delete consultation slot
  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this slot?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/slots/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete slot.");
      }

      toast.success(data.message);
      await fetchSlots();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to delete slot."
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#071226]">
      <DashboardSidebar role="operator" />

      <main className="min-h-screen px-4 py-8 md:ml-64 md:px-8">
        <div className="mx-auto max-w-6xl">

          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              Manage Consultation Slots
            </h1>

            <p className="mt-2 text-slate-500 dark:text-slate-400">
              Create and manage your available consultation schedules.
            </p>
          </div>

          {/* Create Slot Form */}
          <div className="mb-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0b1930]">
            <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold text-slate-900 dark:text-white">
              <Plus size={21} />
              Create New Slot
            </h2>

            <form
              onSubmit={handleCreateSlot}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Consultation Date
                </label>

                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  min={today || undefined}
                  required
                  className="w-full rounded-lg border border-slate-300 bg-transparent p-3 text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Start Time
                </label>

                <input
                  type="time"
                  name="startTime"
                  value={form.startTime}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 bg-transparent p-3 text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  End Time
                </label>

                <input
                  type="time"
                  name="endTime"
                  value={form.endTime}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 bg-transparent p-3 text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Consultation Fee (৳)
                </label>

                <input
                  type="number"
                  name="consultationFee"
                  value={form.consultationFee}
                  onChange={handleChange}
                  min="1"
                  required
                  placeholder="1000"
                  className="w-full rounded-lg border border-slate-300 bg-transparent p-3 text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Consultation Type
                </label>

                <select
                  name="consultationType"
                  value={form.consultationType}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-[#0b1930] dark:text-white"
                >
                  <option value="Online">Online</option>
                  <option value="In-Person">In-Person</option>
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 p-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <Plus size={18} />
                      Create Slot
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Existing Slots */}
          <div>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                My Consultation Slots
              </h2>

              <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                {slots.length} Slots
              </span>
            </div>

            {loading ? (
              <div className="flex justify-center py-16">
                <Loader2 className="animate-spin text-blue-600" size={32} />
              </div>
            ) : slots.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center dark:border-slate-700">
                <CalendarDays
                  size={40}
                  className="mx-auto mb-3 text-slate-400"
                />

                <h3 className="font-semibold text-slate-800 dark:text-white">
                  No consultation slots yet
                </h3>

                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  Create your first consultation slot using the form above.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {slots.map((slot) => (
                  <div
                    key={slot._id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0b1930]"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                        {slot.consultationType}
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          slot.isAvailable
                            ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                            : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                        }`}
                      >
                        {slot.isAvailable ? "Available" : "Unavailable"}
                      </span>
                    </div>

                    <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                      <p className="flex items-center gap-2">
                        <CalendarDays size={17} />
                        {new Date(slot.date).toLocaleDateString()}
                      </p>

                      <p className="flex items-center gap-2">
                        <Clock size={17} />
                        {slot.startTime} - {slot.endTime}
                      </p>

                      <p className="font-semibold text-slate-900 dark:text-white">
                        ৳{slot.consultationFee}
                      </p>
                    </div>

                    <div className="mt-5 flex gap-2">
                      <button
                        onClick={() => handleToggle(slot._id)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-300 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        <Power size={15} />
                        {slot.isAvailable ? "Disable" : "Enable"}
                      </button>

                      <button
                        onClick={() => handleDelete(slot._id)}
                        className="flex items-center justify-center rounded-lg bg-red-100 px-3 py-2 text-red-600 hover:bg-red-200 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40"
                        title="Delete slot"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}
