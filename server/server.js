/**
 * SERVER.JS — Main Express server entry point.
 *
 * This is the backend API server for the nonprofit donation platform.
 * It connects to MongoDB, loads environment variables, and mounts all route modules.
 *
 * TO START:
 *   cd server && npm install && npm run dev
 *
 * ENVIRONMENT:
 *   - MONGODB_URI — MongoDB connection string
 *   - JWT_SECRET  — Secret for signing auth tokens
 *   - STRIPE_SECRET_KEY — Stripe secret key (test mode initially)
 *   - PORT — Server port (default 5000)
 */

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config({ path: "../.env" });

const app = express();
const PORT = process.env.PORT || 5000;

/* ── Middleware ─────────────────────────────── */
app.use(cors());
app.use(express.json());

/* ── Health Check ──────────────────────────── */
app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
});

/* ── Mount Routes ──────────────────────────── */
app.use("/api/donations", require("./routes/donations"));
app.use("/api/donors", require("./routes/donors"));
app.use("/api/campaigns", require("./routes/campaigns"));
app.use("/api/impact-reports", require("./routes/impactReports"));
app.use("/api/stripe", require("./routes/stripe"));

/* ── MongoDB Connection ────────────────────── */
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/onedollar";

mongoose
    .connect(MONGODB_URI)
    .then(() => {
        console.log("✅ Connected to MongoDB");
        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error("❌ MongoDB connection failed:", err.message);
        // Start server anyway for development without DB
        app.listen(PORT, () => {
            console.log(`⚠️  Server running WITHOUT database on http://localhost:${PORT}`);
        });
    });

module.exports = app;
