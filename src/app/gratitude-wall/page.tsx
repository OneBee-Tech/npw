"use client";

import { useState } from "react";
import MainLayout from "@/components/layout/MainLayout";
import DonorCard from "@/components/ui/DonorCard";

/**
 * Gratitude Wall — Masonry-style donor recognition grid with filter tabs.
 * Route: /gratitude-wall
 *
 * DYNAMIC CONTENT: Replace mockDonors with API call to donorService.getAll()
 */

const mockDonors = [
    {
        name: "Sarah Jenkins",
        location: "London, UK",
        quote: "Believe in the power of education! It's the greatest gift we can give.",
        badge: "Monthly Supporter",
        badgeColor: "green" as const,
        timeAgo: "2h ago",
        avatar: "https://i.pravatar.cc/150?img=47",
    },
    {
        name: "A Kind Supporter",
        quote: "Preferring to stay in the shadows but shining bright.",
        variant: "anonymous" as const,
    },
    {
        name: "The Miller Family",
        location: "Austin, Texas",
        quote: "We are visiting the project next month and wanted to contribute to the new school wing. Keep up the amazing work!",
        badge: "Top Contributor",
        badgeColor: "yellow" as const,
        variant: "photo" as const,
        avatar: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=300&fit=crop",
    },
    {
        name: "Marcus T.",
        location: "Berlin, Germany",
        avatar: "https://i.pravatar.cc/150?img=12",
    },
    {
        name: "Your Name Here",
        quote: "Join 1,240 others in making a difference today.",
        variant: "cta" as const,
    },
    {
        // teal row style — anonymousFriend flag triggers teal variant
        name: "Anonymous Friend",
        quote: "For the kids.",
        variant: "anonymous" as const,
        anonymousFriend: true,
    },
    {
        name: "James & Diane",
        location: "Toronto, CA",
        quote: "Sending love from Canada. We hope this small contribution helps build the new library.",
    },
    {
        name: "GreenEarth Co.",
        amount: "$2,500",
        corporate: true,
        variant: "corporate" as const,
        badge: "Eco Partner",
        badgeColor: "green" as const,
        avatar: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&h=300&fit=crop",
    },
    {
        // rose card style
        name: "A Kind Supporter",
        quote: "Every child deserves a chance.",
        roseCard: true,
    },
    {
        name: "Elena Rodriguez",
        location: "Madrid, Spain",
        quote: "Gracias for the work you do!",
        timeAgo: "12m ago",
        avatar: "https://i.pravatar.cc/150?img=32",
    },
];

const filterTabs = ["Show All", "Most Recent", "Top Impact"];

export default function GratitudeWallPage() {
    const [activeFilter, setActiveFilter] = useState("Show All");

    return (
        <MainLayout>

            {/* ── Hero Header ───────────────────────────────────────────── */}
            <header className="relative pt-20 pb-12 px-4 text-center overflow-hidden">
                {/* Decorative blurred orbs */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full opacity-30 pointer-events-none">
                    <div className="absolute top-10 left-10 w-64 h-64 bg-orange-500/20 rounded-full blur-3xl" />
                    <div className="absolute bottom-10 right-10 w-72 h-72 bg-orange-300/30 rounded-full blur-3xl" />
                </div>

                {/* z-10 wraps EVERYTHING so filter is never behind the orbs */}
                <div className="relative z-10 max-w-3xl mx-auto">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
                        The Heart of{" "}
                        <span className="text-orange-500">Our Community</span>
                    </h1>
                    <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                        Every dollar represents a life changed. Thank you for being the foundation of their future.
                    </p>

                    {/* Filter pill */}
                    <div className="mt-10 flex justify-center">
                        <div className="inline-flex bg-white p-1.5 rounded-full shadow-sm border border-slate-200">
                            {filterTabs.map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveFilter(tab)}
                                    className={`px-5 py-2 rounded-full font-medium text-sm transition-all ${
                                        activeFilter === tab
                                            ? "bg-orange-500 text-white shadow-md"
                                            : "text-slate-600 hover:bg-slate-50"
                                    }`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </header>

            {/* ── Masonry Grid ──────────────────────────────────────────── */}
            <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                {/* CSS columns masonry — matches reference .masonry-grid */}
                <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6">
                    {mockDonors.map((donor, i) => (
                        <div key={i} className="break-inside-avoid mb-6">
                            <DonorCard {...donor} />
                        </div>
                    ))}
                </div>

                {/* Load More — matches reference text link style */}
                <div className="text-center mt-12">
                    <button className="text-slate-500 hover:text-orange-500 font-semibold text-sm flex items-center justify-center mx-auto gap-1 transition-colors">
                        Load more supporters
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                </div>
            </main>

        </MainLayout>
    );
}