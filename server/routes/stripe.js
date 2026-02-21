/**
 * Stripe Integration Routes
 *
 * POST /api/stripe/create-checkout-session — Create a Stripe Checkout session
 * POST /api/stripe/webhook                 — Handle Stripe webhook events
 */

const express = require("express");
const router = express.Router();
const Donation = require("../models/Donation");

// Initialize Stripe
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

// Create checkout session
router.post("/create-checkout-session", async (req, res) => {
    try {
        const { amount, frequency, email, tier, paymentMethod } = req.body;

        // Validation
        if (!amount || !email || !frequency) {
            return res.status(400).json({
                success: false,
                error: "Missing required fields: amount, email, frequency"
            });
        }

        if (!process.env.STRIPE_SECRET_KEY) {
            console.error("[Stripe] STRIPE_SECRET_KEY not configured");
            return res.status(500).json({
                success: false,
                error: "Payment system not configured. Please contact support."
            });
        }

        console.log(`[Stripe] Creating session: $${amount} ${frequency} for ${email}`);

        // Create Stripe checkout session
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            line_items: [
                {
                    price_data: {
                        currency: "usd",
                        product_data: {
                            name: `${tier || "Community"} Sponsorship`,
                            description: `${frequency === "monthly" ? "Monthly" : "Annual"} recurring donation`,
                        },
                        unit_amount: amount * 100, // Convert to cents
                        ...(frequency !== "one-time" && {
                            recurring: { interval: frequency === "monthly" ? "month" : "year" },
                        }),
                    },
                    quantity: 1,
                },
            ],
            mode: frequency === "one-time" ? "payment" : "subscription",
            customer_email: email,
            success_url: `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"}/thank-you?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"}/sponsor`,
            metadata: {
                tier: tier || "Standard",
                frequency,
                paymentMethod: paymentMethod || "card",
            },
        });

        console.log(`[Stripe] Session created: ${session.id}`);

        res.json({
            success: true,
            data: {
                id: session.id,
                url: session.url,
                amount_total: session.amount_total,
            }
        });
    } catch (err) {
        console.error("[Stripe] Error creating checkout session:", err);
        res.status(500).json({
            success: false,
            error: "Failed to create checkout session. Please try again."
        });
    }
});

// Get checkout session by ID
router.get("/session/:sessionId", async (req, res) => {
    try {
        const { sessionId } = req.params;

        if (!sessionId) {
            return res.status(400).json({
                success: false,
                error: "Session ID is required"
            });
        }

        if (!process.env.STRIPE_SECRET_KEY) {
            return res.status(500).json({
                success: false,
                error: "Payment system not configured"
            });
        }

        // Retrieve session from Stripe
        const session = await stripe.checkout.sessions.retrieve(sessionId);

        res.json({
            success: true,
            data: {
                id: session.id,
                amount_total: session.amount_total,
                currency: session.currency,
                customer_email: session.customer_email || session.customer_details?.email,
                metadata: session.metadata || {},
                status: session.status,
            }
        });
    } catch (err) {
        console.error("[Stripe] Error retrieving session:", err);
        res.status(500).json({
            success: false,
            error: "Failed to retrieve session"
        });
    }
});

// Stripe webhook handler
router.post("/webhook", express.raw({ type: "application/json" }), async (req, res) => {
    const sig = req.headers["stripe-signature"];

    let event;

    try {
        // Verify webhook signature
        if (!process.env.STRIPE_WEBHOOK_SECRET) {
            console.warn("[Stripe Webhook] STRIPE_WEBHOOK_SECRET not configured - skipping verification");
        } else {
            event = stripe.webhooks.constructEvent(
                req.body,
                sig,
                process.env.STRIPE_WEBHOOK_SECRET
            );
        }

        // If verification is skipped, parse the body manually
        if (!event) {
            event = JSON.parse(req.body.toString());
        }

        console.log(`[Stripe Webhook] Event received: ${event.type}`);

        // Handle specific events
        switch (event.type) {
            case "checkout.session.completed": {
                const session = event.data.object;

                // Save donation to database
                try {
                    const donation = new Donation({
                        amount: session.amount_total / 100, // Convert from cents
                        currency: session.currency || "usd",
                        frequency: session.metadata?.frequency || "monthly",
                        tier: session.metadata?.tier || "Standard",
                        email: session.customer_email || session.customer_details?.email,
                        stripeSessionId: session.id,
                        stripeCustomerId: session.customer,
                        status: "completed",
                        paymentMethod: session.metadata?.paymentMethod || "card",
                    });

                    await donation.save();
                    console.log(`[Stripe Webhook] Donation saved: ${donation._id}`);
                } catch (dbErr) {
                    console.error("[Stripe Webhook] Failed to save donation:", dbErr);
                }
                break;
            }

            case "invoice.paid": {
                const invoice = event.data.object;
                console.log(`[Stripe Webhook] Invoice paid: ${invoice.id}`);
                // Update subscription status in database if needed
                break;
            }

            case "invoice.payment_failed": {
                const invoice = event.data.object;
                console.log(`[Stripe Webhook] Payment failed: ${invoice.id}`);
                // Handle failed payment (send email notification, etc.)
                break;
            }

            default:
                console.log(`[Stripe Webhook] Unhandled event type: ${event.type}`);
        }

        res.json({ received: true });
    } catch (err) {
        console.error("[Stripe Webhook] Error:", err.message);
        res.status(400).send(`Webhook Error: ${err.message}`);
    }
});

module.exports = router;
