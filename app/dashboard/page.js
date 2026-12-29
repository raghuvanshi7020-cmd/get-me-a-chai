"use client";
import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { fetchUser, updateProfile } from "@/actions/useractions";

const fields = [
  { label: "Name", name: "name", type: "text" },
  { label: "Email", name: "email", type: "email", disabled: true },
  { label: "Username", name: "username", type: "text", placeholder: "your_username" },
  { label: "Profile Picture URL", name: "profilepic", type: "text", placeholder: "https://..." },
  { label: "Cover Picture URL", name: "coverpic", type: "text", placeholder: "https://..." },
  { label: "Razorpay Key ID", name: "razorpayid", type: "text", placeholder: "rzp_test_..." },
  { label: "Razorpay Secret", name: "razorpaysecret", type: "password", placeholder: "••••••••" },
];

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    name: "", email: "", username: "", profilepic: "", coverpic: "", razorpayid: "", razorpaysecret: "",
  });

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (session?.user?.email) {
      fetchUser(session.user.email).then((u) => {
        if (u) setForm((prev) => ({ ...prev, ...u }));
      });
    }
  }, [session, status, router]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await updateProfile(form, session.user.email);
    setMessage(res.error || "Profile updated in MongoDB! ☕");
    setTimeout(() => setMessage(""), 3000);
  };

  if (status === "loading") {
    return <div className="text-center py-20 text-amber-400">Loading dashboard...</div>;
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8 text-white">
      <div className="p-6 rounded-2xl bg-white/5 border border-amber-500/20 backdrop-blur-md shadow-xl">
        <h1 className="text-xl sm:text-2xl font-extrabold text-center bg-gradient-to-r from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-transparent">
          Creator Dashboard
        </h1>
        <p className="text-xs text-slate-400 text-center mt-1">
          Set up your profile and payment keys to receive chai
        </p>

        {message && (
          <div className="mt-3 px-3 py-2 rounded-xl bg-amber-500/15 border border-amber-500/40 text-xs text-amber-300 text-center">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3 text-left">
          {fields.map(({ label, name, type, placeholder, disabled }) => (
            <div key={name}>
              <label className="block text-xs font-medium text-slate-300 mb-1">{label}</label>
              <input
                type={type}
                name={name}
                value={form[name] || ""}
                onChange={handleChange}
                placeholder={placeholder}
                disabled={disabled}
                className={`w-full px-3.5 py-2 rounded-xl border text-sm focus:outline-none ${
                  disabled
                    ? "bg-slate-900/40 border-white/5 text-slate-400 cursor-not-allowed"
                    : "bg-slate-900/80 border-white/10 text-white focus:border-amber-400/60"
                }`}
              />
            </div>
          ))}

          <button
            type="submit"
            className="w-full mt-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-sm font-bold text-slate-950 transition cursor-pointer shadow-md"
          >
            Save Profile
          </button>
        </form>
      </div>
    </div>
  );
}
