"use client";
import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { fetchUserByUsername, fetchPayments, createDemoOrder, verifyDemoPayment } from "@/actions/useractions";

export default function CreatorPage() {
  const { username = "creator" } = useParams();
  const [creator, setCreator] = useState(null);
  const [supporters, setSupporters] = useState([]);
  const [form, setForm] = useState({ name: "", message: "", amount: "" });
  const [statusMsg, setStatusMsg] = useState("");
  const [activeOrder, setActiveOrder] = useState(null);
  const [payMethod, setPayMethod] = useState("upi");
  const [isProcessing, setIsProcessing] = useState(false);

  const loadData = () => {
    fetchUserByUsername(username).then(setCreator);
    fetchPayments(username).then(setSupporters);
  };

  useEffect(() => {
    loadData();
  }, [username]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleOpenModal = async (quickAmt) => {
    const amount = quickAmt || Number(form.amount);
    if (!amount || amount <= 0) {
      setStatusMsg("Please enter a valid amount.");
      return;
    }
    const order = await createDemoOrder(amount, username, form);
    setActiveOrder(order);
  };

  const handleConfirmPayment = async () => {
    setIsProcessing(true);
    setTimeout(async () => {
      await verifyDemoPayment(activeOrder.id);
      setIsProcessing(false);
      setActiveOrder(null);
      setForm({ name: "", message: "", amount: "" });
      setStatusMsg("Payment successful! Thank you for the chai ☕");
      loadData();
      setTimeout(() => setStatusMsg(""), 4000);
    }, 1000);
  };

  const totalRaised = supporters.reduce((sum, s) => sum + s.amount, 0);
  const inputStyle = "w-full px-3.5 py-2 rounded-xl bg-slate-900/80 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/60";
  const cardStyle = "p-5 rounded-2xl bg-white/5 border border-amber-500/20 backdrop-blur-md";

  return (
    <div className="min-h-screen text-white pb-14">
      {/* Banner & Avatar */}
      <div className="relative h-44 bg-gradient-to-r from-slate-900 via-amber-950/40 to-slate-900 border-b border-amber-500/20">
        {creator?.coverpic && (
          <img src={creator.coverpic} alt="Cover" className="w-full h-full object-cover opacity-60" />
        )}
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-600 p-1 shadow-xl">
          {creator?.profilepic ? (
            <img src={creator.profilepic} alt={username} className="w-full h-full rounded-xl object-cover" />
          ) : (
            <div className="w-full h-full rounded-xl bg-slate-950 flex items-center justify-center text-2xl font-extrabold text-amber-400 uppercase">
              {username[0]}
            </div>
          )}
        </div>
      </div>

      {/* Creator Info */}
      <div className="mt-13 text-center px-4">
        <h1 className="text-xl font-extrabold">@{username}</h1>
        <p className="mt-1 text-xs text-slate-400">
          {creator?.name ? `Support ${creator.name} with a warm cup of chai ☕` : "Creating web apps & sharing code ☕"}
        </p>
        <p className="mt-1 text-xs text-amber-400/80">
          {supporters.length} Supporters • ₹{totalRaised} Raised
        </p>
        {statusMsg && (
          <div className="mt-3 inline-block px-4 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-xs text-amber-300">
            {statusMsg}
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto mt-7 px-4 grid md:grid-cols-2 gap-5">
        {/* Supporters List */}
        <div className={cardStyle}>
          <h2 className="text-base font-bold text-amber-300 mb-3">Recent Supporters</h2>
          {supporters.length === 0 ? (
            <p className="text-xs text-slate-400">No supporters yet. Be the first to buy a chai!</p>
          ) : (
            <div className="flex flex-col gap-2.5 max-h-68 overflow-y-auto pr-1">
              {supporters.map((s) => (
                <div key={s._id} className="p-2.5 rounded-xl bg-slate-900/70 border border-white/5 flex items-start gap-2.5 text-xs">
                  <span className="w-7 h-7 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">☕</span>
                  <div>
                    <p className="text-slate-200">
                      <strong className="text-white">{s.name}</strong> donated <strong className="text-amber-400">₹{s.amount}</strong>
                    </p>
                    <p className="text-slate-400 mt-0.5">&ldquo;{s.message}&rdquo;</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Payment Form */}
        <div className={cardStyle}>
          <h2 className="text-base font-bold text-amber-300 mb-3">Buy @{username} a Chai</h2>
          <div className="flex flex-col gap-2.5">
            <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name" className={inputStyle} />
            <input name="message" value={form.message} onChange={handleChange} placeholder="Write a message..." className={inputStyle} />
            <input type="number" name="amount" value={form.amount} onChange={handleChange} placeholder="Amount (₹)" className={inputStyle} />

            <button
              type="button"
              onClick={() => handleOpenModal()}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-sm font-bold text-slate-950 transition cursor-pointer"
            >
              Support Now
            </button>

            <div className="grid grid-cols-3 gap-2">
              {[50, 100, 500].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => handleOpenModal(amt)}
                  className="py-2 rounded-xl bg-slate-900 hover:bg-amber-500/20 border border-white/10 text-xs font-semibold text-amber-300 transition cursor-pointer"
                >
                  Pay ₹{amt}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Built-in Demo Payment Modal */}
      {activeOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
          <div className="w-full max-w-xs rounded-2xl bg-slate-900 border border-amber-500/30 p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <p className="text-xs text-slate-400">GetMeAChai Secure Checkout</p>
                <p className="text-base font-extrabold text-amber-400">₹{activeOrder.amount}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveOrder(null)}
                className="text-slate-400 hover:text-white text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Payment Method Tabs */}
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setPayMethod("upi")}
                className={`py-1.5 rounded-lg font-semibold border cursor-pointer ${
                  payMethod === "upi"
                    ? "bg-amber-500/20 border-amber-400 text-amber-300"
                    : "bg-slate-800 border-white/5 text-slate-400"
                }`}
              >
                UPI / GPay
              </button>
              <button
                type="button"
                onClick={() => setPayMethod("card")}
                className={`py-1.5 rounded-lg font-semibold border cursor-pointer ${
                  payMethod === "card"
                    ? "bg-amber-500/20 border-amber-400 text-amber-300"
                    : "bg-slate-800 border-white/5 text-slate-400"
                }`}
              >
                Debit / Credit Card
              </button>
            </div>

            {/* Method Details */}
            <div className="mt-3 text-left text-xs">
              {payMethod === "upi" ? (
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">Enter UPI ID</label>
                  <input type="text" defaultValue="supporter@okaxis" className={inputStyle} />
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <input type="text" defaultValue="4242 •••• •••• 4242" className={inputStyle} />
                  <div className="grid grid-cols-2 gap-2">
                    <input type="text" defaultValue="12/28" className={inputStyle} />
                    <input type="password" defaultValue="123" className={inputStyle} />
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              disabled={isProcessing}
              onClick={handleConfirmPayment}
              className="w-full mt-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-xs font-bold text-slate-950 transition cursor-pointer disabled:opacity-50"
            >
              {isProcessing ? "Processing Payment..." : `Pay ₹${activeOrder.amount} Now`}
            </button>

            <p className="mt-2.5 text-[10px] text-center text-slate-500">
              Demo Gateway • Order ID: {activeOrder.id}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
