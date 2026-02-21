"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    BookOpenIcon, AcademicCapIcon, GlobeIcon, CreditCardIcon,
    BanknoteIcon, BuildingLibraryIcon, CheckIcon, ShieldCheckIcon,
    StarIcon, LockIcon
} from "@/components/ui/icons";
import { stripeService } from "@/services/api";

/**
 * Sponsorship Payment Page — Premium two-column checkout with donation tier selection,
 * payment method toggle, billing form, and order summary.
 * Route: /sponsor
 */
export default function SponsorPage() {
    const router = useRouter();
    const [selectedTier, setSelectedTier] = useState(1);
    const [frequency, setFrequency] = useState("monthly");
    const [paymentMethod, setPaymentMethod] = useState("card");

    // Form fields
    const [cardNumber, setCardNumber] = useState("");
    const [expiry, setExpiry] = useState("");
    const [cvc, setCvc] = useState("");
    const [cardName, setCardName] = useState("");
    const [email, setEmail] = useState("");

    // UI state
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    // Form validation
    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.trim()) {
            newErrors.email = "Email is required";
        } else if (!emailRegex.test(email)) {
            newErrors.email = "Invalid email address";
        }

        // Card validation (only for Card payment method)
        if (paymentMethod === "card") {
            const cardRegex = /^[\d\s]{13,19}$/;
            if (!cardNumber.trim()) {
                newErrors.cardNumber = "Card number is required";
            } else if (!cardRegex.test(cardNumber.replace(/\s/g, ""))) {
                newErrors.cardNumber = "Invalid card number";
            }

            const expiryRegex = /^(0[1-9]|1[0-2])\s*\/\s*\d{2}$/;
            if (!expiry.trim()) {
                newErrors.expiry = "Expiry date is required";
            } else if (!expiryRegex.test(expiry)) {
                newErrors.expiry = "Invalid expiry (MM/YY)";
            }

            const cvcRegex = /^\d{3,4}$/;
            if (!cvc.trim()) {
                newErrors.cvc = "CVC is required";
            } else if (!cvcRegex.test(cvc)) {
                newErrors.cvc = "Invalid CVC";
            }

            if (!cardName.trim()) {
                newErrors.cardName = "Name on card is required";
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Form submission
    const handleSubmit = async () => {
        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);
        setErrors({});

        try {
            const amount = frequency === "annually"
                ? Math.round(selected.amount * 10)
                : selected.amount;

            const { sessionId, url } = await stripeService.createCheckoutSession({
                amount,
                currency: "usd",
                email,
                frequency,
                tier: selected.name,
                paymentMethod,
            });

            console.log("Checkout session created:", sessionId);

            // Redirect to Stripe checkout or thank you page
            if (url) {
                router.push(url);
            }
        } catch (error) {
            console.error("Payment error:", error);
            setErrors({ submit: "Payment failed. Please try again." });
        } finally {
            setIsSubmitting(false);
        }
    };

    const tiers = [
        {
            id: 0, name: "Basic", amount: 30, desc: "Support a community school",
            icon: <BookOpenIcon className="w-6 h-6 text-blue-600" />
        },
        {
            id: 1, name: "Standard", amount: 60, desc: "Full classroom support",
            icon: <AcademicCapIcon className="w-6 h-6 text-blue-600" />,
            badge: "Popular"
        },
        {
            id: 2, name: "Premium", amount: 100, desc: "Complete community program",
            icon: <GlobeIcon className="w-6 h-6 text-blue-600" />
        },
    ];

    const paymentMethods = [
        {
            id: "card", label: "Credit Card",
            icon: <CreditCardIcon className="w-5 h-5" />
        },
        {
            id: "paypal", label: "PayPal",
            icon: <BanknoteIcon className="w-5 h-5" />
        },
        {
            id: "bank", label: "Bank Transfer",
            icon: <BuildingLibraryIcon className="w-5 h-5" />
        },
    ];

    const impactItems = [
        {
            icon: <CheckIcon className="w-3 h-3" strokeWidth={3} />,
            label: "Textbooks for the community"
        },
        {
            icon: <CheckIcon className="w-3 h-3" strokeWidth={3} />,
            label: "Teacher training programs"
        },
        {
            icon: <CheckIcon className="w-3 h-3" strokeWidth={3} />,
            label: "Clean water access"
        },
        {
            icon: <CheckIcon className="w-3 h-3" strokeWidth={3} />,
            label: "Monthly impact reports"
        },
    ];

    const selected = tiers.find((t) => t.id === selectedTier)!;

    return (
        <div className="min-h-screen bg-section-alt">
            {/* Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="container-main flex items-center justify-between h-[72px]">
                    <Link href="/" className="flex items-center gap-2.5 font-bold no-underline text-gray-900">
                        <span className="w-9 h-9 bg-gradient-to-br from-primary to-blue-700 rounded-xl flex items-center justify-center text-white shadow-md">
                            <AcademicCapIcon className="w-5 h-5" />
                        </span>
                        <span className="text-[14px] leading-tight">
                            <span className="text-primary font-extrabold">One</span>
                            <span className="font-bold">Dollar</span>
                            <span className="text-primary font-extrabold"> One</span>
                            <span className="font-bold">Community</span>
                        </span>
                    </Link>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <span className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                            <LockIcon className="w-3 h-3" strokeWidth={2} />
                        </span>
                        Secure Checkout
                    </div>
                </div>
            </div>

            <div className="container-main py-10">
                {/* Steps indicator */}
                <div className="flex items-center justify-center gap-2 mb-10">
                    {[
                        { step: 1, label: "Select Plan" },
                        { step: 2, label: "Payment" },
                        { step: 3, label: "Confirmation" },
                    ].map((s, i) => (
                        <div key={s.step} className="flex items-center gap-2">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${s.step <= 2
                                ? "bg-primary text-white shadow-md"
                                : "bg-gray-200 text-gray-500"
                                }`}>
                                {s.step <= 1 ? (
                                    <CheckIcon className="w-3.5 h-3.5" strokeWidth={3} />
                                ) : s.step}
                            </div>
                            <span className={`text-sm font-medium hidden sm:block ${s.step <= 2 ? "text-gray-900" : "text-gray-400"}`}>
                                {s.label}
                            </span>
                            {i < 2 && <div className={`w-12 h-px ${s.step < 2 ? "bg-primary" : "bg-gray-200"}`} />}
                        </div>
                    ))}
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {/* Left — Form (2 cols) */}
                    <div className="md:col-span-2 space-y-6">
                        {/* Tier Selection */}
                        <div className="card p-6 md:p-8">
                            <h2 className="text-lg font-bold mb-1">Choose Your Impact Level</h2>
                            <p className="text-sm text-gray-500 mb-6">Select a sponsorship tier that matches your giving potential.</p>

                            {/* Frequency toggle */}
                            <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1 w-fit mb-6">
                                {["monthly", "annually"].map((freq) => (
                                    <button
                                        key={freq}
                                        onClick={() => setFrequency(freq)}
                                        className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 border-none cursor-pointer ${frequency === freq
                                            ? "bg-white text-gray-900 shadow-sm"
                                            : "bg-transparent text-gray-500 hover:text-gray-700"
                                            }`}
                                    >
                                        {freq === "monthly" ? "Monthly" : "Annually"}
                                        {freq === "annually" && <span className="text-emerald-600 text-[10px] font-bold ml-1">-17%</span>}
                                    </button>
                                ))}
                            </div>

                            <div className="grid grid-cols-3 gap-4">
                                {tiers.map((tier) => (
                                    <button
                                        key={tier.id}
                                        onClick={() => setSelectedTier(tier.id)}
                                        className={`relative p-5 rounded-2xl text-left transition-all duration-300 cursor-pointer border-2 ${selectedTier === tier.id
                                            ? "border-primary bg-primary/[0.03] shadow-md ring-1 ring-primary/20"
                                            : "border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm"
                                            }`}
                                    >
                                        {tier.badge && (
                                            <span className="absolute -top-2.5 left-4 inline-flex items-center gap-1 bg-gradient-to-r from-amber-500 to-amber-400 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">
                                                <StarIcon className="w-2.5 h-2.5" />
                                                {tier.badge}
                                            </span>
                                        )}
                                        <span className="mb-2 block">{tier.icon}</span>
                                        <h4 className="font-bold text-gray-900 text-sm">{tier.name}</h4>
                                        <p className="text-2xl font-extrabold text-primary mt-1">
                                            ${frequency === "annually" ? Math.round(tier.amount * 10) : tier.amount}
                                            <span className="text-xs text-gray-400 font-medium">/{frequency === "monthly" ? "mo" : "yr"}</span>
                                        </p>
                                        <p className="text-xs text-gray-500 mt-1">{tier.desc}</p>
                                        {selectedTier === tier.id && (
                                            <span className="absolute top-3 right-3 w-5 h-5 rounded-full bg-primary flex items-center justify-center text-white">
                                                <CheckIcon className="w-3 h-3" strokeWidth={3} />
                                            </span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Payment Method */}
                        <div className="card p-6 md:p-8">
                            <h2 className="text-lg font-bold mb-5">Payment Method</h2>

                            <div className="flex gap-3 mb-6">
                                {paymentMethods.map((method) => (
                                    <button
                                        key={method.id}
                                        onClick={() => setPaymentMethod(method.id)}
                                        className={`flex items-center gap-2 px-5 py-3 rounded-xl border-2 transition-all duration-200 cursor-pointer text-sm font-medium ${paymentMethod === method.id
                                            ? "border-primary bg-primary/5 text-primary"
                                            : "border-gray-100 bg-white text-gray-600 hover:border-gray-200"
                                            }`}
                                    >
                                        {method.icon}
                                        <span className="hidden sm:inline">{method.label}</span>
                                    </button>
                                ))}
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm font-medium text-gray-700 mb-1.5 block">Card Number</label>
                                    <input
                                        type="text"
                                        value={cardNumber}
                                        onChange={(e) => setCardNumber(e.target.value)}
                                        placeholder="4242 4242 4242 4242"
                                        className={`w-full px-4 py-3 rounded-xl border ${errors.cardNumber ? 'border-red-500' : 'border-gray-200'} bg-white text-sm focus:outline-none focus:border-primary focus:ring-3 focus:ring-primary/10`}
                                    />
                                    {errors.cardNumber && <p className="text-red-500 text-xs mt-1">{errors.cardNumber}</p>}
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-sm font-medium text-gray-700 mb-1.5 block">Expiry</label>
                                        <input
                                            type="text"
                                            value={expiry}
                                            onChange={(e) => setExpiry(e.target.value)}
                                            placeholder="MM / YY"
                                            className={`w-full px-4 py-3 rounded-xl border ${errors.expiry ? 'border-red-500' : 'border-gray-200'} bg-white text-sm focus:outline-none focus:border-primary focus:ring-3 focus:ring-primary/10`}
                                        />
                                        {errors.expiry && <p className="text-red-500 text-xs mt-1">{errors.expiry}</p>}
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-700 mb-1.5 block">CVC</label>
                                        <input
                                            type="text"
                                            value={cvc}
                                            onChange={(e) => setCvc(e.target.value)}
                                            placeholder="123"
                                            className={`w-full px-4 py-3 rounded-xl border ${errors.cvc ? 'border-red-500' : 'border-gray-200'} bg-white text-sm focus:outline-none focus:border-primary focus:ring-3 focus:ring-primary/10`}
                                        />
                                        {errors.cvc && <p className="text-red-500 text-xs mt-1">{errors.cvc}</p>}
                                    </div>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-700 mb-1.5 block">Name on Card</label>
                                    <input
                                        type="text"
                                        value={cardName}
                                        onChange={(e) => setCardName(e.target.value)}
                                        placeholder="John Doe"
                                        className={`w-full px-4 py-3 rounded-xl border ${errors.cardName ? 'border-red-500' : 'border-gray-200'} bg-white text-sm focus:outline-none focus:border-primary focus:ring-3 focus:ring-primary/10`}
                                    />
                                    {errors.cardName && <p className="text-red-500 text-xs mt-1">{errors.cardName}</p>}
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-700 mb-1.5 block">Email</label>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="john@example.com"
                                        className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-500' : 'border-gray-200'} bg-white text-sm focus:outline-none focus:border-primary focus:ring-3 focus:ring-primary/10`}
                                    />
                                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right — Order Summary */}
                    <div className="md:col-span-1">
                        <div className="card p-6 md:p-8 sticky top-24">
                            <h3 className="text-lg font-bold mb-5">Order Summary</h3>

                            {/* Selected plan */}
                            <div className="p-4 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100/50 border border-gray-100 mb-5">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm text-gray-600">{selected.name} Plan</span>
                                    <span className="text-sm font-bold text-gray-900">
                                        ${frequency === "annually" ? Math.round(selected.amount * 10) : selected.amount}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-xs text-gray-400">Billed {frequency}</span>
                                    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-xs text-primary hover:underline bg-transparent border-none cursor-pointer">
                                        Change
                                    </button>
                                </div>
                            </div>

                            {/* Impact preview */}
                            <div className="space-y-3 mb-6">
                                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Your impact includes</h4>
                                {impactItems.map((item) => (
                                    <div key={item.label} className="flex items-center gap-2.5 text-sm text-gray-600">
                                        <span className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                                            {item.icon}
                                        </span>
                                        {item.label}
                                    </div>
                                ))}
                            </div>

                            {/* Divider */}
                            <div className="border-t border-gray-100 pt-5 mb-5">
                                <div className="flex items-center justify-between mb-1">
                                    <span className="font-bold text-gray-900">Total</span>
                                    <span className="text-2xl font-extrabold text-primary">
                                        ${frequency === "annually" ? Math.round(selected.amount * 10) : selected.amount}
                                        <span className="text-xs text-gray-400 font-medium">/{frequency === "monthly" ? "mo" : "yr"}</span>
                                    </span>
                                </div>
                                <p className="text-xs text-gray-400">Cancel anytime. 100% tax deductible.</p>
                            </div>

                            {/* Submit */}
                            {errors.submit && (
                                <div className="mb-3 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
                                    {errors.submit}
                                </div>
                            )}
                            <button
                                onClick={handleSubmit}
                                disabled={isSubmitting}
                                className="btn btn-accent w-full btn-lg text-base mb-3 border-none disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? "Processing..." : "Complete Sponsorship →"}
                            </button>

                            <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                                <ShieldCheckIcon className="w-3.5 h-3.5" />
                                <span>Secured by Stripe · 256-bit SSL</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
