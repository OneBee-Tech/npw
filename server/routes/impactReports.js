/**
 * Impact Reports API Routes
 *
 * GET /api/impact-reports        — List all reports
 * GET /api/impact-reports/latest — Get the most recent report
 */

const express = require("express");
const router = express.Router();
const ImpactReport = require("../models/ImpactReport");

// List all impact reports
router.get("/", async (_req, res) => {
    try {
        const reports = await ImpactReport.find().sort({ year: -1, month: -1 });
        res.json({ success: true, data: reports });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// Get latest impact report
router.get("/latest", async (_req, res) => {
    try {
        const report = await ImpactReport.findOne().sort({ createdAt: -1 });
        if (!report) return res.status(404).json({ success: false, error: "No reports found" });
        res.json({ success: true, data: report });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

module.exports = router;
