"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getActiveNavItems, siteConfig } from "@/config/siteConfig";

/**
 * Navbar — Premium glassmorphism nav with scroll-aware background transition.
 * - Transparent on hero sections, becomes frosted glass on scroll
 * - Active link indicator
 * - Config-driven navigation items
 */
export default function Navbar() {
    const navItems = getActiveNavItems();
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        let lastY = window.scrollY;

        const onScroll = () => {
            const currentY = window.scrollY;
            setScrolled(currentY > 40);
            // Hide when scrolling down past 80px, show when scrolling up
            if (currentY > 80) {
                setHidden(currentY > lastY);
            } else {
                setHidden(false);
            }
            lastY = currentY;
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    /* Pages with dark hero backgrounds need white text at top */
    const isHeroPage = pathname === "/" || pathname === "/our-story" || pathname === "/impact-report";
    const textColor = isHeroPage && !scrolled ? "text-white" : "text-gray-700";
    const textHover = isHeroPage && !scrolled ? "hover:text-white/80" : "hover:text-primary";
    const logoColor = isHeroPage && !scrolled ? "text-white" : "text-gray-900";

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${hidden ? "-translate-y-full" : "translate-y-0"} ${scrolled
                ? "bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-sm"
                : isHeroPage
                    ? "bg-transparent"
                    : "bg-white/90 backdrop-blur-md border-b border-gray-100"
                }`}
        >
            <nav className="container-main flex items-center justify-between h-[72px]">
                {/* Logo */}
                <Link href="/" className={`flex items-center gap-2.5 font-bold no-underline transition-colors duration-300 ${logoColor}`}>
                    <span className="w-9 h-9 bg-gradient-to-br from-primary to-blue-700 rounded-xl flex items-center justify-center text-white shadow-md">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" /></svg>
                    </span>
                    <span className="text-[15px] leading-tight">
                        <span className="text-primary font-extrabold">One</span>
                        <span className="font-bold">Dollar</span>
                        <br />
                        <span className="text-primary font-extrabold">One</span>
                        <span className="font-bold">Community</span>
                    </span>
                </Link>

                {/* Desktop Navigation — non-home links with increased spacing */}
                <div className="hidden md:flex items-center gap-4">
                    {navItems
                        .filter((item) => item.href !== "/")
                        .map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`relative text-sm font-medium px-5 py-2 rounded-lg transition-all duration-200 no-underline ${isActive
                                        ? "text-primary bg-primary/5"
                                        : `${textColor} ${textHover}`
                                        }`}
                                >
                                    {item.label}
                                    {isActive && (
                                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-primary rounded-full" />
                                    )}
                                </Link>
                            );
                        })}
                </div>

                {/* Right side: CTA + mobile toggle — ml-auto pushes it to the far right */}
                <div className="flex items-center gap-3 ml-auto md:ml-0">
                    <Link href="/sponsor" className="btn btn-primary text-sm no-underline px-5 py-2.5">
                        {siteConfig.donationCTA}
                    </Link>

                    {/* Mobile menu toggle */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden w-10 h-10 rounded-lg flex flex-col items-center justify-center gap-1.5 bg-transparent border-none cursor-pointer"
                        aria-label="Toggle menu"
                    >
                        <span className={`block w-5 h-[2px] rounded-full transition-all duration-300 ${isHeroPage && !scrolled ? "bg-white" : "bg-gray-700"
                            } ${mobileMenuOpen ? "rotate-45 translate-y-[5px]" : ""}`} />
                        <span className={`block w-5 h-[2px] rounded-full transition-all duration-300 ${isHeroPage && !scrolled ? "bg-white" : "bg-gray-700"
                            } ${mobileMenuOpen ? "opacity-0" : ""}`} />
                        <span className={`block w-5 h-[2px] rounded-full transition-all duration-300 ${isHeroPage && !scrolled ? "bg-white" : "bg-gray-700"
                            } ${mobileMenuOpen ? "-rotate-45 -translate-y-[5px]" : ""}`} />
                    </button>
                </div>
            </nav>

            {/* Mobile menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 shadow-lg animate-fade-in">
                    <div className="container-main py-4 flex flex-col gap-1">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`text-sm font-medium py-3 px-4 rounded-lg no-underline transition-colors ${pathname === item.href
                                    ? "text-primary bg-primary/5"
                                    : "text-gray-600 hover:bg-gray-50"
                                    }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
}