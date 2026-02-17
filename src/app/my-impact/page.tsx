import MainLayout from "@/components/layout/MainLayout";
import StatCard from "@/components/ui/StatCard";
import {
    AcademicCapIcon, BuildingIcon, BeakerIcon, PlayIcon, HeartIcon,
    UsersIcon, DocumentIcon, DownloadIcon,
} from "@/components/ui/icons";
import Link from "next/link";

/**
 * Donor Impact Dashboard — Logged-in donor's personal dashboard.
 * Route: /my-impact
 *
 * Shows impact stats, monthly contribution breakdown, stories, documents.
 * AUTHENTICATION: This page should be protected for logged-in donors only.
 * Replace mock data with donorService.getProfile() API call.
 */

// Mock data — replace with API calls
const donor = {
    name: "Sarah",
    monthlyAmount: 30,
    stats: [
        { icon: <AcademicCapIcon className="w-5 h-5" />, value: "14,203", label: "Total Children in School", trend: "+12% this month", color: "blue" as const },
        { icon: <BuildingIcon className="w-5 h-5" />, value: "85", label: "Classrooms Funded", trend: "3 completed recently", trendPositive: false, color: "orange" as const },
        { icon: <BeakerIcon className="w-5 h-5" />, value: "42", label: "Clean Water Points", trend: "All operational", color: "green" as const },
    ],
    allocation: [
        { label: "Teacher Salaries", amount: "$15.00", color: "#2563EB" },
        { label: "School Meals", amount: "$10.00", color: "#F59E0B" },
        { label: "Materials", amount: "$5.00", color: "#F59E0B" },
    ],
    stories: [
        {
            image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&q=80",
            category: "Education",
            title: "Meet Mrs. Adebayo, our newest head teacher",
            excerpt: "With over 15 years of experience, Mrs. Adebayo is transforming how mathematics is taught in rural communities. See her first day.",
            linkText: "Watch Video",
            likes: 124,
            isVideo: true,
            date: "2 days ago",
        },
        {
            image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=400&q=80",
            category: "Resources",
            title: "300 New Textbooks Arrived",
            excerpt: "Thanks to the 'Materials' fund, students in the Laos region received brand new science and history textbooks.",
            likes: 89,
            date: "5 days ago",
        },
    ],
    documents: [
        { name: "October Impact Report", size: "2.4 MB • PDF" },
        { name: "Annual Tax Receipt", size: "1.1 MB • PDF" },
    ],
};

