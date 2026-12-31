"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Navbar from "@/components/layout/navbar";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  HeartPulse,
} from "lucide-react";
import { toast } from "sonner";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading) return;

    try {
      setLoading(true);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"}/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to submit your message.");
      }

      toast.success("Your message has been submitted successfully!");

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <section className="bg-[#f0faf8] px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-100 bg-white px-5 py-2 text-sm font-semibold text-teal-700 shadow-sm">
            <MessageCircle size={17} />
            Get in Touch
          </span>

          <h1 className="mt-7 text-4xl font-extrabold md:text-6xl">
            We&apos;re Here to <span className="text-teal-600">Help.</span>
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-500">
            Have a question or need assistance? Contact the CareSync team.
            We&apos;d be happy to hear from you.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600">
            Contact Information
          </p>

          <h2 className="mt-4 text-3xl font-extrabold">
            Let&apos;s start a conversation.
          </h2>

          <p className="mt-5 leading-8 text-slate-500">
            Whether you need help with appointments, accounts, or using
            CareSync, you can reach us through the following channels.
          </p>

          <div className="mt-10 space-y-5">
            {[
              {
                icon: Mail,
                title: "Email Support",
                description: "Contact our support team for assistance.",
                detail: "support@caresync.com",
              },
              {
                icon: Phone,
                title: "Phone Support",
                description: "Our phone support details will be announced soon.",
                detail: "Not currently available",
              },
              {
                icon: Clock,
                title: "Support Hours",
                description: "Online support inquiries can be submitted anytime.",
                detail: "24/7 Form Availability",
              },
              {
                icon: MapPin,
                title: "Location",
                description: "CareSync is an online healthcare platform.",
                detail: "Serving users online",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex gap-5 rounded-2xl border border-slate-100 p-5 transition hover:border-teal-100 hover:shadow-lg"
                >
                  <div className="rounded-xl bg-teal-50 p-4 text-teal-600">
                    <Icon size={25} />
                  </div>
                  <div>
                    <h3 className="font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm text-slate-500">
                      {item.description}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-teal-600">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-100 bg-white p-7 shadow-xl shadow-slate-200/50 md:p-10">
          <div className="mb-8">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600">
              Send a Message
            </p>

            <h2 className="mt-3 text-2xl font-extrabold">
              How can we help you?
            </h2>

            <p className="mt-3 text-sm text-slate-500">
              Fill out the form below to share your question or feedback.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Your Name
                </label>
                <input
                  required
                  maxLength={100}
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none transition focus:border-teal-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  maxLength={254}
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none transition focus:border-teal-500 focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Subject
              </label>
              <input
                required
                maxLength={150}
                value={form.subject}
                onChange={(e) =>
                  setForm({ ...form, subject: e.target.value })
                }
                placeholder="What is this regarding?"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none transition focus:border-teal-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Your Message
              </label>
              <textarea
                required
                maxLength={3000}
                rows={6}
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                placeholder="Write your message here..."
                className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none transition focus:border-teal-500 focus:bg-white"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-teal-600 px-7 py-4 font-bold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send Message"}
              <Send size={18} />
            </button>

            <p className="text-center text-xs text-slate-400">
              Your message will be securely submitted to CareSync.
            </p>
          </form>
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-5 rounded-3xl bg-[#102b3a] p-8 md:flex-row md:items-center md:p-10">
          <div className="rounded-2xl bg-teal-400/15 p-4 text-teal-300">
            <HeartPulse size={32} />
          </div>

          <div>
            <h3 className="text-xl font-bold text-white">
              Need Emergency Medical Help?
            </h3>
            <p className="mt-2 leading-7 text-slate-300">
              CareSync is not an emergency medical service. If you are
              experiencing a medical emergency, contact your local emergency
              services or visit the nearest emergency department immediately.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-100 px-6 py-8 text-center">
        <p className="text-sm text-slate-400">
          © 2026 CareSync. All rights reserved.
        </p>
      </footer>
    </main>
  );
}