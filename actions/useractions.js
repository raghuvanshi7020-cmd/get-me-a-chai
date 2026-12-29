"use server";
import bcrypt from "bcryptjs";
import connectDb from "@/db/connectDb";
import User from "@/models/User";
import Payment from "@/models/Payment";

export const fetchUser = async (email) => {
  await connectDb();
  const u = await User.findOne({ email }).lean();
  if (!u) return null;
  return { ...u, _id: u._id.toString(), createdAt: u.createdAt?.toISOString(), updatedAt: u.updatedAt?.toISOString() };
};

export const fetchUserByUsername = async (username) => {
  await connectDb();
  const u = await User.findOne({ username }).lean();
  if (!u) return null;
  return { ...u, _id: u._id.toString(), createdAt: u.createdAt?.toISOString(), updatedAt: u.updatedAt?.toISOString() };
};

export const fetchPayments = async (username) => {
  await connectDb();
  const payments = await Payment.find({ to_user: username, done: true }).sort({ amount: -1 }).lean();
  return payments.map((p) => ({ ...p, _id: p._id.toString(), createdAt: p.createdAt?.toISOString(), updatedAt: p.updatedAt?.toISOString() }));
};

export const updateProfile = async (data, oldEmail) => {
  await connectDb();
  const existingUser = await User.findOne({ username: data.username });
  if (existingUser && existingUser.email !== oldEmail) {
    return { error: "Username already exists!" };
  }
  await User.updateOne(
    { email: oldEmail },
    {
      name: data.name,
      username: data.username,
      profilepic: data.profilepic,
      coverpic: data.coverpic,
      razorpayid: data.razorpayid,
      razorpaysecret: data.razorpaysecret,
    }
  );
  return { success: true };
};

export const registerUser = async ({ name, email, password }) => {
  await connectDb();
  const existing = await User.findOne({ email });
  if (existing) {
    return { error: "Email already registered! Please login." };
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  await User.create({
    name,
    email,
    username: email.split("@")[0],
    password: hashedPassword,
  });

  return { success: true };
};

export const createDemoOrder = async (amount, to_username, paymentform) => {
  await connectDb();
  const orderId = "order_demo_" + Date.now();

  await Payment.create({
    oid: orderId,
    amount: Number(amount),
    to_user: to_username,
    name: paymentform.name || "Anonymous",
    message: paymentform.message || "Enjoy your chai! ☕",
    done: false,
  });

  return { id: orderId, amount: Number(amount) };
};

export const verifyDemoPayment = async (orderId) => {
  await connectDb();
  await Payment.findOneAndUpdate({ oid: orderId }, { done: true });
  return { success: true };
};
