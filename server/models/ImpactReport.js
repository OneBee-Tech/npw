/**
 * ImpactReport Model — Monthly transparency report.
 *
 * Fields:
 *   - month, year, title, region — Report identity
 *   - author — Field director info
 *   - stats — Key achievement metrics
 *   - story — Featured story with title, body, quote, images
 *   - fundAllocation — Array of fund distribution entries
 *   - totalFunds — Total funds deployed in the period
 *   - videoUrl — Community message video link
 */

const mongoose = require("mongoose");

const impactReportSchema = new mongoose.Schema(
    {
        month: { type: String, required: true },
        year: { type: Number, required: true },
        title: { type: String, required: true },
        region: { type: String, default: "" },
        dateRange: { type: String, default: "" },
        author: {
            name: { type: String, default: "" },
            role: { type: String, default: "" },
        },
        fieldNote: { type: String, default: "" },
        stats: [
            {
                icon: String,
                value: String,
                label: String,
                color: String,
            },
        ],
        story: {
            title: { type: String, default: "" },
            body: { type: String, default: "" },
            quote: { type: String, default: "" },
            quoteAuthor: { type: String, default: "" },
            images: [String],
        },
        fundAllocation: [
            {
                label: String,
                amount: String,
                percentage: Number,
                color: String,
            },
        ],
        totalFunds: { type: String, default: "$0" },
        videoUrl: { type: String, default: "" },
        upcomingProject: {
            title: { type: String, default: "" },
            description: { type: String, default: "" },
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("ImpactReport", impactReportSchema);
