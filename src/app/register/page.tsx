"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GoogleLogin } from "@react-oauth/google";
import { useAuth } from "@/context/AuthContext";

const API_URL = "http://localhost:5000/api";

export default function RegisterPage() {
  const router = useRouter();
  const { register, googleLogin } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("User");
  const [profileImage, setProfileImage] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      if (role === "User") {
        await register(name, email, password);
        router.push("/doctors");
      } else {
        const response = await fetch(`${API_URL}/auth/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            name,
            email,
            password,
            role,
            profileImage,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Registration failed.");
        }

        setMessage(data.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleRegister = async (credential: string) => {
    setLoading(true);
    setError("");

    try {
      await googleLogin(credential);
      router.push("/doctors");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Google registration failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-teal-50 px-5 py-12">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="text-3xl font-extrabold text-slate-900">
          Create Account
        </h1>

        <p className="mt-2 text-slate-500">
          Join CareSync and take control of your healthcare.
        </p>

        {message ? (
          <div className="mt-8 rounded-xl bg-green-50 p-5 text-green-800">
            <h2 className="font-bold">Application Submitted!</h2>
            <p className="mt-2 text-sm">{message}</p>
            <Link
              href="/login"
              className="mt-4 inline-block font-bold text-teal-700"
            >
              Go to Login
            </Link>
          </div>
        ) : (
          <>
            {role === "User" && (
              <>
                <div className="mt-8">
                  <div className="flex justify-center">
                    <GoogleLogin
                      onSuccess={(response) => {
                        if (response.credential) {
                          handleGoogleRegister(response.credential);
                        } else {
                          setError("Google did not return a valid credential.");
                        }
                      }}
                      onError={() => {
                        setError("Google registration was unsuccessful.");
                      }}
                      text="continue_with"
                      shape="rectangular"
                      width="350"
                    />
                  </div>
                </div>

                <div className="my-6 flex items-center gap-4">
                  <div className="h-px flex-1 bg-slate-200" />
                  <span className="text-sm text-slate-400">OR</span>
                  <div className="h-px flex-1 bg-slate-200" />
                </div>
              </>
            )}

            <form onSubmit={handleRegister} className="space-y-5">
              <div>
                <label className="mb-2 block font-semibold">Full Name</label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border p-3 outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="mb-2 block font-semibold">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-xl border p-3 outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="mb-2 block font-semibold">Password</label>
                <input
                  required
                  type="password"
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full rounded-xl border p-3 outline-none focus:border-teal-500"
                />
                <p className="mt-2 text-xs text-slate-400">
                  Include at least one uppercase and one lowercase letter.
                </p>
              </div>

              <div>
                <label className="mb-2 block font-semibold">Register As</label>
                <select
                  value={role}
                  onChange={(e) => {
                    setRole(e.target.value);
                    setError("");
                  }}
                  className="w-full rounded-xl border p-3 outline-none focus:border-teal-500"
                >
                  <option value="User">Patient</option>
                  <option value="Operator">Doctor / Clinic</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block font-semibold">
                  Profile Image URL
                </label>
                <input
                  type="url"
                  value={profileImage}
                  onChange={(e) => setProfileImage(e.target.value)}
                  placeholder="https://example.com/profile.jpg"
                  className="w-full rounded-xl border p-3 outline-none focus:border-teal-500"
                />
              </div>

              {error && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-teal-600 py-3 font-bold text-white hover:bg-teal-700 disabled:opacity-60"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>
            </form>
          </>
        )}

        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link href="/login" className="font-bold text-teal-600">
            Log In
          </Link>
        </p>
      </div>
    </main>
  );
}