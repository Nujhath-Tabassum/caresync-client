import Link from "next/link";
import Navbar from "@/components/layout/navbar";
import {
  Bot,
  BrainCircuit,
  MessageCircle,
  ShieldCheck,
  Stethoscope,
  ArrowRight,
  Sparkles,
  Clock,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "Understand Your Needs",
    description:
      "Describe your health concerns and get guidance on which medical department may be relevant.",
  },
  {
    icon: Stethoscope,
    title: "Find Relevant Specialists",
    description:
      "Discover specialists based on your symptoms and healthcare needs.",
  },
  {
    icon: ShieldCheck,
    title: "Health Guidance",
    description:
      "Get general health information with clear reminders about when to seek professional care.",
  },
];

export default function AIAssistantPage() {
  return (
    <main className="min-h-screen bg-[#f0faf8] text-slate-900">
      <Navbar />

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold text-teal-700">
                <Sparkles size={16} />
                AI-Powered Healthcare
              </span>

              <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl">
                Your Personal{" "}
                <span className="text-teal-600">Healthcare</span> Guide
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                Get help understanding your healthcare needs, exploring
                relevant medical departments, and finding the right
                specialists through CareSync.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/doctors"
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3 font-semibold text-white transition hover:bg-teal-700"
                >
                  Find Specialists
                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="/how-it-works"
                  className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:border-teal-600 hover:text-teal-700"
                >
                  How It Works
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
              <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
                <div className="rounded-2xl bg-teal-100 p-3 text-teal-700">
                  <Bot size={30} />
                </div>

                <div>
                  <h2 className="text-lg font-bold">CareSync AI Assistant</h2>
                  <p className="text-sm text-slate-500">
                    Healthcare guidance assistant
                  </p>
                </div>
              </div>

              <div className="py-10 text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                  <MessageCircle size={38} />
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  Coming Soon!
                </h3>

                <p className="mx-auto mt-3 max-w-sm leading-7 text-slate-500">
                  Our AI assistant is currently under development. Soon,
                  you will be able to explore healthcare guidance directly
                  through CareSync.
                </p>

                <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-sm font-medium text-amber-700">
                  <Clock size={16} />
                  Integration in progress
                </div>
              </div>

              <div className="rounded-xl bg-[#f0faf8] p-4 text-sm leading-6 text-slate-600">
                <div className="flex items-center gap-2 font-semibold text-teal-700">
                  <ShieldCheck size={17} />
                  Important Health Notice
                </div>
                <p className="mt-2">
                  AI guidance is not a medical diagnosis and cannot replace
                  advice from a qualified healthcare professional.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="font-semibold text-teal-600">
              WHAT TO EXPECT
            </span>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Smarter Healthcare Navigation
            </h2>

            <p className="mt-4 leading-7 text-slate-500">
              The CareSync AI assistant is being developed to make
              navigating healthcare simpler and more accessible.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-teal-50 p-4 text-teal-600">
                    <Icon size={28} />
                  </div>

                  <h3 className="text-xl font-bold">{feature.title}</h3>

                  <p className="mt-3 leading-7 text-slate-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#102b3a] px-6 py-16 text-center text-white">
        <h2 className="text-3xl font-bold">
          Find the Right Specialist Today
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-300">
          While our AI assistant is being developed, you can already
          explore specialists and book appointments through CareSync.
        </p>

        <Link
          href="/doctors"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-teal-600 px-7 py-3 font-semibold text-white transition hover:bg-teal-700"
        >
          Explore Doctors
          <ArrowRight size={18} />
        </Link>
      </section>

      <footer className="border-t border-slate-200 bg-white px-6 py-6 text-center text-sm text-slate-500">
        © 2026 CareSync. All rights reserved.
      </footer>
    </main>
  );
}