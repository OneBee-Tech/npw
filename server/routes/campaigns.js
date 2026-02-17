/**
 * Campaigns API Routes
 *
 * GET  /api/campaigns       — List all campaigns
 * GET  /api/campaigns/:id   — Get campaign by ID
 * POST /api/campaigns       — Create campaign (admin)
 * PUT  /api/campaigns/:id   — Update campaign (admin)
 */

const express = require("express");
const router = express.Router();
const Campaign = require("../models/Campaign");

// List all campaigns
router.get("/", async (_req, res) => {
    try {
        const campaigns = await Campaign.find().sort({ createdAt: -1 });
        res.json({ success: true, data: campaigns });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// Get campaign by ID
router.get("/:id", async (req, res) => {
    try {
        const campaign = await Campaign.findById(req.params.id);
        if (!campaign) return res.status(404).json({ success: false, error: "Not found" });
        res.json({ success: true, data: campaign });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// Create campaign (admin)
router.post("/", async (req, res) => {
    try {
        const campaign = await Campaign.create(req.body);
        res.status(201).json({ success: true, data: campaign });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// Update campaign (admin)
router.put("/:id", async (req, res) => {
    try {
        const campaign = await Campaign.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!campaign) return res.status(404).json({ success: false, error: "Not found" });
        res.json({ success: true, data: campaign });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

module.exports = router;
