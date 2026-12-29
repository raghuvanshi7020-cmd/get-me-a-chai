"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const { data: session } = useSession();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const hasShownPopup = useRef(false);

  // Login hone par ek baar clean pop-up dikhane ke liye
  useEffect(() => {
    if (session && !hasShownPopup.current) {
      setShowPopup(true);
      hasShownPopup.current = true;
      const timer = setTimeout(() => setShowPopup(false), 3500);
      return () => clearTimeout(timer);
    }
  }, [session]);

  return (
    <>
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-12 h-12 bg-slate-950/90 backdrop-blur-md border-b border-amber-500/20 text-white">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-extrabold bg-gradient-to-r from-amber-300 to-orange-500 bg-clip-text text-transparent"
        >
          <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-gradient-to-br from-amber-400 to-orange-600 text-slate-950 text-sm shadow-md shadow-amber-500/20">
            ☕
          </span>
          GetMeAChai
        </Link>

        <div className="flex items-center gap-2">
          {navLinks.map(({ name, href }) => (
            <Link
              key={href}
              href={href}
              className="hidden sm:block px-3.5 py-1 rounded-full text-sm font-medium text-slate-300 hover:text-amber-300 hover:bg-amber-500/10 transition-all"
            >
              {name}
            </Link>
          ))}

          {session ? (
            <div className="relative ml-1">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
                className="flex items-center gap-1.5 px-3.5 py-1 text-sm font-semibold text-amber-300 bg-amber-500/15 border border-amber-500/30 rounded-full hover:bg-amber-500/25 transition-all cursor-pointer"
              >
                <span>Welcome, {session.user?.name?.split(" ")[0] || "Creator"}</span>
                <span className="text-xs">▾</span>
              </button>

              {showDropdown && (
                <div className="absolute right-0 mt-2 w-44 rounded-xl bg-slate-900 border border-amber-500/20 shadow-xl py-1.5 text-sm z-50">
                  <Link
                    href="/dashboard"
                    className="block px-4 py-1.5 text-slate-200 hover:bg-amber-500/10 hover:text-amber-300 transition"
                  >
                    Dashboard
                  </Link>
                  <Link
                    href={`/${session.user?.email?.split("@")[0]}`}
                    className="block px-4 py-1.5 text-slate-200 hover:bg-amber-500/10 hover:text-amber-300 transition"
                  >
                    Your Page
                  </Link>
                  <div className="my-1 h-px bg-white/10" />
                  <button
                    onClick={() => signOut({ callbackUrl: "/login" })}
                    className="w-full text-left px-4 py-1.5 text-red-400 hover:bg-red-500/10 transition cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="ml-1 px-4 py-1 text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full shadow-md shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-105 active:scale-95 transition-all"
            >
              Login →
            </Link>
          )}
        </div>
      </nav>

      {/* Clean Welcome Pop-up */}
      {showPopup && session && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-900/95 border border-amber-500/40 text-xs text-white shadow-xl backdrop-blur-md">
          <span className="text-amber-400 text-sm">☕</span>
          <span>
            Logged in as <strong className="text-amber-300">{session.user?.name}</strong>
          </span>
        </div>
      )}
    </>
  );
}
