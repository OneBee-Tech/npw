"use client";

import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import {
    StarIcon, AcademicCapIcon, LockIcon, CircleCheckIcon, GlobeIcon,
    FacebookIcon, InstagramIcon, TwitterXIcon,
} from "@/components/ui/icons";

/**
 * Footer — Refined NGO dark footer.
 */
export default function Footer() {
    return (
        <footer className="relative overflow-hidden bg-footer mt-24 border-t border-white/5">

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
                                <AcademicCapIcon className="w-5 h-5" />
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
                                { platform: "facebook", icon: <FacebookIcon />, label: "Facebook" },
                                { platform: "instagram", icon: <InstagramIcon />, label: "Instagram" },
                                { platform: "twitter", icon: <TwitterXIcon />, label: "Twitter / X" },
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
                            Trust &amp; Security
                        </h4>
                        <ul className="flex flex-col gap-3.5">
                            {[
                                { icon: <LockIcon className="w-3.5 h-3.5" />, label: "Secure SSL Payment" },
                                { icon: <StarIcon className="w-3.5 h-3.5" />, label: "Top Rated Charity" },
                                { icon: <CircleCheckIcon className="w-3.5 h-3.5" />, label: "100% Tax Deductible" },
                                { icon: <GlobeIcon className="w-3.5 h-3.5" />, label: "Global Impact" },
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
                <div className="py-6 grid grid-cols-3 items-center">
                    {/* Left — legal links on sm+ */}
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
                    <span className="text-gray-600 text-xs text-center">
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
    );
}