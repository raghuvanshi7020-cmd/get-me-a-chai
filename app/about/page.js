import Link from "next/link";

const highlights = [
  { title: "For Creators", desc: "Share your projects, videos, or art and let fans support your journey with a cup of chai." },
  { title: "For Supporters", desc: "Send quick contributions with personal messages—no complex setup required." },
  { title: "Full-Stack Tech", desc: "Built with Next.js App Router, Tailwind CSS, NextAuth.js, and MongoDB." },
];

export default function About() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-10 text-white">
      <div className="p-6 sm:p-8 rounded-2xl bg-white/5 border border-amber-500/20 backdrop-blur-md shadow-xl text-center">
        <span className="inline-block px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold">
          About GetMeAChai ☕
        </span>
        <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-transparent">
          Fueling Creativity, One Chai at a Time
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-xs sm:text-sm text-slate-300 leading-relaxed">
          GetMeAChai is a crowdfunding platform built for developers, writers, and creators to receive direct appreciation from their community.
        </p>

        <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          {highlights.map(({ title, desc }) => (
            <div key={title} className="p-4 rounded-xl bg-slate-900/70 border border-white/10">
              <h2 className="text-sm font-bold text-amber-300">{title}</h2>
              <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-7">
          <Link
            href="/login"
            className="inline-block px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-xs sm:text-sm font-bold text-slate-950 transition shadow-md"
          >
            Create Your Creator Page →
          </Link>
        </div>
      </div>
    </main>
  );
}
