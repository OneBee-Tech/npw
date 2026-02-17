/**
 * Donors API Routes
 *
 * POST /api/donors/register  — Register a new donor
 * POST /api/donors/login     — Login donor
 * GET  /api/donors/profile   — Get donor profile (auth required)
 * GET  /api/donors           — List all donors (admin)
 */

const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const Donor = require("../models/Donor");

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-me";

/**
 * Auth middleware — Verifies JWT from Authorization header.
 * PRODUCTION: Use a proper auth library (passport, next-auth, etc.)
 */
function authMiddleware(req, res, next) {
    const token = req.headers.authorization?.replace("Bearer ", "");
    if (!token) return res.status(401).json({ success: false, error: "No token provided" });

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.donorId = decoded.id;
        next();
    } catch {
        res.status(401).json({ success: false, error: "Invalid token" });
    }
}

// Register
router.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // PRODUCTION: Hash password with bcrypt before storing
        const donor = await Donor.create({ name, email, password });
        const token = jwt.sign({ id: donor._id }, JWT_SECRET, { expiresIn: "7d" });

        res.status(201).json({ success: true, data: { donor, token } });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// Login
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        // PRODUCTION: Compare hashed password with bcrypt
        const donor = await Donor.findOne({ email, password });
        if (!donor) return res.status(401).json({ success: false, error: "Invalid credentials" });

        const token = jwt.sign({ id: donor._id }, JWT_SECRET, { expiresIn: "7d" });
        res.json({ success: true, data: { donor, token } });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// Profile (auth required)
router.get("/profile", authMiddleware, async (req, res) => {
    try {
        const donor = await Donor.findById(req.donorId).select("-password");
        if (!donor) return res.status(404).json({ success: false, error: "Not found" });
        res.json({ success: true, data: donor });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// List all donors (admin)
router.get("/", async (_req, res) => {
    try {
        const donors = await Donor.find().select("-password").sort({ createdAt: -1 });
        res.json({ success: true, data: donors });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

module.exports = router;
