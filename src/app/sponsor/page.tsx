"use client";

import { useState } from "react";
import Link from "next/link";

/**
 * Sponsorship Payment Page — Premium two-column checkout with donation tier selection,
 * payment method toggle, billing form, and order summary.
 * Route: /sponsor
 */
export default function SponsorPage() {
    const [selectedTier, setSelectedTier] = useState(1);
    const [frequency, setFrequency] = useState("monthly");
    const [paymentMethod, setPaymentMethod] = useState("card");

    const tiers = [
        {
            id: 0, name: "Basic", amount: 30, desc: "Support a community school",
            icon: <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" /></svg>
        },
        {
            id: 1, name: "Standard", amount: 60, desc: "Full classroom support",
            icon: <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" /></svg>,
            badge: "Popular"
        },
        {
            id: 2, name: "Premium", amount: 100, desc: "Complete community program",
            icon: <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" /></svg>
        },
    ];

    const paymentMethods = [
        {
            id: "card", label: "Credit Card",
            icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" /></svg>
        },
        {
            id: "paypal", label: "PayPal",
            icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" /></svg>
        },
        {
            id: "bank", label: "Bank Transfer",
            icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z" /></svg>
        },
    ];

    const impactItems = [
        {
            icon: <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>,
            label: "Textbooks for the community"
        },
        {
            icon: <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>,
            label: "Teacher training programs"
        },
        {
            icon: <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>,
            label: "Clean water access"
        },
        {
            icon: <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>,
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
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" /></svg>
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
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" /></svg>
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
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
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
                                                <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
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
                                                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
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
                                        placeholder="4242 4242 4242 4242"
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-primary focus:ring-3 focus:ring-primary/10"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-sm font-medium text-gray-700 mb-1.5 block">Expiry</label>
                                        <input
                                            type="text"
                                            placeholder="MM / YY"
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-primary focus:ring-3 focus:ring-primary/10"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-700 mb-1.5 block">CVC</label>
                                        <input
                                            type="text"
                                            placeholder="123"
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-primary focus:ring-3 focus:ring-primary/10"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-700 mb-1.5 block">Name on Card</label>
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-primary focus:ring-3 focus:ring-primary/10"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-700 mb-1.5 block">Email</label>
                                    <input
                                        type="email"
                                        placeholder="john@example.com"
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-primary focus:ring-3 focus:ring-primary/10"
                                    />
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
                            <button className="btn btn-accent w-full btn-lg text-base mb-3 border-none">
                                Complete Sponsorship →
                            </button>

                            <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" /></svg>
                                <span>Secured by Stripe · 256-bit SSL</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
