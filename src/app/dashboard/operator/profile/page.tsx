"use client";

import { useState } from "react";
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
    Save
} from "lucide-react";
import { toast } from "sonner";
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
export default function OperatorProfilePage() {
    const router = useRouter();

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        specialty: "",
        qualifications: "",
        experience: "",
        consultationFee: "",
        location: "",
        hospital: "",
        bio: "",
        languages: "English"
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log("Submit button clicked!");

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

    const qualifications = formData.qualifications
        .split(",")
        .map(item => item.trim())
        .filter(Boolean);

    const languages = formData.languages
        .split(",")
        .map(item => item.trim())
        .filter(Boolean);

    setLoading(true);

    try {
        console.log("Sending profile data to backend...");

        const response = await fetch(`${API_URL}/doctors/profile`, {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                specialty: formData.specialty.trim(),
                qualifications,
                experience: Number(formData.experience),
                consultationFee: Number(formData.consultationFee),
                location: formData.location.trim(),
                hospital: formData.hospital.trim(),
                bio: formData.bio.trim(),
                languages
            })
        });

        console.log("Backend response status:", response.status);

        const data = await response.json();

        console.log("Backend response data:", data);

        if (!response.ok || !data.success) {
            throw new Error(data.message || "Profile submission failed.");
        }

        toast.success(data.message || "Profile submitted successfully!");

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
        "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-700 dark:bg-gray-900 dark:text-white";

    const labelClass =
        "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300";

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-[#071226]">
            <DashboardSidebar role="operator" />

            <main className="min-h-screen px-5 py-8 md:ml-64 md:px-10">
                <div className="mx-auto max-w-4xl">

                    <div className="mb-8">
                        <p className="mb-2 text-sm font-medium text-blue-600">
                            Operator Dashboard
                        </p>

                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            Professional Profile
                        </h1>

                        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                            Complete your professional information for Admin verification.
                        </p>
                    </div>

                    <div className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950/30">
                        <div className="flex items-start gap-3">
                            <UserRound className="mt-1 text-blue-600" size={20} />

                            <div>
                                <h2 className="font-semibold text-blue-900 dark:text-blue-300">
                                    Admin Verification Required
                                </h2>

                                <p className="mt-1 text-sm text-blue-800 dark:text-blue-200">
                                    Submit accurate professional details. Your profile will remain unpublished until an Admin verifies it.
                                </p>
                            </div>
                        </div>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-[#0b1930] md:p-8"
                    >
                        <div>
                            <h2 className="mb-5 text-lg font-semibold text-gray-900 dark:text-white">
                                Professional Information
                            </h2>

                            <label className={labelClass}>
                                Medical Specialty *
                            </label>

                            <div className="relative">
                                <BriefcaseMedical
                                    className="absolute left-3 top-3.5 text-gray-400"
                                    size={18}
                                />

                                <input
                                    name="specialty"
                                    value={formData.specialty}
                                    onChange={handleChange}
                                    placeholder="e.g. Cardiology"
                                    className={`${inputClass} pl-10`}
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className={labelClass}>
                                Qualifications * (comma separated)
                            </label>

                            <div className="relative">
                                <GraduationCap
                                    className="absolute left-3 top-3.5 text-gray-400"
                                    size={18}
                                />

                                <input
                                    name="qualifications"
                                    value={formData.qualifications}
                                    onChange={handleChange}
                                    placeholder="e.g. MBBS, FCPS"
                                    className={`${inputClass} pl-10`}
                                    required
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
                                />
                            </div>

                            <div>
                                <label className={labelClass}>
                                    Consultation Fee (৳) *
                                </label>

                                <div className="relative">
                                    <Wallet
                                        className="absolute left-3 top-3.5 text-gray-400"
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
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className={labelClass}>
                                Location *
                            </label>

                            <div className="relative">
                                <MapPin
                                    className="absolute left-3 top-3.5 text-gray-400"
                                    size={18}
                                />

                                <input
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="e.g. Sylhet, Bangladesh"
                                    className={`${inputClass} pl-10`}
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className={labelClass}>
                                Hospital / Clinic
                            </label>

                            <div className="relative">
                                <Building2
                                    className="absolute left-3 top-3.5 text-gray-400"
                                    size={18}
                                />

                                <input
                                    name="hospital"
                                    value={formData.hospital}
                                    onChange={handleChange}
                                    placeholder="Hospital or clinic name"
                                    className={`${inputClass} pl-10`}
                                />
                            </div>
                        </div>

                        <div>
                            <label className={labelClass}>
                                Languages
                            </label>

                            <div className="relative">
                                <Languages
                                    className="absolute left-3 top-3.5 text-gray-400"
                                    size={18}
                                />

                                <input
                                    name="languages"
                                    value={formData.languages}
                                    onChange={handleChange}
                                    placeholder="English, Bengali"
                                    className={`${inputClass} pl-10`}
                                />
                            </div>
                        </div>

                        <div>
                            <label className={labelClass}>
                                Professional Bio
                            </label>

                            <div className="relative">
                                <FileText
                                    className="absolute left-3 top-4 text-gray-400"
                                    size={18}
                                />

                                <textarea
                                    name="bio"
                                    value={formData.bio}
                                    onChange={handleChange}
                                    rows={5}
                                    placeholder="Write a short professional biography..."
                                    className={`${inputClass} resize-none pl-10`}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="animate-spin" size={18} />
                                    Submitting...
                                </>
                            ) : (
                                <>
                                    <Save size={18} />
                                    Submit for Admin Approval
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </main>
        </div>
    );
}