/**
 * Stripe Integration Routes
 *
 * POST /api/stripe/create-checkout-session — Create a Stripe Checkout session
 * POST /api/stripe/webhook                 — Handle Stripe webhook events
 *
 * INTEGRATION POINT:
 * This uses MOCK mode by default. To connect to real Stripe:
 * 1. Set STRIPE_SECRET_KEY in .env
 * 2. Uncomment the real Stripe logic below
 * 3. Set up webhook endpoint in Stripe Dashboard
 */

const express = require("express");
const router = express.Router();

// UNCOMMENT FOR PRODUCTION:
// const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

// Create checkout session (mock)
router.post("/create-checkout-session", async (req, res) => {
    try {
        const { amount, frequency, email } = req.body;

        /* ── MOCK MODE ─────────────────────────────── */
        console.log(`[Stripe Mock] Creating session: $${amount} ${frequency} for ${email}`);
        const mockSession = {
            id: `cs_mock_${Date.now()}`,
            url: `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"}/thank-you`,
            amount_total: amount * 100,
        };

        res.json({ success: true, data: mockSession });

        /* ── REAL STRIPE (uncomment) ───────────────── */
        // const session = await stripe.checkout.sessions.create({
        //   payment_method_types: ["card"],
        //   line_items: [
        //     {
        //       price_data: {
        //         currency: "usd",
        //         product_data: { name: "Community Sponsorship" },
        //         unit_amount: amount * 100,
        //         ...(frequency !== "one-time" && {
        //           recurring: { interval: frequency === "monthly" ? "month" : "year" },
        //         }),
        //       },
        //       quantity: 1,
        //     },
        //   ],
        //   mode: frequency === "one-time" ? "payment" : "subscription",
        //   customer_email: email,
        //   success_url: `${process.env.NEXT_PUBLIC_API_URL}/thank-you?session_id={CHECKOUT_SESSION_ID}`,
        //   cancel_url: `${process.env.NEXT_PUBLIC_API_URL}/sponsor`,
        // });
        // res.json({ success: true, data: { id: session.id, url: session.url } });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// Stripe webhook handler (mock)
router.post("/webhook", express.raw({ type: "application/json" }), (req, res) => {
    console.log("[Stripe Mock] Webhook received");
    // PRODUCTION: Verify webhook signature and handle events
    // const sig = req.headers["stripe-signature"];
    // const event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
    // Handle event.type: "checkout.session.completed", "invoice.paid", etc.
    res.json({ received: true });
});

module.exports = router;
