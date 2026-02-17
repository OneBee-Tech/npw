/**
 * Donor Model — Represents a registered donor/sponsor.
 *
 * Fields:
 *   - name, email, password (hashed) — Authentication basics
 *   - isAnonymous — Whether the donor prefers to remain anonymous
 *   - totalDonated — Running sum of all donations for quick dashboard access
 *   - createdAt — Registration timestamp
 */

const mongoose = require("mongoose");

const donorSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, unique: true, lowercase: true },
        password: { type: String, required: true },
        isAnonymous: { type: Boolean, default: false },
        totalDonated: { type: Number, default: 0 },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Donor", donorSchema);
