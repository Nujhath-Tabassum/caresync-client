"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/navbar";
import {
  Search,
  MapPin,
  Star,
  Clock,
  ShieldCheck,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Stethoscope,
} from "lucide-react";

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
  isVerified: boolean;
}

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [specialty, setSpecialty] = useState("");
  const [location, setLocation] = useState("");
  const [minFee, setMinFee] = useState("");
  const [maxFee, setMaxFee] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams({
      page: String(page),
      limit: "9",
      sort,
    });

    if (specialty) params.set("specialty", specialty);
    if (location) params.set("location", location);
    if (minFee) params.set("minFee", minFee);
    if (maxFee) params.set("maxFee", maxFee);

    const fetchDoctors = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/doctors?${params.toString()}`
        );

        if (!response.ok) {
          throw new Error("Unable to load doctors.");
        }

        const data = await response.json();

        setDoctors(data.doctors || []);
        setTotalPages(data.totalPages || 1);
      } catch {
        setError("Could not connect to the server. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, [specialty, location, minFee, maxFee, sort, page]);

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPage(1);
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-[#f0faf8] px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <p className="font-bold uppercase tracking-widest text-teal-600">
            Find your healthcare professional
          </p>

          <h1 className="mt-4 text-4xl font-extrabold text-slate-900 md:text-5xl">
            Find the right <span className="text-teal-600">specialist.</span>
          </h1>

          <p className="mt-5 max-w-2xl leading-7 text-slate-600">
            Explore verified healthcare professionals and find the care
            that suits your needs.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <form
          onSubmit={handleSearch}
          className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm"
        >
          <div className="mb-6 flex items-center gap-2">
            <SlidersHorizontal className="text-teal-600" />
            <h2 className="text-xl font-bold">Find your specialist</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            <input
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              placeholder="Specialty"
              className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-teal-500"
            />

            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location"
              className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-teal-500"
            />

            <input
              type="number"
              min="0"
              value={minFee}
              onChange={(e) => setMinFee(e.target.value)}
              placeholder="Minimum fee"
              className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-teal-500"
            />

            <input
              type="number"
              min="0"
              value={maxFee}
              onChange={(e) => setMaxFee(e.target.value)}
              placeholder="Maximum fee"
              className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-teal-500"
            />

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 font-bold text-white transition hover:bg-teal-700"
            >
              <Search size={19} />
              Search
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-500">
              Filter verified specialists by your preferences.
            </p>

            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setPage(1);
              }}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold outline-none"
            >
              <option value="newest">Newest first</option>
              <option value="feeLow">Fee: Low to High</option>
              <option value="feeHigh">Fee: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </form>

        <div className="mb-7 mt-12">
          <h2 className="text-2xl font-extrabold text-slate-900">
            Available Specialists
          </h2>
          <p className="mt-2 text-slate-500">
            Find a professional for your healthcare needs.
          </p>
        </div>

        {loading ? (
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="h-80 animate-pulse rounded-3xl bg-slate-200"
              />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl bg-white p-12 text-center">
            <p className="font-semibold text-red-500">{error}</p>
            <button
              onClick={() => setPage((current) => current)}
              className="mt-4 font-bold text-teal-600"
            >
              Try again
            </button>
          </div>
        ) : doctors.length === 0 ? (
          <div className="rounded-3xl bg-white px-6 py-20 text-center">
            <Stethoscope className="mx-auto text-teal-600" size={45} />
            <h3 className="mt-5 text-xl font-bold">No specialists found</h3>
            <p className="mt-2 text-slate-500">
              Try changing your search filters.
            </p>
          </div>
        ) : (
          <>
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {doctors.map((doctor) => (
                <article
                  key={doctor._id}
                  className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative flex h-56 items-center justify-center bg-teal-50">
                    {doctor.profileImage ? (
                      <Image
                        src={doctor.profileImage}
                        alt={doctor.name}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    ) : (
                      <Stethoscope size={65} className="text-teal-300" />
                    )}

                    <span className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-white px-3 py-2 text-xs font-bold text-teal-700 shadow-sm">
                      <ShieldCheck size={14} />
                      Verified
                    </span>
                  </div>

                  <div className="p-6">
                    <span className="rounded-full bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-700">
                      {doctor.specialty}
                    </span>

                    <h3 className="mt-5 text-xl font-bold text-slate-900">
                      {doctor.name}
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                      {doctor.qualifications?.join(", ")}
                    </p>

                    <div className="mt-5 space-y-3 text-sm text-slate-600">
                      <p className="flex items-center gap-2">
                        <Clock size={17} className="text-teal-600" />
                        {doctor.experience} years experience
                      </p>

                      <p className="flex items-center gap-2">
                        <MapPin size={17} className="text-teal-600" />
                        {doctor.location}
                      </p>

                      <p className="flex items-center gap-2">
                        <Star
                          size={17}
                          className="fill-amber-400 text-amber-400"
                        />
                        {doctor.totalReviews > 0
                          ? `${doctor.averageRating.toFixed(1)} (${doctor.totalReviews} reviews)`
                          : "No reviews yet"}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                      <div>
                        <p className="text-xs text-slate-400">Consultation fee</p>
                        <p className="mt-1 text-xl font-extrabold text-teal-700">
                          ৳{doctor.consultationFee}
                        </p>
                      </div>

                      <Link
                        href={`/doctors/${doctor._id}`}
                        className="rounded-xl bg-teal-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-700"
                      >
                        View Profile
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 flex items-center justify-center gap-5">
              <button
                disabled={page <= 1}
                onClick={() => setPage((current) => current - 1)}
                className="rounded-xl border border-slate-200 bg-white p-3 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Previous page"
              >
                <ChevronLeft />
              </button>

              <span className="font-semibold text-slate-600">
                Page {page} of {totalPages}
              </span>

              <button
                disabled={page >= totalPages}
                onClick={() => setPage((current) => current + 1)}
                className="rounded-xl border border-slate-200 bg-white p-3 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Next page"
              >
                <ChevronRight />
              </button>
            </div>
          </>
        )}
      </section>
    </main>
  );
}