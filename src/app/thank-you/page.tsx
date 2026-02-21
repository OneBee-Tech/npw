"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
    AcademicCapIcon, HeartIcon, SparklesIcon, EnvelopeIcon,
    GlobeIcon, PlayIcon, BarChartIcon, EnvelopeOpenIcon,
    FacebookIcon, TwitterXIcon, InstagramIcon
} from "@/components/ui/icons";
import { stripeService } from "@/services/api";

/**
 * Donation Confirmation / Thank You Page.
 * Shown after successful donation with confirmation details,
 * next steps, and social share buttons.
 * Route: /thank-you?session_id=XXX
 */
export default function ThankYouPage() {
    const searchParams = useSearchParams();
    const sessionId = searchParams.get("session_id");

    const [donation, setDonation] = useState<{
        confirmationNumber: string;
        amount: number;
        frequency: string;
        campaign: string;
        region: string;
        email: string;
    } | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!sessionId) {
            // If no session ID, show default message
            setDonation({
                confirmationNumber: "PENDING",
                amount: 0,
                frequency: "month",
                campaign: "Supporting Education",
                region: "Southeast Asia",
                email: "",
            });
            setLoading(false);
            return;
        }

        // Fetch real session data
        const fetchSessionData = async () => {
            try {
                const response = await stripeService.getCheckoutSession(sessionId);

                if (!response.success || !response.data) {
                    throw new Error(response.error || "Failed to retrieve payment details");
                }

                const sessionData = response.data;
                setDonation({
                    confirmationNumber: sessionData.id.slice(-8).toUpperCase(),
                    amount: sessionData.amount_total / 100, // Convert from cents
                    frequency: sessionData.metadata.frequency || "month",
                    campaign: `${sessionData.metadata.tier || "Standard"} Sponsorship`,
                    region: "Southeast Asia",
                    email: sessionData.customer_email || "",
                });
            } catch (err) {
                console.error("Error fetching session:", err);
                setError("Unable to load payment details. Please check your email for confirmation.");
                // Show default data
                setDonation({
                    confirmationNumber: "PENDING",
                    amount: 0,
                    frequency: "month",
                    campaign: "Supporting Education",
                    region: "Southeast Asia",
                    email: "",
                });
            } finally {
                setLoading(false);
            }
        };

        fetchSessionData();
    }, [sessionId]);

    if (loading) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-gray-500">Loading your confirmation...</p>
                </div>
            </div>
        );
    }

    if (!donation) {
        return null;
    }

    const shareUrl = typeof window !== "undefined" ? window.location.origin : "";
    const shareText = `I just donated to help children in need through OneDollar OneChild! Join me in making a difference. 💙`;

    return (
        <div className="min-h-screen bg-white">
            {/* Minimal Nav */}
            <header className="border-b border-gray-100">
                <div className="container-main flex items-center justify-between h-16">
                    <Link href="/" className="flex items-center gap-2 font-bold text-gray-900 no-underline">
                        <AcademicCapIcon className="w-5 h-5 text-primary" />
                        OneDollar. OneCommunity.
                    </Link>
                    <div className="flex gap-6 text-sm">
                        <Link href="/impact-report" className="text-gray-600 hover:text-primary no-underline">Our Impact</Link>
                        <Link href="/our-story" className="text-gray-600 hover:text-primary no-underline">Blog</Link>
                    </div>
                </div>
            </header>

            <main className="container-main py-16 max-w-4xl text-center">
                {/* Error Message */}
                {error && (
                    <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800">
                        {error}
                    </div>
                )}

                {/* Sparkle stars */}
                <div className="relative mb-8">
                    <div className="sparkle-star" style={{ top: "20px", left: "15%", animationDelay: "0s" }} />
                    <div className="sparkle-star" style={{ top: "10px", left: "30%", animationDelay: "0.5s", background: "#DBEAFE" }} />
                    <div className="sparkle-star" style={{ top: "30px", left: "50%", animationDelay: "1s" }} />
                    <div className="sparkle-star" style={{ top: "15px", left: "70%", animationDelay: "0.3s", background: "#DBEAFE" }} />
                    <div className="sparkle-star" style={{ top: "25px", left: "85%", animationDelay: "0.8s" }} />

                    {/* Hero illustration */}
                    <div className="w-40 h-40 mx-auto bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mb-4">
                        <HeartIcon className="w-16 h-16 text-blue-500" strokeWidth={1} />
                    </div>
                    <p className="text-amber-500 text-sm font-semibold flex items-center justify-center gap-1.5">
                        <SparklesIcon className="w-4 h-4" />
                        Thank You!
                    </p>
                </div>

                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                    Thank You for Changing Futures!
                </h1>
                <p className="text-lg text-gray-500 mb-12">
                    Your <strong className="text-primary">${donation.amount} a {donation.frequency}</strong> is now providing education, meals, and hope to children in need.
                </p>

                {/* ── Two Column: Confirmation + Video ──── */}
                <div className="grid md:grid-cols-2 gap-6 mb-12 text-left">
                    {/* Confirmation Card */}
                    <div className="card p-6">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Donation Confirmation</p>
                        <div className="flex items-start gap-4 mb-4">
                            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                                <EnvelopeIcon className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">{donation.campaign}</h3>
                                <p className="text-sm text-gray-500 flex items-center gap-1">
                                    <GlobeIcon className="w-3.5 h-3.5" />
                                    {donation.region}
                                </p>
                                <div className="mt-2 inline-block bg-gray-50 px-3 py-1 rounded-lg">
                                    <p className="text-xs text-gray-400">Confirmation Number</p>
                                    <p className="text-sm font-bold text-primary">#{donation.confirmationNumber}</p>
                                </div>
                            </div>
                        </div>
                        <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
                            <span className="text-sm text-gray-500">Total Donation</span>
                            <span className="font-bold text-gray-900">${donation.amount}.00 / {donation.frequency}</span>
                        </div>
                    </div>

                    {/* Video Message Card */}
                    <div className="card overflow-hidden">
                        <div className="relative h-full min-h-[200px] bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                            <img
                                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80"
                                alt="Community message"
                                loading="lazy"
                                className="w-full h-full object-cover opacity-80"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-xl cursor-pointer hover:scale-110 transition-transform">
                                    <PlayIcon className="w-6 h-6 text-primary ml-0.5" />
                                </div>
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                                <p className="text-white text-sm font-semibold">A message from our community</p>
                                <p className="text-white/60 text-xs">See the impact of your support.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── What Happens Next ─────────────────── */}
                <div className="card p-10 mb-12">
                    <h3 className="text-xl font-bold mb-8">What happens next?</h3>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <EnvelopeIcon className="w-7 h-7 text-amber-500" />,
                                title: "Check your email",
                                description: "We've sent you a confirmation receipt and details about the programs you're supporting.",
                            },
                            {
                                icon: <BarChartIcon className="w-7 h-7 text-amber-500" />,
                                title: "See the impact report",
                                description: "Discover how your collective contribution is changing lives in real-time.",
                                link: { text: "View report →", href: "/impact-report" },
                            },
                            {
                                icon: <EnvelopeOpenIcon className="w-7 h-7 text-amber-500" />,
                                title: "Watch your mailbox",
                                description: "In 2–3 weeks, you'll receive a special Welcome Kit with stories from the community.",
                            },
                        ].map((step, i) => (
                            <div key={i} className="text-center">
                                <div className="w-14 h-14 rounded-full bg-accent/10 mx-auto mb-3 flex items-center justify-center">
                                    {step.icon}
                                </div>
                                <h4 className="font-semibold mb-2">{step.title}</h4>
                                <p className="text-sm text-gray-500 mb-2">{step.description}</p>
                                {step.link && (
                                    <Link href={step.link.href} className="text-primary text-sm font-semibold no-underline hover:underline">
                                        {step.link.text}
                                    </Link>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* ── Share Section ─────────────────────── */}
                <div className="mb-8">
                    <h3 className="font-bold text-lg mb-2">Inspire others by sharing your impact</h3>
                    <p className="text-sm text-gray-500 mb-6">
                        Share the joy. You never know who you might inspire to join the movement.
                    </p>
                    <div className="flex gap-3 justify-center">
                        <a
                            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn text-sm px-6 bg-[#1877F2] text-white hover:opacity-90 no-underline flex items-center gap-2"
                        >
                            <FacebookIcon className="w-4 h-4" />
                            Share
                        </a>
                        <a
                            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn text-sm px-6 bg-[#1DA1F2] text-white hover:opacity-90 no-underline flex items-center gap-2"
                        >
                            <TwitterXIcon className="w-4 h-4" />
                            Tweet
                        </a>
                        <a
                            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn text-sm px-6 bg-gradient-to-r from-[#E1306C] to-[#C13584] text-white hover:opacity-90 no-underline flex items-center gap-2"
                        >
                            <InstagramIcon className="w-4 h-4" />
                            Share
                        </a>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="border-t border-gray-100 py-6">
                <div className="container-main flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
                    <span className="flex items-center gap-1.5">
                        <AcademicCapIcon className="w-4 h-4 text-primary" />
                        One Dollar. One Child. One Future.
                    </span>
                    <div className="flex gap-6 mt-2 md:mt-0">
                        <Link href="#" className="hover:text-primary no-underline">Manage My Donation</Link>
                        <Link href="/impact-report" className="hover:text-primary no-underline">Our Impact</Link>
                        <Link href="#" className="hover:text-primary no-underline">Contact Support</Link>
                    </div>
                </div>
                <p className="text-center text-xs text-gray-400 mt-4">
                    © {new Date().getFullYear()} One Dollar One Child. A registered 501(c)(3) nonprofit organization.
                </p>
            </footer>
        </div>
    );
}
