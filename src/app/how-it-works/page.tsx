import Link from "next/link";
import Navbar from "@/components/layout/navbar";
import {
  Search,
  CalendarCheck,
  Stethoscope,
  Video,
  CreditCard,
  ClipboardList,
  ArrowRight,
  ShieldCheck,
  HeartPulse,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Find a Specialist",
    description:
      "Explore doctors by medical specialty, department, location, and consultation fee.",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Explore Doctor Profiles",
    description:
      "Review professional profiles, experience, qualifications, ratings, and available services.",
  },
  {
    number: "03",
    icon: CalendarCheck,
    title: "Book an Appointment",
    description:
      "Choose your preferred appointment date, available time slot, and consultation type.",
  },
  {
    number: "04",
    icon: CreditCard,
    title: "Manage Your Booking",
    description:
      "View your appointment details and manage your booking through your patient dashboard.",
  },
  {
    number: "05",
    icon: Video,
    title: "Attend Your Consultation",
    description:
      "Attend your scheduled consultation online or in person, depending on the selected service.",
  },
  {
    number: "06",
    icon: HeartPulse,
    title: "Stay Connected",
    description:
      "Keep track of appointments and access available healthcare management features.",
  },
];

const features = [
  {
    icon: ShieldCheck,
    title: "Verified Professionals",
    description:
      "Doctor profiles go through an administrative verification process.",
  },
  {
    icon: CalendarCheck,
    title: "Appointment Management",
    description:
      "View appointment schedules, booking information, and appointment status.",
  },
  {
    icon: Stethoscope,
    title: "Specialist Discovery",
    description:
      "Explore different medical departments and find relevant specialists.",
  },
];

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">
      <Navbar />

      {/* HERO */}
      <section className="relative bg-[#f0faf8] px-6 py-24 text-center">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-teal-200/30 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-violet-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-100 bg-white px-5 py-2 text-sm font-semibold text-teal-700 shadow-sm">
            <HeartPulse size={17} />
            Simple Healthcare Journey
          </span>

          <h1 className="mt-8 text-4xl font-extrabold leading-tight md:text-6xl">
            Healthcare Made
            <br />
            <span className="text-teal-600">Simple & Convenient.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-600">
            From discovering specialists to managing appointments, CareSync
            helps you navigate your healthcare journey in a few simple steps.
          </p>

          <Link
            href="/doctors"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-teal-600 px-8 py-4 font-bold text-white shadow-xl shadow-teal-600/20 transition hover:-translate-y-1 hover:bg-teal-700"
          >
            Find a Specialist
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>

      {/* STEPS */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600">
            The Process
          </p>

          <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
            Your Journey in 6 Steps
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-500">
            Follow these simple steps to discover healthcare professionals
            and manage your appointments with CareSync.
          </p>
        </div>

        <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group rounded-3xl border border-slate-100 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-teal-100 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="rounded-2xl bg-teal-50 p-4 text-teal-600 transition group-hover:bg-teal-600 group-hover:text-white">
                    <Icon size={29} />
                  </div>

                  <span className="text-5xl font-black text-slate-100">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-8 text-xl font-bold">{step.title}</h3>

                <p className="mt-4 leading-7 text-slate-500">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* PLATFORM FEATURES */}
      <section className="bg-[#f6faf9] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600">
              Why CareSync
            </p>

            <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
              Everything in One Place
            </h2>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="inline-flex rounded-2xl bg-teal-50 p-4 text-teal-600">
                    <Icon size={30} />
                  </div>

                  <h3 className="mt-7 text-xl font-bold">{feature.title}</h3>

                  <p className="mt-4 leading-7 text-slate-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#102b3a] px-8 py-20 text-center">
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-teal-500/20 blur-3xl" />
          <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />

          <div className="relative">
            <HeartPulse className="mx-auto text-teal-300" size={48} />

            <h2 className="mx-auto mt-7 max-w-3xl text-3xl font-extrabold text-white md:text-5xl">
              Ready to get started?
            </h2>

            <p className="mx-auto mt-6 max-w-xl leading-7 text-slate-300">
              Explore specialists and take the next step in managing your
              healthcare journey.
            </p>

            <Link
              href="/doctors"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-teal-400 px-8 py-4 font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-teal-300"
            >
              Explore Doctors
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-100 px-6 py-8 text-center">
        <p className="text-sm text-slate-400">
          © 2026 CareSync. All rights reserved.
        </p>
      </footer>
    </main>
  );
}