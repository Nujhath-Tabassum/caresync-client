"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import {
  Camera,
  UserRound,
  Mail,
  ShieldCheck,
  Save,
  BriefcaseMedical,
  ArrowRight,
} from "lucide-react";

export default function ProfilePage() {
  const router = useRouter();
  const { user, loading, updateProfile } = useAuth();

  const [name, setName] = useState("");
  const [profileImage, setProfileImage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setProfileImage(user.profileImage || "");
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Name cannot be empty.");
      return;
    }

    try {
      setSaving(true);

      await updateProfile({
        name: name.trim(),
        profileImage: profileImage.trim(),
      });

      toast.success("Account information updated successfully.");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update account information."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f0faf8] text-slate-600 dark:bg-[#071226] dark:text-slate-300">
        Loading account...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f0faf8] text-slate-600 dark:bg-[#071226] dark:text-slate-300">
        Please log in to view your account.
      </div>
    );
  }

  const sidebarRole =
    user.role === "Admin"
      ? "admin"
      : user.role === "Operator"
        ? "operator"
        : "patient";

  const roleLabel = user.role === "User" ? "Patient" : user.role;

  return (
    <div className="min-h-screen bg-[#f0faf8] dark:bg-[#071226]">
      <DashboardSidebar role={sidebarRole} />

      <main className="min-h-screen px-5 py-8 pt-24 md:ml-64 md:px-8 md:py-10 md:pt-10">
        <div className="mx-auto max-w-4xl">
          {/* Page Heading */}
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-teal-600 dark:text-teal-400">
              Account Settings
            </p>

            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              My Account
            </h1>

            <p className="mt-2 text-slate-500 dark:text-slate-400">
              Manage your personal information and account details.
            </p>
          </div>

          {/* Operator Professional Profile Link */}
          {user.role === "Operator" && (
            <div className="mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-teal-200 bg-teal-50 p-5 dark:border-teal-500/20 dark:bg-teal-900/20 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-400">
                  <BriefcaseMedical size={22} />
                </div>

                <div>
                  <h2 className="font-semibold text-slate-900 dark:text-white">
                    Professional Profile
                  </h2>

                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    Complete your professional information and submit it for
                    Admin verification.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  router.push("/dashboard/operator/profile")
                }
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
              >
                Complete Profile
                <ArrowRight size={17} />
              </button>
            </div>
          )}

          {/* Account Card */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0b1930]">
            {/* Account Header */}
            <div className="border-b border-slate-200 p-6 dark:border-slate-800">
              <div className="flex flex-col items-center gap-4 sm:flex-row">
                <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-teal-50 dark:bg-teal-900/30">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Profile"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <UserRound className="h-12 w-12 text-teal-600 dark:text-teal-400" />
                  )}
                </div>

                <div className="text-center sm:text-left">
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                    {user.name}
                  </h2>

                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {user.email}
                  </p>

                  <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700 dark:bg-teal-900/30 dark:text-teal-400">
                    <ShieldCheck size={14} />
                    {roleLabel}
                  </span>
                </div>
              </div>
            </div>

            {/* Account Information Form */}
            <form onSubmit={handleSubmit} className="space-y-6 p-6">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Account Information
                </h3>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Update the personal information associated with your
                  account.
                </p>
              </div>

              {/* Full Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Full Name
                </label>

                <div className="relative">
                  <UserRound
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-slate-900 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:border-slate-700 dark:bg-[#071226] dark:text-white dark:focus:ring-teal-900/40"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="email"
                    type="email"
                    value={user.email}
                    readOnly
                    className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 py-3 pl-10 pr-4 text-slate-500 outline-none dark:border-slate-700 dark:bg-[#071226] dark:text-slate-400"
                  />
                </div>

                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Your email address cannot be changed here.
                </p>
              </div>

              {/* Profile Image */}
              <div>
                <label
                  htmlFor="profileImage"
                  className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Profile Image URL
                </label>

                <div className="relative">
                  <Camera
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="profileImage"
                    type="url"
                    value={profileImage}
                    onChange={(e) => setProfileImage(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-slate-900 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:border-slate-700 dark:bg-[#071226] dark:text-white dark:focus:ring-teal-900/40"
                    placeholder="Enter an image URL"
                  />
                </div>

                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  ImgBB image upload will be integrated separately.
                </p>
              </div>

              {/* Save Button */}
              <div className="flex justify-end border-t border-slate-200 pt-5 dark:border-slate-800">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Save size={17} />
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}