"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/navbar";
import {
  ArrowRight,
  ArrowUpRight,
  HeartPulse,
  Brain,
  Baby,
  Bone,
  Stethoscope,
  Activity,
  Star,
  ShieldCheck,
  CalendarCheck,
  CreditCard,
  Video,
  Clock,
  Sparkles,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface Doctor {
  _id: string;
  name: string;
  specialty: string;
  experience: number;
  profileImage: string;
  averageRating: number;
  totalReviews: number;
  location: string;
  consultationFee: number;
  isVerified: boolean;
}

const departments = [
  {
    name: "Cardiology",
    detail: "Heart & cardiovascular care",
    icon: HeartPulse,
    color: "bg-rose-50 text-rose-500",
  },
  {
    name: "Neurology",
    detail: "Brain & nervous system",
    icon: Brain,
    color: "bg-violet-50 text-violet-500",
  },
  {
    name: "Pediatrics",
    detail: "Specialized child care",
    icon: Baby,
    color: "bg-sky-50 text-sky-500",
  },
  {
    name: "Orthopedics",
    detail: "Bones & joint health",
    icon: Bone,
    color: "bg-orange-50 text-orange-500",
  },
  {
    name: "Dermatology",
    detail: "Skin & beauty health",
    icon: Activity,
    color: "bg-pink-50 text-pink-500",
  },
  {
    name: "General Medicine",
    detail: "Everyday healthcare",
    icon: Stethoscope,
    color: "bg-teal-50 text-teal-600",
  },
];

const steps = [
  {
    number: "01",
    icon: Stethoscope,
    title: "Find your specialist",
    description:
      "Explore verified healthcare professionals across different medical departments.",
  },
  {
    number: "02",
    icon: CalendarCheck,
    title: "Choose your appointment",
    description:
      "Select a convenient date, time, and consultation type from available slots.",
  },
  {
    number: "03",
    icon: CreditCard,
    title: "Complete your payment",
    description:
      "Complete the booking payment and receive your appointment reference.",
  },
  {
    number: "04",
    icon: Video,
    title: "Get your consultation",
    description:
      "Attend your scheduled consultation online or in person.",
  },
];

const testimonials = [
  {
    name: "Demo Patient 1",
    role: "Sample Patient",
    rating: 5,
    message:
      "The appointment booking process was simple and convenient. I could explore specialists and manage my appointment in one place.",
  },
  {
    name: "Demo Patient 2",
    role: "Sample Patient",
    rating: 5,
    message:
      "CareSync makes it easier to find specialist information and explore available appointment options.",
  },
  {
    name: "Demo Patient 3",
    role: "Sample Patient",
    rating: 4,
    message:
      "Having appointment information and healthcare guidance together makes navigating the platform straightforward.",
  },
];

export default function Home() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [doctorsLoading, setDoctorsLoading] = useState(true);
  const [totalDoctors, setTotalDoctors] = useState(0);
  const [verifiedDoctors, setVerifiedDoctors] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Fetch featured doctors and homepage statistics
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const response = await fetch(
  `${API_URL}/doctors?limit=100&sort=rating`
);

        const data = await response.json();

        if (response.ok && data.success) {
          const allDoctors: Doctor[] = data.doctors || [];

          const verified = allDoctors.filter(
            (doctor) => doctor.isVerified
          );

          setTotalDoctors(data.totalDoctors || allDoctors.length);
          setVerifiedDoctors(verified.length);
          setDoctors(verified.slice(0, 3));
        }
      } catch (error) {
        console.error("Failed to fetch featured doctors:", error);
      } finally {
        setDoctorsLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  // Automatically change testimonials every five seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial(
        (current) => (current + 1) % testimonials.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const previousTestimonial = () => {
    setCurrentTestimonial((current) =>
      current === 0 ? testimonials.length - 1 : current - 1
    );
  };

  const nextTestimonial = () => {
    setCurrentTestimonial(
      (current) => (current + 1) % testimonials.length
    );
  };

  return (
    <main className="overflow-hidden bg-white text-slate-900">
      <Navbar />

      {/* HERO */}
      <section className="relative bg-[#f0faf8]">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal-200/30 blur-3xl" />
        <div className="absolute -bottom-32 left-0 h-80 w-80 rounded-full bg-violet-200/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
          <div className="animate-fade-up">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-white px-4 py-2 text-sm font-semibold text-teal-700 shadow-sm">
              <Sparkles size={16} />
              A smarter way to manage your health
            </div>

            <h1 className="max-w-2xl text-5xl font-extrabold leading-[1.12] tracking-tight md:text-6xl lg:text-7xl">
              Better Health.
              <br />
              <span className="text-teal-600">Better Together.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              Connect with trusted specialists, book appointments effortlessly,
              and take control of your healthcare journey with CareSync.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/doctors"
                className="group flex items-center gap-3 rounded-full bg-teal-600 px-7 py-4 font-bold text-white shadow-xl shadow-teal-600/20 transition hover:-translate-y-1 hover:bg-teal-700"
              >
                Find a Specialist
                <ArrowUpRight size={19} />
              </Link>

              <Link
                href="/#how-it-works"
                className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-4 font-bold text-slate-700 transition hover:border-teal-500 hover:text-teal-700"
              >
                How It Works <ArrowRight size={18} />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm font-medium text-slate-600">
              <span className="flex items-center gap-2">
                <ShieldCheck size={19} className="text-teal-600" />
                Verified specialists
              </span>
              <span className="flex items-center gap-2">
                <Clock size={19} className="text-teal-600" />
                Easy appointments
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full border-[25px] border-teal-200/50" />

            <div className="relative overflow-hidden rounded-[2.5rem] rounded-br-[8rem] shadow-2xl shadow-teal-900/15">
              <Image
                src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=1000"
                alt="Healthcare professional"
                width={1000}
                height={900}
                unoptimized
                priority
                className="h-[430px] w-full object-cover md:h-[540px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent" />
            </div>

            <div className="animate-float absolute -bottom-8 -left-7 flex items-center gap-4 rounded-2xl bg-white p-5 shadow-xl">
              <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
                <CalendarCheck size={28} />
              </div>
              <div>
                <p className="font-bold">Easy Booking</p>
                <p className="mt-1 text-xs text-slate-500">
                  Your care, on your schedule
                </p>
              </div>
            </div>

            <div className="absolute -right-5 top-12 rounded-2xl bg-white p-4 shadow-xl">
              <div className="flex items-center gap-2">
                <div className="rounded-full bg-amber-50 p-2 text-amber-500">
                  <Star size={19} fill="currentColor" />
                </div>
                <div>
                  <p className="font-extrabold">4.9/5</p>
                  <p className="text-xs text-slate-500">Sample rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH */}
      <section className="relative z-10 mx-auto -mt-1 max-w-6xl px-6">
        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-2xl shadow-slate-200/70 md:p-9">
          <div className="mb-6">
            <p className="text-sm font-bold uppercase tracking-widest text-teal-600">
              Find your care
            </p>
            <h2 className="mt-2 text-2xl font-bold">
              Who are you looking for?
            </h2>
          </div>

          <form
            action="/doctors"
            method="GET"
            className="grid gap-4 md:grid-cols-[1fr_1fr_auto]"
          >
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Specialist or department
              </label>
              <input
                name="specialty"
                placeholder="e.g. Cardiologist"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none transition focus:border-teal-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Location
              </label>
              <input
                name="location"
                placeholder="Enter your city"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none transition focus:border-teal-500 focus:bg-white"
              />
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-8 py-4 font-bold text-white transition hover:bg-teal-700 md:w-auto"
              >
                Search <ArrowRight size={19} />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* DEPARTMENTS */}
      <section id="departments" className="mx-auto max-w-7xl px-6 py-28">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600">
              Explore specialties
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight md:text-5xl">
              Care for every <span className="text-teal-600">need.</span>
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-slate-500">
              From everyday checkups to specialized treatment, discover the
              right healthcare professionals.
            </p>
          </div>

          <Link
            href="/doctors"
            className="flex items-center gap-2 font-bold text-teal-600 hover:text-teal-700"
          >
            Explore all specialties <ArrowRight size={18} />
          </Link>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((department) => {
            const Icon = department.icon;

            return (
              <Link
                href={`/doctors?specialty=${encodeURIComponent(department.name)}`}
                key={department.name}
                className="group rounded-3xl border border-slate-100 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-teal-100 hover:shadow-2xl hover:shadow-teal-900/5"
              >
                <div
                  className={`inline-flex rounded-2xl p-4 ${department.color} transition duration-300 group-hover:scale-110`}
                >
                  <Icon size={29} />
                </div>

                <h3 className="mt-6 text-xl font-bold">{department.name}</h3>
                <p className="mt-2 text-sm text-slate-500">
                  {department.detail}
                </p>

                <div className="mt-7 flex items-center justify-between">
                  <span className="text-sm font-semibold text-teal-600">
                    Explore department
                  </span>
                  <ArrowUpRight
                    size={20}
                    className="text-slate-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-teal-600"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* AI ASSISTANT */}
      <section className="px-6 py-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#102b3a] px-8 py-16 md:px-16">
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-teal-500/20 blur-3xl" />
          <div className="absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />

          <div className="relative grid items-center gap-12 md:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/10 px-4 py-2 text-sm font-semibold text-teal-300">
                <Sparkles size={17} />
                Introducing CareSync AI
              </div>

              <h2 className="mt-7 text-4xl font-extrabold leading-tight text-white md:text-5xl">
                A little guidance for your{" "}
                <span className="text-teal-300">health journey.</span>
              </h2>

              <p className="mt-6 max-w-lg leading-8 text-slate-300">
                Our AI assistant can provide general health information and
                help you explore relevant medical specialties.
              </p>

              <Link
                href="/ai-assistant"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-teal-400 px-7 py-4 font-bold text-slate-950 transition hover:bg-teal-300"
              >
                Explore AI Assistant <ArrowUpRight size={19} />
              </Link>

              <p className="mt-5 text-xs text-slate-400">
                AI guidance is informational only and does not replace
                professional medical advice.
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center gap-3 border-b border-white/10 pb-5">
                  <div className="rounded-xl bg-teal-400 p-3 text-slate-950">
                    <HeartPulse size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-white">
                      CareSync Assistant
                    </p>
                    <p className="mt-1 text-xs text-teal-300">
                      Health information assistant
                    </p>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl rounded-tl-sm bg-white/10 p-4 text-sm leading-6 text-slate-200">
                  Hello! How can I help you explore healthcare information
                  today?
                </div>

                <div className="mt-4 ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-teal-400 p-4 text-sm text-slate-950">
                  I&apos;d like to learn about heart health.
                </div>

                <div className="mt-4 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
                  <MessageCircle size={18} className="text-teal-300" />
                  <span className="text-sm text-slate-400">
                    Ask a health question...
                  </span>
                  <ArrowUpRight className="ml-auto text-teal-300" size={18} />
                </div>
              </div>
              <Sparkles
                className="absolute -right-5 -top-5 text-teal-300"
                size={35}
              />
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="bg-[#f6faf9] px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600">
              Simple and convenient
            </p>
            <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
              Healthcare made easier.
            </h2>
            <p className="mt-4 text-slate-500">
              Four simple steps to get started with CareSync.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="rounded-2xl bg-teal-50 p-4 text-teal-600">
                      <Icon size={30} />
                    </div>
                    <span className="text-5xl font-black text-slate-100">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-8 text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 leading-7 text-slate-500">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED DOCTORS */}
      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600">
              Meet our professionals
            </p>
            <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
              Trusted specialists.
            </h2>
            <p className="mt-4 text-slate-500">
              Discover professionals dedicated to your wellbeing.
            </p>
          </div>

          <Link
            href="/doctors"
            className="flex items-center gap-2 font-bold text-teal-600 hover:gap-3"
          >
            View all doctors <ArrowRight size={19} />
          </Link>
        </div>

        {doctorsLoading ? (
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse overflow-hidden rounded-3xl border border-slate-100"
              >
                <div className="h-72 bg-slate-200" />
                <div className="space-y-4 p-7">
                  <div className="h-5 w-1/2 rounded bg-slate-200" />
                  <div className="h-6 w-3/4 rounded bg-slate-200" />
                  <div className="h-4 w-1/2 rounded bg-slate-200" />
                </div>
              </div>
            ))}
          </div>
        ) : doctors.length === 0 ? (
          <div className="mt-14 rounded-3xl border border-slate-100 bg-[#f0faf8] py-16 text-center">
            <Stethoscope className="mx-auto text-teal-600" size={42} />
            <h3 className="mt-5 text-xl font-bold">
              No featured doctors available
            </h3>
            <p className="mt-2 text-slate-500">
              Please check back later.
            </p>
            <Link
              href="/doctors"
              className="mt-6 inline-flex items-center gap-2 font-bold text-teal-600"
            >
              Browse doctors <ArrowRight size={18} />
            </Link>
          </div>
        ) : (
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {doctors.map((doctor) => (
              <div
                key={doctor._id}
                className="group overflow-hidden rounded-3xl border border-slate-100 bg-white transition hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative overflow-hidden bg-teal-50">
                  {doctor.profileImage ? (
                    <img
                      src={doctor.profileImage}
                      alt={doctor.name}
                      className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-72 items-center justify-center">
                      <Stethoscope size={60} className="text-teal-300" />
                    </div>
                  )}

                  {doctor.isVerified && (
                    <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-bold text-teal-700 shadow-md">
                      <ShieldCheck size={15} />
                      Verified
                    </div>
                  )}
                </div>

                <div className="p-7">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-700">
                      {doctor.specialty}
                    </span>

                    <span className="flex items-center gap-1 text-sm font-bold">
                      <Star
                        size={16}
                        fill="#FBBF24"
                        className="text-amber-400"
                      />
                      {(doctor.averageRating || 0).toFixed(1)}
                      <span className="text-xs font-normal text-slate-400">
                        ({doctor.totalReviews || 0})
                      </span>
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold">{doctor.name}</h3>

                  <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                    <Clock size={16} />
                    {doctor.experience} years experience
                  </p>

                  <p className="mt-2 text-sm text-slate-500">
                    {doctor.location}
                  </p>

                  <p className="mt-3 font-semibold text-teal-700">
                    ৳{doctor.consultationFee} consultation fee
                  </p>

                  <Link
                    href={`/doctors/${doctor._id}`}
                    className="mt-7 flex items-center justify-center gap-2 rounded-xl border border-teal-600 py-3.5 font-bold text-teal-700 transition hover:bg-teal-600 hover:text-white"
                  >
                    View Profile <ArrowUpRight size={18} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* TRUST METRICS */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl rounded-3xl border border-teal-100 bg-[#f0faf8] px-8 py-14 md:px-16">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600">
              CareSync at a glance
            </p>

            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Healthcare, made more accessible.
            </h2>
          </div>

          <div className="mt-12 grid gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <Stethoscope
                size={30}
                className="mx-auto text-teal-600"
              />

              <p className="mt-4 text-4xl font-extrabold text-slate-900">
                {totalDoctors}+
              </p>

              <p className="mt-2 text-sm font-medium text-slate-500">
                Specialist profiles
              </p>
            </div>

            <div>
              <ShieldCheck
                size={30}
                className="mx-auto text-teal-600"
              />

              <p className="mt-4 text-4xl font-extrabold text-slate-900">
                {verifiedDoctors}+
              </p>

              <p className="mt-2 text-sm font-medium text-slate-500">
                Verified specialists in results
              </p>
            </div>

            <div>
              <HeartPulse
                size={30}
                className="mx-auto text-teal-600"
              />

              <p className="mt-4 text-4xl font-extrabold text-slate-900">
                {departments.length}
              </p>

              <p className="mt-2 text-sm font-medium text-slate-500">
                Medical departments
              </p>
            </div>

            <div>
              <CalendarCheck
                size={30}
                className="mx-auto text-teal-600"
              />

              <p className="mt-4 text-4xl font-extrabold text-slate-900">
                {steps.length}
              </p>

              <p className="mt-2 text-sm font-medium text-slate-500">
                Simple booking steps
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL SLIDER */}
      <section className="bg-[#f6faf9] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600">
              Patient experiences
            </p>

            <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
              What patients value.
            </h2>

            <p className="mt-4 text-slate-500">
              A preview of feedback that can be shared through CareSync.
            </p>

            <span className="mt-4 inline-block rounded-full bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-700">
              Sample testimonials — demonstration content
            </span>
          </div>

          <div className="mx-auto mt-14 max-w-3xl rounded-3xl border border-slate-100 bg-white p-8 shadow-lg md:p-12">
            <div className="flex gap-1">
              {Array.from({
                length: testimonials[currentTestimonial].rating,
              }).map((_, index) => (
                <Star
                  key={index}
                  size={20}
                  fill="currentColor"
                  className="text-amber-400"
                />
              ))}
            </div>

            <p className="mt-8 text-xl leading-9 text-slate-700 md:text-2xl">
              &ldquo;{testimonials[currentTestimonial].message}&rdquo;
            </p>

            <div className="mt-9 flex items-center justify-between border-t border-slate-100 pt-7">
              <div>
                <h3 className="font-bold text-slate-900">
                  {testimonials[currentTestimonial].name}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  {testimonials[currentTestimonial].role}
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={previousTestimonial}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-teal-600 hover:bg-teal-600 hover:text-white"
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={nextTestimonial}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-teal-600 hover:bg-teal-600 hover:text-white"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div className="mt-7 flex justify-center gap-2">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.name}
                  type="button"
                  aria-label={`Show testimonial ${index + 1}`}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`h-2.5 rounded-full transition-all ${
                    currentTestimonial === index
                      ? "w-8 bg-teal-600"
                      : "w-2.5 bg-slate-200"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="about" className="px-6 pb-24 pt-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-slate-950 px-8 py-20 text-center">
          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-teal-500/20 blur-3xl" />
          <div className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl" />

          <div className="relative">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-500 text-white">
              <HeartPulse size={32} />
            </div>

            <h2 className="mx-auto mt-8 max-w-3xl text-3xl font-extrabold leading-tight text-white md:text-5xl">
              Your journey to better health starts here.
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-300">
              Make healthcare simpler. Find specialists, book consultations,
              and stay connected with CareSync.
            </p>

            <Link
              href="/register"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-teal-400 px-8 py-4 font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-teal-300"
            >
              Get Started Today <ArrowUpRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-100 bg-white px-6 py-14">
        <div className="mx-auto grid max-w-7xl gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="flex items-center gap-2 text-2xl font-extrabold"
            >
              <HeartPulse className="text-teal-600" size={29} />
              Care<span className="text-teal-600">Sync</span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-500">
              Connecting patients with trusted healthcare professionals and
              making healthcare easier to manage.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-bold text-slate-900">Explore</h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-slate-500">
              <Link href="/doctors" className="hover:text-teal-600">
                Find Specialists
              </Link>

              <Link href="/#departments" className="hover:text-teal-600">
                Departments
              </Link>

              <Link href="/#how-it-works" className="hover:text-teal-600">
                How It Works
              </Link>

              <Link href="/about" className="hover:text-teal-600">
                About Us
              </Link>

              <Link href="/contact" className="hover:text-teal-600">
                Contact Us
              </Link>
            </div>
          </div>

          {/* Account */}
          <div>
            <h3 className="font-bold text-slate-900">Account</h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-slate-500">
              <Link href="/login" className="hover:text-teal-600">
                Log In
              </Link>

              <Link href="/register" className="hover:text-teal-600">
                Create Account
              </Link>

              <Link href="/ai-assistant" className="hover:text-teal-600">
                AI Assistant
              </Link>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-bold text-slate-900">Follow Us</h3>

            <p className="mt-5 text-sm leading-6 text-slate-500">
              Stay connected with CareSync for healthcare updates and
              announcements.
            </p>

            <div className="mt-5 flex gap-3">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-xs font-bold text-slate-600 transition hover:border-teal-600 hover:bg-teal-600 hover:text-white"
              >
                f
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-xs font-bold text-slate-600 transition hover:border-teal-600 hover:bg-teal-600 hover:text-white"
              >
                IG
              </a>

              <a
                href="https://x.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-xs font-bold text-slate-600 transition hover:border-teal-600 hover:bg-teal-600 hover:text-white"
              >
                X
              </a>
            </div>
          </div>
        </div>

        {/* Copyright and Disclaimer */}
        <div className="mx-auto mt-12 max-w-7xl border-t border-slate-100 pt-7 text-center">
          <p className="text-sm text-slate-500">
            © 2026 CareSync. All rights reserved.
          </p>

          <p className="mx-auto mt-3 max-w-3xl text-xs leading-6 text-slate-400">
            CareSync provides healthcare navigation and booking services, not
            medical diagnosis or emergency care. Always consult a qualified
            healthcare professional for medical advice.
          </p>
        </div>
      </footer>
    </main>
  );
}