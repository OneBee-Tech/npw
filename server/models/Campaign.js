/**
 * Campaign Model — Represents a community project / campaign.
 *
 * Fields:
 *   - title, description, location — Project details
 *   - goalAmount / raisedAmount — Funding progress
 *   - categories — Tags (e.g., "Education", "Infrastructure")
 *   - childrenImpacted — Impact metric
 *   - status — "planning" | "active" | "completed"
 *   - media — Array of image/video URLs
 *   - coordinator — Name of the field coordinator
 */

const mongoose = require("mongoose");

const campaignSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        description: { type: String, default: "" },
        location: { type: String, default: "" },
        goalAmount: { type: Number, default: 0 },
        raisedAmount: { type: Number, default: 0 },
        categories: [{ type: String }],
        childrenImpacted: { type: Number, default: 0 },
        status: { type: String, enum: ["planning", "active", "completed"], default: "planning" },
        media: [{ type: String }],
        coordinator: { type: String, default: "" },
        expectedCompletion: { type: Date },
        showOnMap: { type: Boolean, default: true },
        includeInReport: { type: Boolean, default: false },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Campaign", campaignSchema);
