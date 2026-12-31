import Link from "next/link";
import Navbar from "@/components/layout/navbar";
import {
  HeartPulse,
  ShieldCheck,
  Users,
  Stethoscope,
  Target,
  Eye,
  ArrowRight,
  CalendarCheck,
  Activity,
} from "lucide-react";

const values = [
  {
    icon: HeartPulse,
    title: "Patient First",
    description:
      "We put patients at the center of every decision and aim to make healthcare more accessible and convenient.",
  },
  {
    icon: ShieldCheck,
    title: "Trust & Safety",
    description:
      "We prioritize trustworthy healthcare information and verification of healthcare professionals.",
  },
  {
    icon: Users,
    title: "Better Connections",
    description:
      "We connect patients and healthcare professionals through a simple and organized digital platform.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">
      <Navbar />

      {/* HERO */}
      <section className="relative bg-[#f0faf8] px-6 py-24 text-center">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-teal-200/30 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-violet-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-100 bg-white px-5 py-2 text-sm font-semibold text-teal-700 shadow-sm">
            <HeartPulse size={17} />
            About CareSync
          </span>

          <h1 className="mt-8 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            Making Healthcare
            <br />
            <span className="text-teal-600">Better Together.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-600">
            CareSync is designed to make healthcare easier by connecting
            patients with trusted specialists and simplifying the appointment
            booking experience.
          </p>

          <Link
            href="/doctors"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-teal-600 px-8 py-4 font-bold text-white shadow-xl shadow-teal-600/20 transition hover:-translate-y-1 hover:bg-teal-700"
          >
            Explore Specialists
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600">
            Who We Are
          </p>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
            Healthcare, simplified for everyone.
          </h2>

          <p className="mt-6 leading-8 text-slate-500">
            CareSync is a digital healthcare platform that helps people
            discover medical specialists, explore healthcare departments, and
            manage appointments conveniently.
          </p>

          <p className="mt-4 leading-8 text-slate-500">
            We bring essential healthcare services together in one place,
            helping patients navigate their healthcare journey with greater
            convenience and confidence.
          </p>

          <div className="mt-8 flex flex-wrap gap-5">
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-teal-600" size={23} />
              <span className="font-semibold text-slate-700">
                Trusted Profiles
              </span>
            </div>

            <div className="flex items-center gap-3">
              <CalendarCheck className="text-teal-600" size={23} />
              <span className="font-semibold text-slate-700">
                Easy Booking
              </span>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-teal-100/70 blur-2xl" />

          <div className="relative grid grid-cols-2 gap-5">
            <div className="rounded-3xl bg-[#f0faf8] p-8">
              <Stethoscope size={36} className="text-teal-600" />
              <h3 className="mt-6 text-xl font-bold">Specialist Care</h3>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Discover healthcare professionals across different
                specialties.
              </p>
            </div>

            <div className="mt-12 rounded-3xl bg-[#f6faf9] p-8">
              <HeartPulse size={36} className="text-teal-600" />
              <h3 className="mt-6 text-xl font-bold">Patient Support</h3>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Keep your appointments and healthcare journey organized.
              </p>
            </div>

            <div className="rounded-3xl bg-[#f6faf9] p-8">
              <Activity size={36} className="text-teal-600" />
              <h3 className="mt-6 text-xl font-bold">Digital Healthcare</h3>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Access convenient healthcare services through technology.
              </p>
            </div>

            <div className="mt-12 rounded-3xl bg-[#f0faf8] p-8">
              <CalendarCheck size={36} className="text-teal-600" />
              <h3 className="mt-6 text-xl font-bold">Simple Booking</h3>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Choose suitable appointment dates and available time slots.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="bg-[#f6faf9] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600">
              Our Purpose
            </p>

            <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
              Our Mission & Vision
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-500">
              Building a more connected and convenient healthcare experience
              through technology.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-100 bg-white p-9 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
              <div className="inline-flex rounded-2xl bg-teal-50 p-4 text-teal-600">
                <Target size={32} />
              </div>

              <h3 className="mt-7 text-2xl font-bold">Our Mission</h3>

              <p className="mt-4 leading-8 text-slate-500">
                To simplify access to healthcare by connecting patients with
                specialists, making appointment booking convenient, and
                providing useful digital healthcare services.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-100 bg-white p-9 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
              <div className="inline-flex rounded-2xl bg-teal-50 p-4 text-teal-600">
                <Eye size={32} />
              </div>

              <h3 className="mt-7 text-2xl font-bold">Our Vision</h3>

              <p className="mt-4 leading-8 text-slate-500">
                To create a connected healthcare ecosystem where people can
                confidently discover healthcare professionals and manage
                their healthcare needs in one place.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600">
            What Matters to Us
          </p>

          <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
            The Values Behind CareSync
          </h2>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <div
                key={value.title}
                className="group rounded-3xl border border-slate-100 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-teal-100 hover:shadow-xl"
              >
                <div className="inline-flex rounded-2xl bg-teal-50 p-4 text-teal-600 transition group-hover:bg-teal-600 group-hover:text-white">
                  <Icon size={30} />
                </div>

                <h3 className="mt-7 text-xl font-bold">{value.title}</h3>

                <p className="mt-4 leading-7 text-slate-500">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#102b3a] px-8 py-20 text-center">
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-teal-500/20 blur-3xl" />
          <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />

          <div className="relative">
            <HeartPulse className="mx-auto text-teal-300" size={48} />

            <h2 className="mx-auto mt-7 max-w-3xl text-3xl font-extrabold leading-tight text-white md:text-5xl">
              Your journey to better healthcare starts here.
            </h2>

            <p className="mx-auto mt-6 max-w-xl leading-7 text-slate-300">
              Discover specialists, explore healthcare services, and make
              managing appointments easier with CareSync.
            </p>

            <Link
              href="/register"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-teal-400 px-8 py-4 font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-teal-300"
            >
              Get Started
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-100 bg-white px-6 py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
          <Link href="/" className="flex items-center gap-2 text-2xl font-extrabold">
            <HeartPulse className="text-teal-600" size={28} />
            Care<span className="text-teal-600">Sync</span>
          </Link>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-500">
            <Link href="/" className="hover:text-teal-600">
              Home
            </Link>
            <Link href="/doctors" className="hover:text-teal-600">
              Specialists
            </Link>
            <Link href="/contact" className="hover:text-teal-600">
              Contact
            </Link>
          </div>

          <p className="text-xs text-slate-400">
            © 2026 CareSync. All rights reserved.
          </p>
        </div>

        <p className="mx-auto mt-8 max-w-7xl border-t border-slate-100 pt-6 text-center text-xs leading-6 text-slate-400">
          CareSync provides healthcare navigation and booking services. It
          does not replace professional medical advice or emergency care.
        </p>
      </footer>
    </main>
  );
}