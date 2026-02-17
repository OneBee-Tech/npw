import MainLayout from "@/components/layout/MainLayout";
import StatCard from "@/components/ui/StatCard";
import StoryCard from "@/components/ui/StoryCard";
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
        { icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" /></svg>, value: "14,203", label: "Total Children in School", trend: "+12% this month", color: "blue" as const },
        { icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205 3 1m1.5.5-1.5-.5M6.75 7.364V3h-3v18m3-13.636 10.5-3.819" /></svg>, value: "85", label: "Classrooms Funded", trend: "3 completed recently", trendPositive: false, color: "orange" as const },
        { icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0 1 12 15a9.065 9.065 0 0 0-6.23.693L5 14.5m14.8.8 1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0 1 12 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" /></svg>, value: "42", label: "Clean Water Points", trend: "All operational", color: "green" as const },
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
                                                                <svg className="w-3.5 h-3.5 text-primary ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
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
                                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>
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
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" /></svg>
                                        Refer a Friend
                                    </button>
                                    <button className="btn btn-outline w-full text-sm inline-flex items-center gap-1.5">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" /></svg>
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
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" /></svg>
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm font-medium">{doc.name}</p>
                                                <p className="text-xs text-gray-400">{doc.size}</p>
                                            </div>
                                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg>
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
