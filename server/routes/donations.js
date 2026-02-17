/**
 * Donations API Routes
 *
 * POST /api/donations       — Create a new donation
 * GET  /api/donations       — List all donations (admin)
 * GET  /api/donations/:id   — Get donation by ID
 */

const express = require("express");
const router = express.Router();
const Donation = require("../models/Donation");

// Create a new donation
router.post("/", async (req, res) => {
    try {
        const { amount, frequency, guestName, guestEmail, isAnonymous, campaign } = req.body;

        const donation = await Donation.create({
            amount,
            frequency: frequency || "one-time",
            guestName,
            guestEmail,
            isAnonymous: isAnonymous || false,
            campaign: campaign || null,
            status: "paid", // Mock: auto-mark as paid. Replace with Stripe webhook confirmation.
        });

        res.status(201).json({ success: true, data: donation });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// List all donations
router.get("/", async (_req, res) => {
    try {
        const donations = await Donation.find()
            .populate("donor", "name email")
            .sort({ createdAt: -1 })
            .limit(100);
        res.json({ success: true, data: donations });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// Get donation by ID
router.get("/:id", async (req, res) => {
    try {
        const donation = await Donation.findById(req.params.id).populate("donor", "name email");
        if (!donation) return res.status(404).json({ success: false, error: "Not found" });
        res.json({ success: true, data: donation });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

module.exports = router;
