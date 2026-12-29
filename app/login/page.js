"use client";
import React, { useState, useEffect } from "react";
import { useSession, signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { registerUser } from "@/actions/useractions";

const providers = [
  { id: "github", name: "GitHub", style: "bg-slate-900 hover:bg-slate-800 border border-white/10 text-white" },
  { id: "google", name: "Google", style: "bg-white hover:bg-slate-100 text-slate-900" },
];

export default function Page() {
  const { data: session } = useSession();
  const router = useRouter();
  const [isSignup, setIsSignup] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });

  useEffect(() => {
    if (session) router.push("/dashboard");
  }, [session, router]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (isSignup) {
      const res = await registerUser(formData);
      if (res.error) return setErrorMsg(res.error);
    }

    const loginRes = await signIn("credentials", {
      email: formData.email,
      password: formData.password,
      redirect: false,
    });

    if (loginRes?.error) {
      setErrorMsg(loginRes.error);
    } else {
      router.push("/dashboard");
    }
  };

  const fields = [
    ...(isSignup ? [{ label: "Full Name", name: "name", type: "text", placeholder: "Enter your name" }] : []),
    { label: "Email Address", name: "email", type: "email", placeholder: "creator@example.com" },
    { label: "Password", name: "password", type: "password", placeholder: "••••••••" },
  ];

  const inputStyle = "w-full px-3 py-1.5 rounded-lg bg-slate-900/80 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/60 transition";

  return (
    <main className="flex flex-col items-center justify-center min-h-[75vh] px-4 py-6 text-center">
      <div className="w-full max-w-xs p-5 rounded-2xl bg-white/5 border border-amber-500/20 backdrop-blur-md shadow-xl">
        <h1 className="text-lg sm:text-xl font-extrabold bg-gradient-to-r from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-transparent">
          {isSignup ? "Create an Account" : "Login to Get Started"}
        </h1>
        <p className="mt-1 text-[11px] text-slate-400">
          {isSignup ? "Start receiving chai from supporters" : "Connect your creator account"}
        </p>

        {errorMsg && (
          <div className="mt-2.5 px-3 py-1.5 rounded-lg bg-red-500/15 border border-red-500/40 text-[11px] text-red-300">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-3.5 flex flex-col gap-2 text-left">
          {fields.map(({ label, name, type, placeholder }) => (
            <div key={name}>
              <label className="block text-[10px] font-medium text-slate-300 mb-0.5">{label}</label>
              <input
                type={type}
                name={name}
                value={formData[name]}
                onChange={handleChange}
                placeholder={placeholder}
                required
                className={inputStyle}
              />
            </div>
          ))}

          <button
            type="submit"
            className="w-full mt-1 py-2 px-3 rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-xs font-bold text-slate-950 transition cursor-pointer shadow-md"
          >
            {isSignup ? "Sign Up" : "Login"}
          </button>
        </form>

        <p className="mt-2.5 text-[11px] text-slate-400">
          {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
          <button
            type="button"
            onClick={() => { setIsSignup(!isSignup); setErrorMsg(""); }}
            className="text-amber-400 hover:text-amber-300 font-semibold underline-offset-2 hover:underline cursor-pointer"
          >
            {isSignup ? "Login" : "Sign Up"}
          </button>
        </p>

        <div className="my-3 flex items-center gap-2">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-[9px] uppercase tracking-wider text-slate-500">or continue with</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <div className="grid grid-cols-2 gap-2">
          {providers.map(({ id, name, style }) => (
            <button
              key={id}
              type="button"
              onClick={() => signIn(id)}
              className={`w-full py-2 px-2 rounded-lg text-xs font-semibold transition cursor-pointer ${style}`}
            >
              {name}
            </button>
          ))}
        </div>

        <p className="mt-3.5 text-[10px] text-slate-500 leading-tight">
          Demo Portfolio App: OAuth &amp; credentials are used for creator profile authentication.
        </p>
      </div>
    </main>
  );
}
