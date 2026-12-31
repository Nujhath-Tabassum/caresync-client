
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
  ArrowRight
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
      <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-[#071226]">
        Loading account...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-[#071226]">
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

  const roleLabel =
    user.role === "User" ? "Patient" : user.role;

  return (
    <div className="min-h-screen">
      <DashboardSidebar role={sidebarRole} />

      <div className="ml-64 min-h-screen min-w-0">
        <main className="min-h-screen bg-gray-50 px-5 py-10 dark:bg-[#071226] sm:px-8">
          <div className="mx-auto max-w-4xl">

            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                My Account
              </h1>

              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Manage your personal information and account details.
              </p>
            </div>

            {/* Operator Professional Profile Link */}
            {user.role === "Operator" && (
              <div className="mb-6 flex flex-col justify-between gap-4 rounded-xl border border-blue-200 bg-blue-50 p-5 dark:border-blue-900 dark:bg-blue-950/30 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400">
                    <BriefcaseMedical size={22} />
                  </div>

                  <div>
                    <h2 className="font-semibold text-blue-900 dark:text-blue-300">
                      Professional Profile
                    </h2>

                    <p className="mt-1 text-sm text-blue-800 dark:text-blue-200">
                      Complete your professional information and submit it
                      for Admin verification.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => router.push("/operators/profile")}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Complete Profile
                  <ArrowRight size={17} />
                </button>
              </div>
            )}

            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-[#0b1930]">

              {/* Account Header */}
              <div className="border-b border-gray-200 p-6 dark:border-gray-700">
                <div className="flex flex-col items-center gap-4 sm:flex-row">

                  <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-blue-100 dark:bg-blue-950">
                    {profileImage ? (
                      <img
                        src={profileImage}
                        alt="Profile"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <UserRound className="h-12 w-12 text-blue-600 dark:text-blue-400" />
                    )}
                  </div>

                  <div className="text-center sm:text-left">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {user.name}
                    </h2>

                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {user.email}
                    </p>

                    <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                      <ShieldCheck size={14} />
                      {roleLabel}
                    </span>
                  </div>

                </div>
              </div>

              {/* Account Information Form */}
              <form onSubmit={handleSubmit} className="space-y-6 p-6">

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Account Information
                  </h3>

                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Update the personal information associated with your account.
                  </p>
                </div>

                {/* Full Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                  >
                    Full Name
                  </label>

                  <div className="relative">
                    <UserRound
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-4 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-[#071226] dark:text-white"
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                  >
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="email"
                      type="email"
                      value={user.email}
                      readOnly
                      className="w-full cursor-not-allowed rounded-lg border border-gray-200 bg-gray-100 py-3 pl-10 pr-4 text-gray-500 outline-none dark:border-gray-700 dark:bg-[#071226] dark:text-gray-400"
                    />
                  </div>

                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    Your email address cannot be changed here.
                  </p>
                </div>

                {/* Profile Image */}
                <div>
                  <label
                    htmlFor="profileImage"
                    className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                  >
                    Profile Image URL
                  </label>

                  <div className="relative">
                    <Camera
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="profileImage"
                      type="url"
                      value={profileImage}
                      onChange={(e) => setProfileImage(e.target.value)}
                      className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-4 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-[#071226] dark:text-white"
                      placeholder="Enter an image URL"
                    />
                  </div>

                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    ImgBB image upload will be integrated separately.
                  </p>
                </div>

                {/* Save Button */}
                <div className="flex justify-end border-t border-gray-200 pt-5 dark:border-gray-700">
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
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
    </div>
  );
}
