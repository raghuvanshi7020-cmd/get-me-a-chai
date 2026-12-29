# ☕ GetMeAChai — Creator Crowdfunding Platform

A full-stack crowdfunding web application where creators can set up their public profile page and receive direct support (chai) with personal messages from fans and supporters.

## ✨ Features
- **Multi-Provider Authentication:** Sign in using **GitHub OAuth**, **Google OAuth**, or **Email & Password** (`NextAuth.js` + `bcryptjs`).
- **Creator Dashboard:** Protected route (`/dashboard`) to customize profile details, username, banner/avatar URLs, and payment settings.
- **Dynamic Creator Pages:** Public creator pages (`/[username]`) displaying recent supporters, total amount raised, and custom/quick donation options.
- **Built-in Checkout Modal:** Interactive UPI/Card payment modal with order creation and MongoDB verification.
- **Persistent Storage:** Powered by **MongoDB** & **Mongoose** for users and payment records.

## 🛠️ Tech Stack
- **Frontend:** Next.js (App Router), React, Tailwind CSS
- **Authentication:** NextAuth.js (GitHub, Google, Credentials)
- **Backend & Database:** Next.js Server Actions, MongoDB, Mongoose, `bcryptjs`

## 🚀 Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd get-me-a-chai
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure `.env.local` in the root folder:**
   ```env
   MONGO_URI=mongodb://localhost:27017/getmeachai
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your_secret_key

   GITHUB_ID=your_github_client_id
   GITHUB_SECRET=your_github_client_secret

   GOOGLE_ID=your_google_client_id
   GOOGLE_SECRET=your_google_client_secret
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.
