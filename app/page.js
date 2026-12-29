import Link from "next/link";

const features = [
  { img: "/man.gif", title: "Fund yourself" },
  { img: "/friends.gif", title: "Friends want to buy" },
  { img: "/family.gif", title: "Family want to buy" },
];

const steps = [
  {
    step: "01",
    title: "Create Your Page",
    desc: "Sign in with GitHub or Google and customize your creator profile in seconds.",
  },
  {
    step: "02",
    title: "Share Your Link",
    desc: "Add your GetMeAChai link to your bio, videos, or GitHub README.",
  },
  {
    step: "03",
    title: "Receive Chai & Support",
    desc: "Fans support your work directly with quick payments and personal messages.",
  },
];

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-start pt-8 sm:pt-10 text-center px-4">
      <div className="flex items-center justify-center gap-2">
        <h1 className="text-xl sm:text-2xl font-extrabold bg-gradient-to-r from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-transparent">
          Buy Me a Chai
        </h1>
        <img
          src="/tea.gif"
          alt="Animated Tea Cup"
          className="w-10 h-10 sm:w-12 sm:h-12 object-contain drop-shadow-[0_0_16px_rgba(251,191,36,0.25)] hover:scale-105 transition-transform"
        />
      </div>

      <p className="mt-3 max-w-md text-xs sm:text-sm text-slate-300 leading-relaxed">
        A crowdfunding platform for creators. Get funded by your fans and followers.
      </p>

      <div className="mt-4 flex items-center gap-3">
        <Link
          href="/login"
          className="text-slate-950 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 font-bold rounded-lg text-xs px-4 py-2 transition shadow-md shadow-amber-500/20"
        >
          Start Now
        </Link>
        <Link
          href="/about"
          className="text-white bg-white/5 hover:bg-white/10 border border-white/10 font-medium rounded-lg text-xs px-4 py-2 transition"
        >
          Read More
        </Link>
      </div>

      <div className="w-full h-px bg-white/10 my-8" />

      {/* Second Section */}
      <div className="w-full max-w-5xl flex flex-col pb-2">
        <h2 className="text-lg sm:text-xl font-bold text-center text-slate-100 mb-6">
          You must buy a chai for your friends
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {features.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <div className="p-3 rounded-full bg-white/5 border border-amber-500/20">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-16 h-16 sm:w-20 sm:h-20 object-contain rounded-full"
                />
              </div>
              <p className="mt-2.5 text-sm sm:text-base font-bold text-slate-200">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full h-px bg-white/10 my-8" />

      {/* Third Section: Enhanced Learn More / How It Works */}
      <div className="w-full max-w-5xl flex flex-col pb-12">
        <h2 className="text-lg sm:text-xl font-bold text-center bg-gradient-to-r from-amber-200 to-orange-400 bg-clip-text text-transparent">
          Learn More About Us
        </h2>
        <p className="mt-1.5 text-xs text-slate-400 max-w-md mx-auto">
          Built for developers, artists, and content creators to turn appreciation into real support.
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          {steps.map(({ step, title, desc }) => (
            <div
              key={step}
              className="p-5 rounded-2xl bg-white/5 border border-amber-500/20 hover:border-amber-400/40 backdrop-blur-md transition"
            >
              <span className="inline-block px-2.5 py-0.5 rounded-md bg-amber-500/15 text-amber-400 text-xs font-extrabold">
                Step {step}
              </span>
              <h3 className="mt-3 text-sm sm:text-base font-bold text-white">
                {title}
              </h3>
              <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/10 border border-amber-500/20 flex flex-wrap items-center justify-around gap-4 text-xs text-slate-300">
          <span>⚡ Instant Page Setup</span>
          <span>🔒 Secure OAuth Login</span>
          <span>💳 Razorpay Integration Ready</span>
        </div>
      </div>
    </main>
  );
}
