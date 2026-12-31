"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  HeartPulse,
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  User,
  CalendarDays,
  LayoutDashboard,
  LogOut,
  Sun,
  Moon,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Toaster, toast } from "sonner";

const links = [
  { label: "Home", href: "/" },
  { label: "Find Doctors", href: "/doctors" },
  { label: "Departments", href: "/#departments" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "AI Health Assistant", href: "/ai-assistant" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [themeLoaded, setThemeLoaded] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("caresync-theme");

    const initialTheme = savedTheme === "dark" ? "dark" : "light";

    setTheme(initialTheme);

    document.documentElement.classList.toggle(
      "dark",
      initialTheme === "dark"
    );

    setThemeLoaded(true);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";

    setTheme(nextTheme);

    localStorage.setItem("caresync-theme", nextTheme);

    document.documentElement.classList.toggle(
      "dark",
      nextTheme === "dark"
    );
  };

  const dashboardPath =
    user?.role === "Admin"
      ? "/dashboard/admin"
      : user?.role === "Operator"
        ? "/dashboard/operator"
        : "/dashboard/patient";

  const dashboardLabel =
    user?.role === "Operator" ? "Schedule Queue" : "My Appointments";

  const handleLogout = async () => {
    try {
      await logout();
      setProfileOpen(false);
      setOpen(false);
      toast.success("Logged out successfully!");
      router.push("/");
    } catch {
      toast.error("Unable to log out. Please try again.");
    }
  };

  const avatar = user?.profileImage;

  const themeButton = (
    <button
      onClick={toggleTheme}
      disabled={!themeLoaded}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-600 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
    >
      {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
    </button>
  );

  return (
    <>
      <Toaster position="top-right" richColors />

      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-lg shadow-teal-600/20">
              <HeartPulse size={25} />
            </div>

            <span className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Care<span className="text-teal-600">Sync</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-5 text-sm font-semibold text-slate-600 dark:text-slate-300 xl:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="whitespace-nowrap transition hover:text-teal-600"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 md:flex">
            {themeButton}

            {!loading &&
              (!user ? (
                <>
                  <Link
                    href="/login"
                    className="rounded-full px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    Log In
                  </Link>

                  <Link
                    href="/register"
                    className="flex items-center gap-2 rounded-full bg-teal-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-teal-600/20 transition hover:bg-teal-700"
                  >
                    Get Started
                    <ArrowUpRight size={17} />
                  </Link>
                </>
              ) : (
                <div className="relative">
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-3 py-2 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
                  >
                    {avatar ? (
                      <img
                        src={avatar}
                        alt={user.name}
                        className="h-9 w-9 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-100 font-bold text-teal-700">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                    )}

                    <div className="text-left">
                      <p className="max-w-28 truncate text-sm font-bold text-slate-900 dark:text-white">
                        {user.name}
                      </p>

                      <p className="text-xs text-teal-600">
                        {user.role}
                      </p>
                    </div>

                    <ChevronDown
                      size={16}
                      className={`text-slate-500 transition ${
                        profileOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Profile Dropdown */}
                  {profileOpen && (
                    <div className="absolute right-0 top-14 z-50 w-60 rounded-2xl border border-slate-100 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                      <Link
                        href={dashboardPath}
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-teal-50 hover:text-teal-700 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <LayoutDashboard size={18} />
                        Dashboard
                      </Link>

                      <Link
                        href={dashboardPath}
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-teal-50 hover:text-teal-700 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <CalendarDays size={18} />
                        {dashboardLabel}
                      </Link>

                      <Link
                        href="/profile"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-teal-50 hover:text-teal-700 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <User size={18} />
                        Profile Settings
                      </Link>

                      <hr className="my-2 border-slate-100 dark:border-slate-700" />

                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
                      >
                        <LogOut size={18} />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ))}
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 md:hidden">
            {themeButton}

            <button
              onClick={() => setOpen(!open)}
              className="rounded-xl bg-slate-50 p-3 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {open && (
          <div className="border-t border-slate-100 bg-white px-6 py-5 dark:border-slate-800 dark:bg-slate-950 md:hidden">
            <div className="flex flex-col gap-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-semibold text-slate-700 transition hover:text-teal-600 dark:text-slate-200"
                >
                  {link.label}
                </Link>
              ))}

              <hr className="border-slate-100 dark:border-slate-800" />

              {!loading &&
                (user ? (
                  <>
                    <div className="flex items-center gap-3">
                      {avatar ? (
                        <img
                          src={avatar}
                          alt={user.name}
                          className="h-10 w-10 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-100 font-bold text-teal-700">
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                      )}

                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">
                          {user.name}
                        </p>

                        <p className="text-xs text-teal-600">
                          {user.role}
                        </p>
                      </div>
                    </div>

                    <Link
                      href={dashboardPath}
                      onClick={() => setOpen(false)}
                      className="font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Dashboard
                    </Link>

                    <Link
                      href="/profile"
                      onClick={() => setOpen(false)}
                      className="font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Profile Settings
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="text-left font-semibold text-red-600"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onClick={() => setOpen(false)}
                      className="font-semibold text-slate-700 dark:text-slate-200"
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
                  </>
                ))}
            </div>
          </div>
        )}
      </header>
    </>
  );
}