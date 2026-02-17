"use client";

import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";

/**
 * Footer — Refined NGO dark footer.
 * Fixes: CTA text+button fully centered, banner top padding fixed,
 * grid column headers baseline-aligned, button properly sized,
 * clear mt-16 gap between CTA and footer grid.
 */
export default function Footer() {
    return (
        <>
            {/* ── CTA Banner — lives OUTSIDE the footer so nothing clips it ── */}
            <div className="relative bg-hero-cta w-full mt-24 px-6 pt-16 pb-16 text-center flex flex-col items-center">

                {/* Top accent line */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />

                {/* Inner glow */}
                <div
                    className="absolute inset-0 opacity-10 pointer-events-none"
                    style={{ backgroundImage: "radial-gradient(circle at 25% 50%, #FBBF24 0%, transparent 55%)" }}
                />

                <p className="text-blue-300/70 text-xs font-semibold uppercase tracking-[0.2em] mb-3 relative z-10">
                    Join the Movement
                </p>
                <h3 className="text-2xl md:text-[2rem] font-extrabold text-white mb-4 leading-snug relative z-10">
                    Ready to Change a Community?
                </h3>
                <p className="text-blue-200/60 text-sm leading-relaxed mb-8 max-w-[380px] relative z-10">
                    It starts with just $1/day. Join thousands of sponsors building brighter futures together.
                </p>
                <Link
                    href="/sponsor"
                    className="btn btn-accent no-underline relative z-10 inline-flex items-center gap-2 px-8 py-3.5 text-sm font-bold rounded-xl"
                >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg> Start Sponsoring Today
                </Link>
            </div>

            {/* ── Footer ─────────────────────────────────────────────────── */}
            <footer className="relative overflow-hidden bg-footer">

                {/* Ambient orbs */}
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/4 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/4 rounded-full blur-[100px] pointer-events-none" />

                {/* ── Main Footer Grid ──────────────────────────────────── */}
                <div className="container-main pt-16 pb-0">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12 items-start">

                        {/* ── Brand ── */}
                        <div className="flex flex-col gap-5">
                            <Link
                                href="/"
                                className="flex items-center gap-3 font-bold no-underline text-white w-fit"
                            >
                                <span className="w-10 h-10 bg-gradient-to-br from-primary to-blue-700 rounded-xl flex items-center justify-center text-white shadow-lg flex-shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" /></svg>
                                </span>
                                <span className="text-[15px] leading-snug">
                                    <span className="text-blue-400 font-extrabold">One</span>
                                    <span className="font-bold">Dollar</span>
                                    <br />
                                    <span className="text-blue-400 font-extrabold">One</span>
                                    <span className="font-bold">Community</span>
                                </span>
                            </Link>

                            <p className="text-gray-500 text-sm leading-relaxed">
                                A nonprofit dedicated to ending poverty through collective community education —
                                one dollar at a time.
                            </p>

                            <div className="flex items-center gap-2.5">
                                {[
                                    { platform: "facebook", icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>, label: "Facebook" },
                                    { platform: "instagram", icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>, label: "Instagram" },
                                    { platform: "twitter", icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>, label: "Twitter / X" },
                                ].map(({ platform, icon, label }) => (
                                    <a
                                        key={platform}
                                        href={siteConfig.social[platform as keyof typeof siteConfig.social]}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={label}
                                        className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-primary hover:border-primary hover:text-white transition-all duration-200"
                                    >
                                        {icon}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* ── Navigate ── */}
                        <div className="flex flex-col gap-5">
                            <h4 className="text-[11px] font-bold text-white uppercase tracking-[0.16em] h-6 flex items-center">
                                Navigate
                            </h4>
                            <ul className="flex flex-col gap-3.5">
                                {siteConfig.footerLinks.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-gray-500 hover:text-white text-sm transition-colors duration-200 no-underline flex items-center gap-2.5 group"
                                        >
                                            <span className="w-1 h-1 rounded-full bg-gray-700 group-hover:bg-primary transition-colors duration-200 flex-shrink-0" />
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* ── Trust & Security ── */}
                        <div className="flex flex-col gap-5">
                            <h4 className="text-[11px] font-bold text-white uppercase tracking-[0.16em] h-6 flex items-center">
                                Trust & Security
                            </h4>
                            <ul className="flex flex-col gap-3.5">
                                {[
                                    { icon: <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" /></svg>, label: "Secure SSL Payment" },
                                    { icon: <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>, label: "Top Rated Charity" },
                                    { icon: <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>, label: "100% Tax Deductible" },
                                    { icon: <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" /></svg>, label: "Global Impact" },
                                ].map((item) => (
                                    <li key={item.label} className="flex items-center gap-3 text-sm text-gray-500">
                                        <span className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-xs flex-shrink-0">
                                            {item.icon}
                                        </span>
                                        {item.label}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* ── Newsletter ── */}
                        <div className="flex flex-col gap-5">
                            <h4 className="text-[11px] font-bold text-white uppercase tracking-[0.16em] h-6 flex items-center">
                                Stay Updated
                            </h4>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                Monthly impact reports and community stories — straight to your inbox.
                            </p>
                            {/* Form + no-spam all together — no-spam will never bleed out */}
                            <div className="flex flex-col gap-2">
                                <input
                                    type="email"
                                    placeholder="your@email.com"
                                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-primary/50 focus:bg-white/8 transition-all duration-200"
                                />
                                <button className="btn btn-accent w-full text-sm py-3 font-semibold">
                                    Subscribe →
                                </button>
                                <p className="text-gray-600 text-[11px] pt-1">
                                    No spam. Unsubscribe anytime.
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* ── Divider ───────────────────────────────────────── */}
                    <div className="mt-14 border-t border-white/6" />

                    {/* ── Bottom Bar ────────────────────────────────────── */}
                    {/*
                        Layout: [Legal links left] [Copyright center] [empty right]
                        Using a 3-col grid so copyright is truly centered regardless of link width.
                    */}
                    <div className="py-6 grid grid-cols-3 items-center">
                        {/* Left — empty spacer on mobile, legal links on sm+ */}
                        <div className="hidden sm:flex items-center gap-1">
                            {["Privacy", "Terms", "Cookie Policy"].map((item, i, arr) => (
                                <span key={item} className="flex items-center gap-1">
                                    <a
                                        href="#"
                                        className="text-gray-600 hover:text-gray-300 text-xs transition-colors duration-200 no-underline px-1.5"
                                    >
                                        {item}
                                    </a>
                                    {i < arr.length - 1 && (
                                        <span className="w-px h-3 bg-white/10 inline-block" />
                                    )}
                                </span>
                            ))}
                        </div>
                        <div className="sm:hidden" />

                        {/* Center — copyright always truly centered */}
                        <span className="text-gray-600 text-xs text-center whitespace-nowrap">
                            © {new Date().getFullYear()} One Dollar One Community. All Rights Reserved.
                        </span>

                        {/* Right — empty */}
                        <div />
                    </div>

                    {/* Mobile: legal links below copyright */}
                    <div className="flex sm:hidden items-center justify-center gap-1 pb-5">
                        {["Privacy", "Terms", "Cookie Policy"].map((item, i, arr) => (
                            <span key={item} className="flex items-center gap-1">
                                <a
                                    href="#"
                                    className="text-gray-600 hover:text-gray-300 text-xs transition-colors duration-200 no-underline px-1.5"
                                >
                                    {item}
                                </a>
                                {i < arr.length - 1 && (
                                    <span className="w-px h-3 bg-white/10 inline-block" />
                                )}
                            </span>
                        ))}
                    </div>

                </div>
            </footer>
        </>
    );
}