export default function MyImpactPage() {
    return (
        <MainLayout>
            <div className="bg-gray-50 min-h-screen">
                <div className="container-main py-10">
                    {/* Welcome */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold">Welcome back, {donor.name}!</h1>
                        <p className="text-gray-500">
                            Your community sponsorship is in action. Here is what we&apos;ve achieved together this month.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-[1fr_340px] gap-8">
                        {/* ── Left Column ───────────────── */}
                        <div className="space-y-8">
                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-4">
                                {donor.stats.map((stat, i) => (
                                    <StatCard key={i} {...stat} />
                                ))}
                            </div>

                            {/* Regions of Impact */}
                            <div className="card p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-semibold">Regions of Impact</h3>
                                    <div className="flex items-center gap-3 text-xs text-gray-500">
                                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-primary" /> Active</span>
                                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-400" /> Planning</span>
                                    </div>
                                </div>
                                {/* Map placeholder */}
                                <div className="w-full h-[250px] rounded-xl overflow-hidden relative">
                                    <img
                                        src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80"
                                        alt="Regions of impact"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-3 h-3 rounded-full bg-primary shadow-lg animate-pulse" style={{ position: "absolute", top: "40%", left: "45%" }} />
                                        <div className="w-3 h-3 rounded-full bg-primary shadow-lg animate-pulse" style={{ position: "absolute", top: "45%", left: "50%" }} />
                                        <div className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-lg" style={{ position: "absolute", top: "42%", left: "55%" }} />
                                    </div>
                                </div>
                            </div>

                            {/* Stories */}
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-semibold text-lg">Stories from the Field</h3>
                                    <Link href="/impact-report" className="text-primary text-sm font-semibold no-underline hover:underline">
                                        View All Stories →
                                    </Link>
                                </div>
                                <div className="space-y-4">
                                    {donor.stories.map((story, i) => (
                                        <div key={i} className="card overflow-hidden">
                                            <div className="grid md:grid-cols-[220px_1fr]">
                                                <div className="relative h-44 md:h-auto bg-gray-200">
                                                    <img src={story.image} alt={story.title} className="w-full h-full object-cover" />
                                                    {story.isVideo && (
                                                        <>
                                                            <span className="absolute top-3 left-3 badge bg-gray-900/70 text-white text-xs">Video Update</span>
                                                            <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/80 flex items-center justify-center">
                                                                <PlayIcon className="w-3.5 h-3.5 text-primary ml-0.5" />
                                                            </div>
                                                        </>
                                                    )}
                                                </div>
                                                <div className="p-5">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <span className="badge badge-blue text-xs">{story.category}</span>
                                                        <span className="text-xs text-gray-400">{story.date}</span>
                                                    </div>
                                                    <h4 className="font-semibold mb-2">{story.title}</h4>
                                                    <p className="text-sm text-gray-500 leading-relaxed mb-3">{story.excerpt}</p>
                                                    <div className="flex items-center gap-4">
                                                        <button className="text-sm font-semibold text-primary">{story.linkText || "Read Full Story"}</button>
                                                        <span className="text-sm text-gray-400 flex items-center gap-1">
                                                            <HeartIcon className="w-4 h-4" />
                                                            {story.likes}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* ── Right Column ──────────────── */}
                        <div className="space-y-6">
                            {/* Monthly Contribution */}
                            <div className="card p-6">
                                <h3 className="font-semibold mb-4">Your Monthly Contribution</h3>
                                <div className="flex justify-center mb-4">
                                    <div
                                        className="donut-chart"
                                        style={{
                                            background: `conic-gradient(
                        #2563EB 0deg 180deg,
                        #F59E0B 180deg 300deg,
                        #FCD34D 300deg 360deg
                      )`,
                                        }}
                                    >
                                        <div className="donut-center bg-white rounded-full" style={{ width: "110px", height: "110px" }}>
                                            <p className="text-2xl font-bold">${donor.monthlyAmount}</p>
                                            <p className="text-xs text-gray-400 uppercase">Monthly</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    {donor.allocation.map((item, i) => (
                                        <div key={i} className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                                                <span className="text-sm text-gray-600">{item.label}</span>
                                            </div>
                                            <span className="text-sm font-semibold">{item.amount}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Quick Actions */}
                            <div className="card p-6">
                                <h3 className="font-semibold mb-4">Quick Actions</h3>
                                <div className="space-y-2">
                                    <button className="btn btn-primary w-full text-sm">↗ Increase My Impact</button>
                                    <button className="btn btn-outline w-full text-sm inline-flex items-center gap-1.5">
                                        <UsersIcon className="w-4 h-4" />
                                        Refer a Friend
                                    </button>
                                    <button className="btn btn-outline w-full text-sm inline-flex items-center gap-1.5">
                                        <DocumentIcon className="w-4 h-4" />
                                        View Billing History
                                    </button>
                                </div>
                            </div>

                            {/* Documents */}
                            <div className="card p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-semibold">Documents</h3>
                                    <Link href="#" className="text-primary text-xs font-semibold no-underline">View All</Link>
                                </div>
                                <div className="space-y-3">
                                    {donor.documents.map((doc, i) => (
                                        <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
                                            <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-500">
                                                <DocumentIcon className="w-5 h-5" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm font-medium">{doc.name}</p>
                                                <p className="text-xs text-gray-400">{doc.size}</p>
                                            </div>
                                            <DownloadIcon className="w-4 h-4 text-gray-400" />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Support */}
                            <div className="rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 p-6 text-white">
                                <h4 className="font-semibold mb-1">Have questions?</h4>
                                <p className="text-sm text-gray-400 mb-4">Our community team is here to help.</p>
                                <button className="text-sm font-bold uppercase tracking-wide text-white flex items-center gap-2 hover:text-accent transition-colors">
                                    Contact Support →
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
