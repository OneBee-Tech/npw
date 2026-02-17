/**
 * Donation Model — Records each individual donation transaction.
 *
 * Fields:
 *   - donor — Reference to the Donor who made it (nullable for anonymous/guest)
 *   - amount — Dollar amount
 *   - frequency — "one-time", "monthly", or "annually"
 *   - campaign — Reference to a Campaign the donation supports
 *   - stripeSessionId — Stripe Checkout session ID for payment verification
 *   - status — Payment lifecycle: "pending" → "paid" → "refunded"
 *   - receiptSent — Whether the confirmation email was sent
 */

const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema(
    {
        donor: { type: mongoose.Schema.Types.ObjectId, ref: "Donor", default: null },
        guestName: { type: String, default: "" },
        guestEmail: { type: String, default: "" },
        amount: { type: Number, required: true },
        frequency: { type: String, enum: ["one-time", "monthly", "annually"], default: "one-time" },
        campaign: { type: mongoose.Schema.Types.ObjectId, ref: "Campaign", default: null },
        stripeSessionId: { type: String, default: "" },
        status: { type: String, enum: ["pending", "paid", "refunded"], default: "pending" },
        receiptSent: { type: Boolean, default: false },
        isAnonymous: { type: Boolean, default: false },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Donation", donationSchema);
