# 🎓 One Dollar. One Child. One Future.

> A full-stack nonprofit donation platform empowering communities through collective education.

---

## 🏗️ Tech Stack

| Layer      | Technology                        |
|-----------|-----------------------------------|
| Frontend  | Next.js 15 (App Router), Tailwind CSS, TypeScript |
| Backend   | Node.js, Express, MongoDB + Mongoose |
| Payments  | Stripe (mock mode, production-ready hooks) |
| Auth      | JWT (scaffold — replace with next-auth/passport) |

---

## 📁 Project Structure

```
project3/
├── src/                         # Next.js frontend
│   ├── app/                     # Pages (App Router)
│   │   ├── page.tsx             # Homepage
│   │   ├── our-story/           # Mission page
│   │   ├── sponsor/             # Payment checkout
│   │   ├── thank-you/           # Donation confirmation
│   │   ├── impact-report/       # Transparency report
│   │   ├── gratitude-wall/      # Donor recognition
│   │   ├── my-impact/           # Donor dashboard
│   │   └── admin/               # Admin dashboard
│   │       ├── donations/       # Donation management
│   │       └── projects/        # Project editor CMS
│   ├── components/
│   │   ├── layout/              # Navbar, Footer, MainLayout, AdminLayout
│   │   └── ui/                  # StatCard, SectionHeader, DonorCard, StoryCard
│   ├── config/
│   │   └── siteConfig.ts        # Centralized site configuration
│   └── services/
│       └── api.ts               # API abstraction layer
├── server/                      # Express backend
│   ├── server.js                # Entry point
│   ├── models/                  # Mongoose schemas
│   │   ├── Donor.js
│   │   ├── Donation.js
│   │   ├── Campaign.js
│   │   └── ImpactReport.js
│   └── routes/                  # API route handlers
│       ├── donations.js
│       ├── donors.js
│       ├── campaigns.js
│       ├── impactReports.js
│       └── stripe.js
└── .env.example                 # Environment variable template
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+
- **MongoDB** (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

### 1. Clone & Install

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server && npm install && cd ..
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your values:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
MONGODB_URI=mongodb://localhost:27017/onedollar
JWT_SECRET=your-secret-key
PORT=5000
```

### 3. Run Development Servers

```bash
# Terminal 1 — Frontend (port 3000)
npm run dev

# Terminal 2 — Backend (port 5000)
cd server && npm run dev
```

Visit **http://localhost:3000** for the frontend.

---

## 📄 Pages Overview

| Route              | Description                          | Auth     |
|--------------------|--------------------------------------|----------|
| `/`                | Homepage with hero, tiers, stats     | Public   |
| `/our-story`       | Mission, values, team                | Public   |
| `/sponsor`         | Donation checkout form               | Public   |
| `/thank-you`       | Post-donation confirmation           | Public   |
| `/impact-report`   | Monthly transparency report          | Public   |
| `/gratitude-wall`  | Community supporter recognition      | Public   |
| `/my-impact`       | Donor personal dashboard             | Donor    |
| `/admin`           | Campaign analytics overview          | Admin    |
| `/admin/donations` | Transaction management               | Admin    |
| `/admin/projects`  | Project editor CMS                   | Admin    |

---

## ⚙️ Configuration

All site-wide settings are controlled via `src/config/siteConfig.ts`:

- **Page visibility** — Toggle pages on/off with `pages` flags
- **Navigation** — Auto-generated from enabled pages
- **Donation tiers** — Configurable amounts, features, CTAs
- **Impact stats** — Homepage counter values
- **Social links** — Footer social media URLs

---

## 💳 Stripe Integration

The payment flow uses **mock mode** by default. To connect real Stripe:

1. Get your Stripe API keys from [dashboard.stripe.com](https://dashboard.stripe.com)
2. Add to `.env`:
   ```
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_PUBLISHABLE_KEY=pk_test_...
   ```
3. Uncomment real Stripe code in `server/routes/stripe.js`
4. Update `src/app/sponsor/page.tsx` to call the API instead of redirect

---

## 📝 License

MIT — Built with ❤️ for communities worldwide.
# npw
# npw
