
"use client";

import { useEffect, useState, FormEvent } from "react";
import {
  Plus,
  Trash2,
  FileText,
  Loader2,
  Search,
  X,
} from "lucide-react";
import { toast } from "sonner";
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface Patient {
  _id: string;
  name: string;
  email: string;
}

interface Appointment {
  _id: string;
  patient: Patient;
  appointmentDate: string;
  timeSlot: string;
  status: string;
  consultationType: string;
}

interface Medicine {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
}

interface Prescription {
  _id: string;
  diagnosis: string;
  medicines: Medicine[];
  instructions: string;
  followUpDate: string | null;
  patient: Patient;
  appointment: {
    appointmentDate: string;
    timeSlot: string;
    consultationType: string;
  };
  createdAt: string;
}

export default function OperatorPrescriptionsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const [appointmentId, setAppointmentId] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [instructions, setInstructions] = useState("");
  const [followUpDate, setFollowUpDate] = useState("");

  const [medicines, setMedicines] = useState<Medicine[]>([
    { name: "", dosage: "", frequency: "", duration: "" },
  ]);

  const fetchData = async () => {
    try {
      const [appointmentResponse, prescriptionResponse] =
        await Promise.all([
          fetch(`${API_URL}/appointments/operator/patients`, {
            credentials: "include",
          }),
          fetch(`${API_URL}/prescriptions/my`, {
            credentials: "include",
          }),
        ]);

      const appointmentData = await appointmentResponse.json();
      const prescriptionData = await prescriptionResponse.json();

      if (!appointmentResponse.ok) {
        throw new Error(appointmentData.message || "Failed to load appointments.");
      }

      if (!prescriptionResponse.ok) {
        throw new Error(prescriptionData.message || "Failed to load prescriptions.");
      }

      setAppointments(appointmentData.appointments || []);
      setPrescriptions(prescriptionData.prescriptions || []);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to load data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addMedicine = () => {
    setMedicines([
      ...medicines,
      { name: "", dosage: "", frequency: "", duration: "" },
    ]);
  };

  const removeMedicine = (index: number) => {
    setMedicines(medicines.filter((_, i) => i !== index));
  };

  const updateMedicine = (
    index: number,
    field: keyof Medicine,
    value: string
  ) => {
    setMedicines((previous) =>
      previous.map((medicine, i) =>
        i === index ? { ...medicine, [field]: value } : medicine
      )
    );
  };

  const resetForm = () => {
    setAppointmentId("");
    setDiagnosis("");
    setInstructions("");
    setFollowUpDate("");
    setMedicines([{ name: "", dosage: "", frequency: "", duration: "" }]);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!appointmentId) {
      toast.error("Please select an appointment.");
      return;
    }

    if (
      medicines.some(
        (medicine) =>
          !medicine.name.trim() ||
          !medicine.dosage.trim() ||
          !medicine.frequency.trim() ||
          !medicine.duration.trim()
      )
    ) {
      toast.error("Please complete all medicine fields.");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(`${API_URL}/prescriptions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          appointmentId,
          diagnosis,
          medicines,
          instructions,
          followUpDate: followUpDate || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create prescription.");
      }

      toast.success("Prescription created successfully!");
      setShowForm(false);
      resetForm();
      await fetchData();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  const completedAppointments = appointments.filter(
    (appointment) => appointment.status === "Completed"
  );

  const filteredPrescriptions = prescriptions.filter((prescription) =>
    `${prescription.patient?.name || ""} ${prescription.diagnosis}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#071226]">
      <DashboardSidebar role="operator" />

      <main className="min-h-screen px-4 py-8 md:ml-64 md:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                Prescriptions
              </h1>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Manage prescriptions issued to your patients.
              </p>
            </div>

            <button
              onClick={() => setShowForm(true)}
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <Plus size={18} />
              Create Prescription
            </button>
          </div>

          <div className="mb-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0b1930]">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Total Prescriptions
              </p>
              <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
                {prescriptions.length}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0b1930]">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Completed Appointments
              </p>
              <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
                {completedAppointments.length}
              </p>
            </div>
          </div>

          <div className="mb-5 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 dark:border-slate-800 dark:bg-[#0b1930]">
            <Search size={18} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search by patient or diagnosis..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent py-3 text-sm text-slate-900 outline-none dark:text-white"
            />
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="animate-spin text-blue-600" size={32} />
            </div>
          ) : filteredPrescriptions.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center dark:border-slate-800 dark:bg-[#0b1930]">
              <FileText
                size={40}
                className="mx-auto mb-3 text-slate-400"
              />
              <h3 className="font-semibold text-slate-800 dark:text-white">
                No prescriptions found
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Your issued prescriptions will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredPrescriptions.map((prescription) => (
                <div
                  key={prescription._id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0b1930]"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row">
                    <div>
                      <h3 className="font-semibold text-slate-900 dark:text-white">
                        {prescription.patient?.name || "Unknown patient"}
                      </h3>
                      <p className="text-sm text-slate-500">
                        {prescription.patient?.email}
                      </p>
                    </div>

                    <span className="h-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
                      Prescription issued
                    </span>
                  </div>

                  <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <p className="text-sm font-semibold text-slate-800 dark:text-white">
                      Diagnosis
                    </p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {prescription.diagnosis}
                    </p>

                    <p className="mt-4 text-sm font-semibold text-slate-800 dark:text-white">
                      Medicines
                    </p>

                    <div className="mt-2 space-y-2">
                      {prescription.medicines.map((medicine, index) => (
                        <div
                          key={index}
                          className="rounded-lg bg-slate-50 p-3 text-sm dark:bg-[#071226]"
                        >
                          <p className="font-medium text-slate-800 dark:text-white">
                            {medicine.name}
                          </p>
                          <p className="mt-1 text-slate-500">
                            {medicine.dosage} · {medicine.frequency} ·{" "}
                            {medicine.duration}
                          </p>
                        </div>
                      ))}
                    </div>

                    {prescription.instructions && (
                      <div className="mt-4">
                        <p className="text-sm font-semibold text-slate-800 dark:text-white">
                          Instructions
                        </p>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                          {prescription.instructions}
                        </p>
                      </div>
                    )}

                    {prescription.followUpDate && (
                      <p className="mt-4 text-sm text-slate-500">
                        Follow-up:{" "}
                        {new Date(
                          prescription.followUpDate
                        ).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4">
          <div className="my-8 w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl dark:bg-[#0b1930]">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Create Prescription
              </h2>

              <button
                onClick={() => {
                  setShowForm(false);
                  resetForm();
                }}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Completed Appointment
                </label>

                <select
                  value={appointmentId}
                  onChange={(e) => setAppointmentId(e.target.value)}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-[#071226] dark:text-white"
                >
                  <option value="">Select an appointment</option>
                  {completedAppointments.map((appointment) => (
                    <option key={appointment._id} value={appointment._id}>
                      {appointment.patient?.name || "Patient"} —{" "}
                      {new Date(
                        appointment.appointmentDate
                      ).toLocaleDateString()}{" "}
                      ({appointment.timeSlot})
                    </option>
                  ))}
                </select>

                {completedAppointments.length === 0 && (
                  <p className="mt-2 text-xs text-amber-600">
                    No completed appointments are available yet.
                  </p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Diagnosis
                </label>
                <input
                  type="text"
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  required
                  placeholder="Enter diagnosis"
                  className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-[#071226] dark:text-white"
                />
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Medicines
                  </label>

                  <button
                    type="button"
                    onClick={addMedicine}
                    className="flex items-center gap-1 text-sm font-medium text-blue-600"
                  >
                    <Plus size={16} />
                    Add Medicine
                  </button>
                </div>

                <div className="space-y-4">
                  {medicines.map((medicine, index) => (
                    <div
                      key={index}
                      className="rounded-xl border border-slate-200 p-4 dark:border-slate-700"
                    >
                      <div className="mb-3 flex items-center justify-between">
                        <p className="text-sm font-semibold text-slate-800 dark:text-white">
                          Medicine {index + 1}
                        </p>

                        {medicines.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeMedicine(index)}
                            className="text-red-500"
                          >
                            <Trash2 size={17} />
                          </button>
                        )}
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        {(
                          [
                            ["name", "Medicine name"],
                            ["dosage", "Dosage"],
                            ["frequency", "Frequency"],
                            ["duration", "Duration"],
                          ] as [keyof Medicine, string][]
                        ).map(([field, placeholder]) => (
                          <input
                            key={field}
                            type="text"
                            value={medicine[field]}
                            onChange={(e) =>
                              updateMedicine(index, field, e.target.value)
                            }
                            required
                            placeholder={placeholder}
                            className="w-full rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-[#071226] dark:text-white"
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Additional Instructions
                </label>
                <textarea
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  rows={3}
                  placeholder="Enter instructions..."
                  className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-[#071226] dark:text-white"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Follow-up Date
                </label>
                <input
                  type="date"
                  value={followUpDate}
                  onChange={(e) => setFollowUpDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-[#071226] dark:text-white"
                />
              </div>

              <button
                type="submit"
                disabled={saving || completedAppointments.length === 0}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save Prescription"
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
