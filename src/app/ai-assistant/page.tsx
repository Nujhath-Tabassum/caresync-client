"use client";

import Link from "next/link";
import { useState, FormEvent, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import Navbar from "@/components/layout/navbar";
import {
  Bot,
  BrainCircuit,
  ShieldCheck,
  Stethoscope,
  ArrowRight,
  Sparkles,
  Send,
  User,
  Loader2,
  RotateCcw,
  AlertTriangle,
} from "lucide-react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const suggestions = [
  "Which specialist should I consult for frequent headaches?",
  "What does a cardiologist treat?",
  "Which department handles skin conditions?",
  "How can I prepare for a doctor appointment?",
];

const features = [
  {
    icon: BrainCircuit,
    title: "Understand Your Needs",
    description:
      "Describe your health concerns and get general guidance about relevant medical departments.",
  },
  {
    icon: Stethoscope,
    title: "Find Relevant Specialists",
    description:
      "Explore specialists based on your healthcare needs and concerns.",
  },
  {
    icon: ShieldCheck,
    title: "Health Guidance",
    description:
      "Learn general health information and when professional medical care may be appropriate.",
  },
];

const API =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const initialMessage: ChatMessage = {
  role: "assistant",
  content:
    "Hello! I'm the CareSync AI Assistant. I can help you understand general health topics and explore which medical department may be relevant. What would you like to know?",
};

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    initialMessage,
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (
    event?: FormEvent,
    suggestedMessage?: string
  ) => {
    event?.preventDefault();

    const message = (suggestedMessage || input).trim();

    if (!message || loading) return;

    if (message.length > 2000) {
      setError("Please keep your message under 2000 characters.");
      return;
    }

    setError("");
    setInput("");

    setMessages((previous) => [
      ...previous,
      { role: "user", content: message },
    ]);

    setLoading(true);

    try {
      const response = await fetch(`${API}/ai/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ message }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          throw new Error(
            "Please log in with your patient account to use the AI assistant."
          );
        }

        throw new Error(
          data.message || "Unable to get a response. Please try again."
        );
      }

      if (!data.reply) {
        throw new Error("The assistant returned an empty response.");
      }

      setMessages((previous) => [
        ...previous,
        { role: "assistant", content: data.reply },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const resetChat = () => {
    setMessages([initialMessage]);
    setInput("");
    setError("");
  };

  return (
    <main className="min-h-screen bg-[#f0faf8] text-slate-900">
      <Navbar />

      <section className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-start gap-10 lg:grid-cols-2">
            {/* Introduction */}
            <div className="pt-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold text-teal-700">
                <Sparkles size={16} />
                AI-Powered Healthcare
              </span>

              <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl">
                Your Personal{" "}
                <span className="text-teal-600">Healthcare</span> Guide
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                Ask general health questions, learn about medical
                departments, and get help navigating your healthcare
                journey through CareSync.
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

              <div className="mt-10 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <BrainCircuit className="text-teal-600" size={27} />
                  <h3 className="mt-3 font-bold">AI Assistance</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    General health information
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <Stethoscope className="text-teal-600" size={27} />
                  <h3 className="mt-3 font-bold">Specialist Guidance</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Explore medical departments
                  </p>
                </div>
              </div>
            </div>

            {/* AI Chat */}
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-100 p-5">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-teal-100 p-3 text-teal-700">
                    <Bot size={27} />
                  </div>

                  <div>
                    <h2 className="font-bold">
                      CareSync AI Assistant
                    </h2>
                    <p className="text-xs text-slate-500">
                      Healthcare guidance assistant
                    </p>
                  </div>
                </div>

                <button
                  onClick={resetChat}
                  disabled={loading}
                  title="Start a new conversation"
                  className="rounded-lg p-2 text-slate-500 transition hover:bg-teal-50 hover:text-teal-700 disabled:opacity-40"
                >
                  <RotateCcw size={19} />
                </button>
              </div>

              {/* Messages */}
              <div className="flex h-[430px] flex-col overflow-y-auto bg-[#f8fcfb] p-4 sm:p-5">
                <div className="space-y-5">
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={`flex gap-3 ${
                        message.role === "user"
                          ? "justify-end"
                          : "justify-start"
                      }`}
                    >
                      {message.role === "assistant" && (
                        <div className="mt-1 h-9 w-9 shrink-0 rounded-full bg-teal-100 p-2 text-teal-700">
                          <Bot size={20} />
                        </div>
                      )}

                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-7 ${
                          message.role === "user"
                            ? "whitespace-pre-wrap rounded-tr-sm bg-teal-600 text-white"
                            : "rounded-tl-sm border border-slate-100 bg-white text-slate-700 shadow-sm"
                        }`}
                      >
                        {message.role === "assistant" ? (
                          <ReactMarkdown
                            components={{
                              p: ({ children }) => (
                                <p className="mb-2 last:mb-0">
                                  {children}
                                </p>
                              ),
                              strong: ({ children }) => (
                                <strong className="font-bold text-slate-900">
                                  {children}
                                </strong>
                              ),
                              ul: ({ children }) => (
                                <ul className="my-2 list-disc space-y-1 pl-5">
                                  {children}
                                </ul>
                              ),
                              ol: ({ children }) => (
                                <ol className="my-2 list-decimal space-y-1 pl-5">
                                  {children}
                                </ol>
                              ),
                              li: ({ children }) => (
                                <li className="pl-1">{children}</li>
                              ),
                              h1: ({ children }) => (
                                <h1 className="mb-2 mt-3 text-lg font-bold text-slate-900">
                                  {children}
                                </h1>
                              ),
                              h2: ({ children }) => (
                                <h2 className="mb-2 mt-3 text-base font-bold text-slate-900">
                                  {children}
                                </h2>
                              ),
                              h3: ({ children }) => (
                                <h3 className="mb-2 mt-3 font-bold text-slate-900">
                                  {children}
                                </h3>
                              ),
                            }}
                          >
                            {message.content}
                          </ReactMarkdown>
                        ) : (
                          message.content
                        )}
                      </div>

                      {message.role === "user" && (
                        <div className="mt-1 h-9 w-9 shrink-0 rounded-full bg-slate-200 p-2 text-slate-600">
                          <User size={20} />
                        </div>
                      )}
                    </div>
                  ))}

                  {loading && (
                    <div className="flex items-center gap-3">
                      <div className="rounded-full bg-teal-100 p-2 text-teal-700">
                        <Bot size={20} />
                      </div>

                      <div className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm text-slate-500 shadow-sm">
                        <Loader2
                          size={16}
                          className="animate-spin"
                        />
                        Thinking...
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>
              </div>

              {/* Suggestions */}
              {messages.length === 1 && (
                <div className="border-t border-slate-100 p-4">
                  <p className="mb-3 text-xs font-semibold text-slate-500">
                    TRY ASKING
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {suggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        onClick={() =>
                          sendMessage(undefined, suggestion)
                        }
                        disabled={loading}
                        className="rounded-full border border-teal-100 bg-teal-50 px-3 py-2 text-left text-xs text-teal-700 transition hover:bg-teal-100 disabled:opacity-50"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input */}
              <div className="border-t border-slate-100 p-4">
                {error && (
                  <div className="mb-3 rounded-xl bg-red-50 p-3 text-sm text-red-700">
                    {error}

                    {error.toLowerCase().includes("log in") && (
                      <Link
                        href="/login"
                        className="ml-1 font-semibold underline"
                      >
                        Login
                      </Link>
                    )}
                  </div>
                )}

                <form
                  onSubmit={sendMessage}
                  className="flex gap-2"
                >
                  <input
                    value={input}
                    onChange={(event) =>
                      setInput(event.target.value)
                    }
                    placeholder="Ask a general health question..."
                    maxLength={2000}
                    disabled={loading}
                    className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100 disabled:opacity-60"
                  />

                  <button
                    type="submit"
                    disabled={!input.trim() || loading}
                    className="flex items-center justify-center rounded-xl bg-teal-600 px-4 text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Send size={19} />
                  </button>
                </form>

                <p className="mt-2 text-center text-xs text-slate-400">
                  General information only. Do not share private medical
                  or personal information.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Health Notice */}
      <section className="px-4 pb-12 sm:px-6">
        <div className="mx-auto flex max-w-6xl gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <AlertTriangle
            className="mt-1 shrink-0 text-amber-600"
            size={23}
          />

          <div>
            <h3 className="font-bold text-amber-800">
              Important Health Notice
            </h3>

            <p className="mt-1 text-sm leading-6 text-amber-700">
              The AI assistant provides general information only. It
              cannot diagnose conditions, prescribe treatment, or replace
              a qualified healthcare professional. For urgent or
              emergency concerns, contact local emergency services
              immediately.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="font-semibold text-teal-600">
              WHAT YOU CAN DO
            </span>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Smarter Healthcare Navigation
            </h2>

            <p className="mt-4 leading-7 text-slate-500">
              Explore healthcare information and find the right
              direction for your healthcare journey.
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

                  <h3 className="text-xl font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#102b3a] px-6 py-16 text-center text-white">
        <h2 className="text-3xl font-bold">
          Find the Right Specialist Today
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-300">
          Explore verified specialists and book appointments through
          CareSync.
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