"use client";

import { useState } from "react";
import Link from "next/link";
import { HeartPulse, Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "Find Doctors", href: "/doctors" },
  { label: "Departments", href: "/#departments" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "About", href: "/#about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-lg shadow-teal-600/20">
            <HeartPulse size={25} />
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-slate-900">
            Care<span className="text-teal-600">Sync</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 text-sm font-semibold text-slate-600 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-teal-600"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="rounded-full px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
          >
            Log In
          </Link>
          <Link
            href="/register"
            className="flex items-center gap-2 rounded-full bg-teal-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-teal-600/20 transition hover:bg-teal-700"
          >
            Get Started <ArrowUpRight size={17} />
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-xl bg-slate-50 p-3 text-slate-700 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-100 bg-white px-6 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-semibold text-slate-700 transition hover:text-teal-600"
              >
                {link.label}
              </Link>
            ))}

            <hr className="border-slate-100" />

            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="font-semibold text-slate-700"
            >
              Log In
            </Link>

            <Link
              href="/register"
              onClick={() => setOpen(false)}
              className="rounded-xl bg-teal-600 px-5 py-3 text-center font-bold text-white"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}