
"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Navbar from "@/components/layout/navbar";
import {
  MapPin,
  Clock,
  Star,
  ShieldCheck,
  CalendarDays,
  Video,
  Building2,
  GraduationCap,
  ArrowLeft,
  Stethoscope,
  Heart,
} from "lucide-react";
import { toast } from "sonner";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface Doctor {
  _id: string;
  name: string;
  specialty: string;
  experience: number;
  consultationFee: number;
  location: string;
  profileImage?: string;
  averageRating: number;
  totalReviews: number;
  qualifications: string[];
  hospital?: string;
  bio?: string;
  languages?: string[];
}

export default function DoctorProfilePage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-slate-50">
          <Navbar />
          <div className="mx-auto max-w-7xl animate-pulse px-6 py-20">
            <div className="h-72 rounded-3xl bg-slate-200" />
          </div>
        </main>
      }
    >
      <DoctorProfileContent />
    </Suspense>
  );
}

function DoctorProfileContent() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isSaved, setIsSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const [appointmentDate, setAppointmentDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [consultationType, setConsultationType] = useState("Online");
  const [booking, setBooking] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const timeSlots = [
    "09:00 AM - 09:30 AM",
    "09:30 AM - 10:00 AM",
    "10:00 AM - 10:30 AM",
    "10:30 AM - 11:00 AM",
    "11:00 AM - 11:30 AM",
    "02:00 PM - 02:30 PM",
    "02:30 PM - 03:00 PM",
    "03:00 PM - 03:30 PM",
    "03:30 PM - 04:00 PM",
  ];

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const response = await fetch(`${API_URL}/doctors/${id}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Doctor not found.");
        }

        setDoctor(data.doctor);

        // Check whether the doctor is already saved
        const savedResponse = await fetch(
          `${API_URL}/doctors/saved/${id}`,
          {
            credentials: "include",
          }
        );

        if (savedResponse.ok) {
          const savedData = await savedResponse.json();
          setIsSaved(savedData.saved);
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load doctor."
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchDoctor();
  }, [id]);

  // Save or remove doctor from wishlist
  const handleToggleSaved = async () => {
    setSaving(true);

    try {
      const response = await fetch(
        `${API_URL}/doctors/saved/${id}`,
        {
          method: "POST",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (response.status === 401) {
        toast.error("Please log in to save specialists.");
        router.push("/login");
        return;
      }

      if (response.status === 403) {
        toast.error("Only patients can save specialists.");
        return;
      }

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to update saved specialists."
        );
      }

      setIsSaved(data.saved);
      toast.success(data.message);

    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  // Book appointment
  const handleBooking = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!appointmentDate || !timeSlot) {
      setMessage("Please select an appointment date and time.");
      return;
    }

    setBooking(true);
    setMessage("");
    setSuccess(false);

    try {
      const response = await fetch(`${API_URL}/appointments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          doctorId: doctor?._id,
          appointmentDate: new Date(
            `${appointmentDate}T00:00:00`
          ).toISOString(),
          timeSlot,
          consultationType,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Appointment booking failed."
        );
      }

      setSuccess(true);
      setMessage("Your appointment has been booked successfully!");
      setTimeSlot("");

    } catch (err) {
      setMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setBooking(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="mx-auto max-w-7xl animate-pulse px-6 py-20">
          <div className="h-72 rounded-3xl bg-slate-200" />
        </div>
      </main>
    );
  }

  if (error || !doctor) {
    return (
      <main className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="mx-auto max-w-7xl px-6 py-24 text-center">
          <h2 className="text-2xl font-bold text-slate-900">
            Doctor not found
          </h2>
          <p className="mt-3 text-slate-500">{error}</p>
          <button
            onClick={() => router.push("/doctors")}
            className="mt-6 rounded-xl bg-teal-600 px-6 py-3 font-bold text-white"
          >
            Back to Doctors
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-[#f0faf8] px-6 py-12">
        <div className="mx-auto max-w-7xl">
          <button
            onClick={() => router.push("/doctors")}
            className="mb-8 flex items-center gap-2 font-semibold text-slate-600 hover:text-teal-600"
          >
            <ArrowLeft size={18} />
            Back to specialists
          </button>

          <div className="flex flex-col gap-8 rounded-3xl bg-white p-7 shadow-sm md:flex-row md:items-center md:p-10">
            <div className="flex h-44 w-44 shrink-0 items-center justify-center overflow-hidden rounded-3xl bg-teal-50">
              {doctor.profileImage ? (
                <img
                  src={doctor.profileImage}
                  alt={doctor.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <Stethoscope size={65} className="text-teal-300" />
              )}
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-teal-50 px-4 py-2 text-xs font-bold text-teal-700">
                  {doctor.specialty}
                </span>

                <span className="flex items-center gap-1 rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700">
                  <ShieldCheck size={14} />
                  Verified Specialist
                </span>
              </div>

              <h1 className="mt-5 text-3xl font-extrabold text-slate-900 md:text-4xl">
                {doctor.name}
              </h1>

              <p className="mt-3 text-slate-500">
                {doctor.qualifications?.join(" • ")}
              </p>

              <div className="mt-6 flex flex-wrap gap-6 text-sm text-slate-600">
                <span className="flex items-center gap-2">
                  <Clock size={18} className="text-teal-600" />
                  {doctor.experience} years experience
                </span>

                <span className="flex items-center gap-2">
                  <MapPin size={18} className="text-teal-600" />
                  {doctor.location}
                </span>

                <span className="flex items-center gap-2">
                  <Star size={18} className="fill-amber-400 text-amber-400" />
                  {doctor.totalReviews > 0
                    ? `${doctor.averageRating.toFixed(1)} (${doctor.totalReviews} reviews)`
                    : "No reviews yet"}
                </span>
              </div>

              {/* Save Specialist Button */}
              <div className="mt-6">
                <button
                  type="button"
                  onClick={handleToggleSaved}
                  disabled={saving}
                  className={`flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-bold transition disabled:opacity-60 ${
                    isSaved
                      ? "border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100"
                      : "border-teal-200 bg-white text-teal-700 hover:bg-teal-50"
                  }`}
                >
                  <Heart
                    size={18}
                    className={isSaved ? "fill-current" : ""}
                  />

                  {saving
                    ? "Updating..."
                    : isSaved
                      ? "Saved Specialist"
                      : "Save Specialist"}
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-teal-50 p-6">
              <p className="text-sm text-slate-500">
                Consultation fee
              </p>

              <p className="mt-2 text-3xl font-extrabold text-teal-700">
                ৳{doctor.consultationFee}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-3">
        <div className="space-y-7 lg:col-span-2">
          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="text-xl font-extrabold text-slate-900">
              About the Specialist
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              {doctor.bio || "No biography has been added yet."}
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="text-xl font-extrabold text-slate-900">
              Professional Information
            </h2>

            <div className="mt-6 space-y-5">
              <div className="flex gap-4">
                <GraduationCap className="text-teal-600" size={23} />
                <div>
                  <h3 className="font-bold text-slate-800">
                    Qualifications
                  </h3>
                  <p className="mt-1 text-slate-500">
                    {doctor.qualifications?.join(", ")}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Building2 className="text-teal-600" size={23} />
                <div>
                  <h3 className="font-bold text-slate-800">
                    Hospital / Clinic
                  </h3>
                  <p className="mt-1 text-slate-500">
                    {doctor.hospital || "Not specified"}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <MapPin className="text-teal-600" size={23} />
                <div>
                  <h3 className="font-bold text-slate-800">
                    Location
                  </h3>
                  <p className="mt-1 text-slate-500">
                    {doctor.location}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Stethoscope className="text-teal-600" size={23} />
                <div>
                  <h3 className="font-bold text-slate-800">
                    Languages
                  </h3>
                  <p className="mt-1 text-slate-500">
                    {doctor.languages?.join(", ") || "Not specified"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <aside className="h-fit rounded-3xl bg-white p-7 shadow-sm">
          <div className="flex items-center gap-3">
            <CalendarDays className="text-teal-600" size={25} />

            <h2 className="text-xl font-extrabold text-slate-900">
              Book Appointment
            </h2>
          </div>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Choose your preferred consultation type, date and time.
          </p>

          <form onSubmit={handleBooking} className="mt-7 space-y-6">
            <div>
              <label className="mb-3 block text-sm font-bold text-slate-700">
                Consultation Type
              </label>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setConsultationType("Online")}
                  className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold ${
                    consultationType === "Online"
                      ? "border-teal-600 bg-teal-50 text-teal-700"
                      : "border-slate-200 text-slate-600"
                  }`}
                >
                  <Video size={17} />
                  Online
                </button>

                <button
                  type="button"
                  onClick={() => setConsultationType("In-Person")}
                  className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold ${
                    consultationType === "In-Person"
                      ? "border-teal-600 bg-teal-50 text-teal-700"
                      : "border-slate-200 text-slate-600"
                  }`}
                >
                  <Building2 size={17} />
                  In-Person
                </button>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">
                Appointment Date
              </label>

              <input
                type="date"
                required
                min={new Date().toLocaleDateString("en-CA")}
                value={appointmentDate}
                onChange={(e) => setAppointmentDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-teal-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">
                Available Time Slots
              </label>

              <div className="grid grid-cols-1 gap-2">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTimeSlot(slot)}
                    className={`rounded-xl border p-3 text-sm font-semibold transition ${
                      timeSlot === slot
                        ? "border-teal-600 bg-teal-50 text-teal-700"
                        : "border-slate-200 text-slate-600 hover:border-teal-400"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {message && (
              <div
                className={`rounded-xl p-4 text-sm font-semibold ${
                  success
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-600"
                }`}
                role="status"
              >
                {message}
              </div>
            )}

            <div className="border-t border-slate-100 pt-5">
              <div className="mb-5 flex justify-between">
                <span className="text-sm text-slate-500">
                  Consultation fee
                </span>

                <span className="font-extrabold text-slate-900">
                  ৳{doctor.consultationFee}
                </span>
              </div>

              <button
                type="submit"
                disabled={booking}
                className="w-full rounded-xl bg-teal-600 py-4 font-bold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {booking ? "Booking..." : "Book Appointment"}
              </button>
            </div>
          </form>
        </aside>
      </section>
    </main>
  );
}
