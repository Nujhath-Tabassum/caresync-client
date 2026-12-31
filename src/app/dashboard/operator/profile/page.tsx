"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  UserRound,
  GraduationCap,
  BriefcaseMedical,
  MapPin,
  Building2,
  Languages,
  FileText,
  Wallet,
  Loader2,
  Save,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface DoctorProfile {
  specialty?: string;
  qualifications?: string[];
  experience?: number;
  consultationFee?: number;
  location?: string;
  hospital?: string;
  bio?: string;
  languages?: string[];
}

export default function OperatorProfilePage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [checkingStatus, setCheckingStatus] = useState(true);

  const [applicationStatus, setApplicationStatus] = useState("");
  const [hasProfile, setHasProfile] = useState(false);

  const [formData, setFormData] = useState({
    specialty: "",
    qualifications: "",
    experience: "",
    consultationFee: "",
    location: "",
    hospital: "",
    bio: "",
    languages: "English",
  });

  // Check whether the Operator has already submitted a profile
  useEffect(() => {
    const fetchProfessionalProfile = async () => {
      try {
        const response = await fetch(`${API_URL}/doctors/my-profile`, {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Unable to load professional profile."
          );
        }

        const doctor: DoctorProfile | null = data.doctorProfile;

        setHasProfile(data.hasProfile === true);
        setApplicationStatus(data.applicationStatus || "");

        // Populate existing information when a profile already exists
        if (doctor) {
          setFormData({
            specialty: doctor.specialty || "",
            qualifications: doctor.qualifications?.join(", ") || "",
            experience:
              doctor.experience !== undefined
                ? String(doctor.experience)
                : "",
            consultationFee:
              doctor.consultationFee !== undefined
                ? String(doctor.consultationFee)
                : "",
            location: doctor.location || "",
            hospital: doctor.hospital || "",
            bio: doctor.bio || "",
            languages: doctor.languages?.join(", ") || "English",
          });
        }
      } catch (error) {
        console.error("Professional profile error:", error);

        toast.error(
          error instanceof Error
            ? error.message
            : "Unable to load professional profile."
        );
      } finally {
        setCheckingStatus(false);
      }
    };

    fetchProfessionalProfile();
  }, []);

  // Pending only locks the form if a profile has already been submitted.
  // Approved applications are always locked.
  const isLocked =
    applicationStatus === "Approved" ||
    (hasProfile && applicationStatus === "Pending");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading || checkingStatus || isLocked) return;

    if (
      !formData.specialty.trim() ||
      !formData.qualifications.trim() ||
      formData.experience === "" ||
      formData.consultationFee === "" ||
      !formData.location.trim()
    ) {
      toast.error("Please complete all required fields.");
      return;
    }

    if (
      Number(formData.experience) < 0 ||
      Number(formData.consultationFee) < 0
    ) {
      toast.error("Experience and consultation fee cannot be negative.");
      return;
    }

    const qualifications = formData.qualifications
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    const languages = formData.languages
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/doctors/profile`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          specialty: formData.specialty.trim(),
          qualifications,
          experience: Number(formData.experience),
          consultationFee: Number(formData.consultationFee),
          location: formData.location.trim(),
          hospital: formData.hospital.trim(),
          bio: formData.bio.trim(),
          languages,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Profile submission failed.");
      }

      setHasProfile(true);
      setApplicationStatus("Pending");

      toast.success(
        data.message ||
          "Profile submitted successfully for Admin approval!"
      );

      router.refresh();
    } catch (error) {
      console.error("Profile submission error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:border-slate-700 dark:bg-[#071226] dark:text-white dark:focus:ring-teal-900/40";

  const labelClass =
    "mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300";

  return (
    <div className="min-h-screen bg-[#f0faf8] dark:bg-[#071226]">
      <DashboardSidebar role="operator" />

      <main className="min-h-screen px-5 py-8 pt-24 md:ml-64 md:px-10 md:pt-10">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-teal-600 dark:text-teal-400">
              Operator Dashboard
            </p>

            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              Professional Profile
            </h1>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Complete your professional information for Admin verification.
            </p>
          </div>

          {/* Application Status */}
          <div
            className={`mb-6 rounded-2xl border p-5 ${
              applicationStatus === "Approved"
                ? "border-green-200 bg-green-50 dark:border-green-900/40 dark:bg-green-900/20"
                : hasProfile && applicationStatus === "Pending"
                  ? "border-amber-200 bg-amber-50 dark:border-amber-900/40 dark:bg-amber-900/20"
                  : applicationStatus === "Rejected"
                    ? "border-red-200 bg-red-50 dark:border-red-900/40 dark:bg-red-900/20"
                    : "border-teal-200 bg-teal-50 dark:border-teal-900/40 dark:bg-teal-900/20"
            }`}
          >
            <div className="flex items-start gap-3">
              {hasProfile &&
              (applicationStatus === "Approved" ||
                applicationStatus === "Pending") ? (
                <CheckCircle2
                  className="mt-1 shrink-0 text-teal-600 dark:text-teal-400"
                  size={21}
                />
              ) : (
                <UserRound
                  className="mt-1 shrink-0 text-teal-600 dark:text-teal-400"
                  size={21}
                />
              )}

              <div>
                <h2 className="font-semibold text-slate-900 dark:text-white">
                  {applicationStatus === "Approved"
                    ? "Application Approved"
                    : hasProfile && applicationStatus === "Pending"
                      ? "Application Awaiting Approval"
                      : applicationStatus === "Rejected"
                        ? "Application Rejected"
                        : "Complete Your Professional Profile"}
                </h2>

                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {applicationStatus === "Approved"
                    ? "Your professional profile has been approved by the Admin."
                    : hasProfile && applicationStatus === "Pending"
                      ? "Your professional profile has been submitted. Please wait while the Admin reviews your application."
                      : applicationStatus === "Rejected"
                        ? "Your application was rejected. Update your professional information and submit it again."
                        : "You have registered as an Operator but have not submitted your professional profile yet. Complete the form below to request Admin approval."}
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0b1930] md:p-8"
          >
            <div>
              <h2 className="mb-5 text-lg font-semibold text-slate-900 dark:text-white">
                Professional Information
              </h2>

              <label className={labelClass}>
                Medical Specialty *
              </label>

              <div className="relative">
                <BriefcaseMedical
                  className="absolute left-3 top-3.5 text-slate-400"
                  size={18}
                />

                <input
                  name="specialty"
                  value={formData.specialty}
                  onChange={handleChange}
                  placeholder="e.g. Cardiology"
                  className={`${inputClass} pl-10`}
                  required
                  disabled={isLocked || checkingStatus}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>
                Qualifications * (comma separated)
              </label>

              <div className="relative">
                <GraduationCap
                  className="absolute left-3 top-3.5 text-slate-400"
                  size={18}
                />

                <input
                  name="qualifications"
                  value={formData.qualifications}
                  onChange={handleChange}
                  placeholder="e.g. MBBS, FCPS"
                  className={`${inputClass} pl-10`}
                  required
                  disabled={isLocked || checkingStatus}
                />
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Years of Experience *
                </label>

                <input
                  type="number"
                  name="experience"
                  min="0"
                  value={formData.experience}
                  onChange={handleChange}
                  placeholder="e.g. 5"
                  className={inputClass}
                  required
                  disabled={isLocked || checkingStatus}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Consultation Fee (৳) *
                </label>

                <div className="relative">
                  <Wallet
                    className="absolute left-3 top-3.5 text-slate-400"
                    size={18}
                  />

                  <input
                    type="number"
                    name="consultationFee"
                    min="0"
                    value={formData.consultationFee}
                    onChange={handleChange}
                    placeholder="e.g. 800"
                    className={`${inputClass} pl-10`}
                    required
                    disabled={isLocked || checkingStatus}
                  />
                </div>
              </div>
            </div>

            <div>
              <label className={labelClass}>Location *</label>

              <div className="relative">
                <MapPin
                  className="absolute left-3 top-3.5 text-slate-400"
                  size={18}
                />

                <input
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Sylhet, Bangladesh"
                  className={`${inputClass} pl-10`}
                  required
                  disabled={isLocked || checkingStatus}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Hospital / Clinic</label>

              <div className="relative">
                <Building2
                  className="absolute left-3 top-3.5 text-slate-400"
                  size={18}
                />

                <input
                  name="hospital"
                  value={formData.hospital}
                  onChange={handleChange}
                  placeholder="Hospital or clinic name"
                  className={`${inputClass} pl-10`}
                  disabled={isLocked || checkingStatus}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Languages</label>

              <div className="relative">
                <Languages
                  className="absolute left-3 top-3.5 text-slate-400"
                  size={18}
                />

                <input
                  name="languages"
                  value={formData.languages}
                  onChange={handleChange}
                  placeholder="English, Bengali"
                  className={`${inputClass} pl-10`}
                  disabled={isLocked || checkingStatus}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Professional Bio</label>

              <div className="relative">
                <FileText
                  className="absolute left-3 top-4 text-slate-400"
                  size={18}
                />

                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Write a short professional biography..."
                  className={`${inputClass} resize-none pl-10`}
                  disabled={isLocked || checkingStatus}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || checkingStatus || isLocked}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 font-semibold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:bg-slate-400 disabled:opacity-70 dark:disabled:bg-slate-700"
            >
              {checkingStatus ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  Checking Profile...
                </>
              ) : loading ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  Submitting...
                </>
              ) : applicationStatus === "Approved" ? (
                <>
                  <CheckCircle2 size={18} />
                  Application Approved
                </>
              ) : hasProfile && applicationStatus === "Pending" ? (
                <>
                  <CheckCircle2 size={18} />
                  Submitted — Awaiting Approval
                </>
              ) : (
                <>
                  <Save size={18} />
                  {applicationStatus === "Rejected"
                    ? "Resubmit for Admin Approval"
                    : "Submit for Admin Approval"}
                </>
              )}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}