"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Heart,
  MapPin,
  Star,
  ArrowRight,
  Trash2,
  Stethoscope,
} from "lucide-react";
import { toast } from "sonner";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface Doctor {
  _id: string;
  name: string;
  profileImage?: string;
  specialty: string;
  qualifications?: string;
  experience?: number;
  consultationFee: number;
  location?: string;
  hospital?: string;
  averageRating?: number;
  totalReviews?: number;
}

export default function SavedSpecialistsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState<string | null>(null);

  const fetchSavedDoctors = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/doctors/saved`, {
        method: "GET",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load saved specialists.");
      }

      setDoctors(data.doctors || []);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to load saved specialists."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSavedDoctors();
  }, []);

  const handleRemove = async (doctorId: string) => {
    try {
      setRemovingId(doctorId);

      const response = await fetch(
        `${API_URL}/doctors/saved/${doctorId}`,
        {
          method: "POST",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to remove specialist.");
      }

      setDoctors((previous) =>
        previous.filter((doctor) => doctor._id !== doctorId)
      );

      toast.success("Specialist removed from your saved list.");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to remove specialist."
      );
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <main className="min-h-screen w-full px-4 pb-10 pt-24 sm:px-6 md:px-8 md:pt-10 lg:px-10">
        <div className="w-full">

          {/* Heading */}
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-teal-700 dark:text-teal-400">
                <Heart size={18} />
                <span>MY COLLECTION</span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white lg:text-4xl">
                Saved Specialists
              </h1>

              <p className="mt-2 text-base text-slate-500 dark:text-slate-400">
                Quickly access the specialists you are interested in.
              </p>
            </div>

            <Link
              href="/doctors"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
            >
              Find More Specialists
              <ArrowRight size={17} />
            </Link>
          </div>

          {/* Saved Count */}
          {!loading && (
            <div className="mb-6 inline-flex items-center gap-2 rounded-xl border border-teal-100 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <Heart size={18} className="fill-teal-600 text-teal-600" />

              {doctors.length} Saved{" "}
              {doctors.length === 1 ? "Specialist" : "Specialists"}
            </div>
          )}

          {/* Loading State */}
          {loading ? (
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="h-64 animate-pulse rounded-2xl bg-white shadow-sm dark:bg-slate-800"
                />
              ))}
            </div>
          ) : doctors.length === 0 ? (
            /* Empty State */
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center shadow-sm dark:border-slate-700 dark:bg-slate-800">
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-teal-50 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400">
                <Heart size={36} />
              </div>

              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                No Saved Specialists Yet
              </h2>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500 dark:text-slate-400">
                You haven't saved any specialists. Explore doctors and save
                the ones you would like to visit later.
              </p>

              <Link
                href="/doctors"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
              >
                Find Specialists
                <ArrowRight size={17} />
              </Link>
            </div>
          ) : (
            /* Doctor Cards */
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              {doctors.map((doctor) => (
                <div
                  key={doctor._id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800 sm:flex-row"
                >
                  {/* Doctor Image */}
                  <div className="relative h-52 shrink-0 bg-teal-50 sm:h-auto sm:w-44 lg:w-52 dark:bg-slate-700">
                    {doctor.profileImage ? (
                      <img
                        src={doctor.profileImage}
                        alt={doctor.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full min-h-52 items-center justify-center">
                        <Stethoscope
                          size={55}
                          className="text-teal-600 dark:text-teal-400"
                        />
                      </div>
                    )}

                    <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-teal-700 shadow-sm">
                      <Heart size={13} className="fill-teal-600" />
                      Saved
                    </span>
                  </div>

                  {/* Doctor Details */}
                  <div className="flex min-w-0 flex-1 flex-col p-5">
                    <h2 className="truncate text-lg font-bold text-slate-900 dark:text-white">
                      {doctor.name}
                    </h2>

                    <p className="mt-1 text-sm font-semibold text-teal-700 dark:text-teal-400">
                      {doctor.specialty}
                    </p>

                    {doctor.qualifications && (
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {doctor.qualifications}
                      </p>
                    )}

                    {/* Details */}
                    <div className="mt-4 space-y-2 text-sm text-slate-500 dark:text-slate-400">
                      {doctor.location && (
                        <p className="flex items-center gap-2">
                          <MapPin size={15} className="shrink-0 text-teal-600" />
                          <span className="truncate">{doctor.location}</span>
                        </p>
                      )}

                      {doctor.experience !== undefined && (
                        <p>{doctor.experience} years of experience</p>
                      )}

                      <p className="flex items-center gap-2">
                        <Star
                          size={15}
                          className="fill-amber-400 text-amber-400"
                        />
                        {doctor.averageRating?.toFixed(1) || "New"}
                        {doctor.totalReviews
                          ? ` (${doctor.totalReviews} reviews)`
                          : ""}
                      </p>
                    </div>

                    {/* Fee and Remove */}
                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-700">
                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Consultation Fee
                        </p>

                        <p className="text-lg font-bold text-slate-900 dark:text-white">
                          ৳{doctor.consultationFee}
                        </p>
                      </div>

                      <button
                        onClick={() => handleRemove(doctor._id)}
                        disabled={removingId === doctor._id}
                        aria-label={`Remove ${doctor.name} from saved specialists`}
                        className="flex items-center gap-2 rounded-lg border border-rose-200 px-3 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-rose-900 dark:hover:bg-rose-950/30"
                      >
                        <Trash2 size={16} />
                        {removingId === doctor._id ? "Removing..." : "Remove"}
                      </button>
                    </div>

                    {/* View Profile */}
                    <Link
                      href={`/doctors/${doctor._id}`}
                      className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
                    >
                      View Profile
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}