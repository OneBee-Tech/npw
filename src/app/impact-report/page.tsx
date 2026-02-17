import MainLayout from "@/components/layout/MainLayout";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

/**
 * Monthly Impact Report Page — Cinematic transparency report with documentary hero,
 * field note, key achievements, story, fund allocation, video, and upcoming projects.
 * Route: /impact-report
 */
export default function ImpactReportPage() {
    // Mock report data — replace with API data
    const report = {
        month: "October",
        year: 2023,
        title: "Hope Rising in Northern Vietnam",
        region: "Lao Cai Province",
        dateRange: "Oct 1 – Oct 31, 2023",
        author: {
            name: "David Nguyen",
            role: "Field Director, Vietnam",
        },
        stats: [
            {
                icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.871c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513M15 8.25v-1.5m-6 1.5v-1.5m12 9.75-1.5.75a3.354 3.354 0 0 1-3 0 3.354 3.354 0 0 0-3 0 3.354 3.354 0 0 1-3 0 3.354 3.354 0 0 0-3 0 3.354 3.354 0 0 1-3 0L3 16.5m15-3.379a48.474 48.474 0 0 0-6-.371c-2.032 0-4.034.126-6 .371m12 0c.39.049.777.102 1.163.16 1.07.16 1.837 1.094 1.837 2.175v5.169c0 .621-.504 1.125-1.125 1.125H4.125A1.125 1.125 0 0 1 3 20.625v-5.17c0-1.08.768-2.014 1.837-2.174A47.78 47.78 0 0 1 6 13.12M12.265 3.11a.375.375 0 1 1-.53 0L12 2.845l.265.265Z" /></svg>,
                value: "12,540", label: "Total Meals Served"
            },
            {
                icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" /></svg>,
                value: "450", label: "Textbooks Distributed"
            },
            {
                icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" /></svg>,
                value: "80", label: "Teacher Training Hrs"
            },
            {
                icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0 1 12 15a9.065 9.065 0 0 0-6.23.693L5 14.5m14.8.8 1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0 1 12 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" /></svg>,
                value: "5,000", label: "Gallons Clean Water"
            },
        ],
        fundAllocation: [
            { label: "Supplies & Materials", amount: "$12,450", percentage: 40, color: "#F59E0B" },
            { label: "Infrastructure", amount: "$9,330", percentage: 30, color: "#2563EB" },
            { label: "Nutrition Program", amount: "$6,220", percentage: 20, color: "#10B981" },
            { label: "Staff & Logistics", amount: "$3,110", percentage: 10, color: "#8B5CF6" },
        ],
        totalFunds: "$31.1k",
    };

    return (
        <MainLayout>
            {/* ── Hero ─────────────────────────────────── */}
            <section className="relative min-h-[85vh] flex items-end overflow-hidden vignette">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=1920&q=80')",
                        filter: "brightness(0.35) contrast(1.15) saturate(1.1)",
                    }}
                />
                <div className="absolute inset-0 overlay-cinematic" />
                <div className="absolute inset-0 noise-overlay" />

                <div className="relative z-10 container-main pb-16">
                    <span className="inline-flex items-center gap-2 badge badge-yellow mb-3">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z" /></svg>
                        Monthly Report
                    </span>
                    <h1 className="text-3xl md:text-5xl font-bold text-white mb-2 text-shadow-hero">
                        {report.month} {report.year} Impact Report:
                        <br />
                        <span className="text-accent">{report.title}</span>
                    </h1>
                    <p className="text-white/70 max-w-2xl text-shadow-sm">
                        Discover how your collective contributions have transformed Classroom 3B
                        and brought clean water to over 200 families this month.
                    </p>
                </div>
            </section>

            {/* ── Author Note ──────────────────────────── */}
            <section className="section-padding-sm bg-white">
                <div className="container-main max-w-4xl">
                    <div className="flex flex-col md:flex-row gap-8">
                        <div className="flex items-start gap-4">
                            <div className="avatar avatar-lg bg-gradient-to-br from-amber-300 to-amber-400 text-white shrink-0">
                                DN
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">{report.author.name}</p>
                                <p className="text-xs text-gray-400">{report.author.role}</p>
                                <div className="flex gap-4 text-xs text-gray-400 mt-1">
                                    <span>Region: <strong>{report.region}</strong></span>
                                    <span>Date: <strong>{report.dateRange}</strong></span>
                                </div>
                            </div>
                        </div>
                        <div className="flex-1">
                            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                <svg className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 24 24"><path d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" /></svg>
                                A Note from the Field
                            </h2>
                            <p className="text-gray-600 leading-relaxed mb-4">
                                This October has been nothing short of transformative. Thanks to the unwavering support
                                of our donor community, we achieved our most ambitious goal for the quarter: the complete
                                renovation of the main primary school block in Ban Khoang. Seeing 150 new students enroll
                                — many of whom had previously dropped out due to lack of facilities — was the highlight of my year.
                            </p>
                            <p className="text-gray-600 leading-relaxed">
                                Beyond the infrastructure, the spirit of the community has shifted. There is a palpable
                                sense of pride among the parents who volunteered weekends to paint the classrooms. We are
                                rebuilding trust in the future. Your contributions this month went directly to materials,
                                local labor, and essential learning tools that are already in the hands of eager children.
                            </p>
                            <p className="text-primary font-semibold mt-4">{report.author.name}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Key Achievements ─────────────────────── */}
            <section className="section-padding-sm bg-warm-neutral">
                <div className="container-main max-w-4xl">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold">Key Achievements</h2>
                        <span className="text-sm text-primary">{report.month} {report.year} Totals</span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {report.stats.map((stat, i) => (
                            <StatCard key={i} icon={stat.icon} value={stat.value} label={stat.label} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ── The Big Story ────────────────────────── */}
            <section className="section-padding bg-white">
                <div className="container-main max-w-4xl">
                    <div className="grid md:grid-cols-2 gap-10 items-center">
                        <div className="img-cinematic">
                            <img
                                src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80"
                                alt="Classroom renovation"
                                loading="lazy"
                                className="w-full h-[350px] object-cover"
                            />
                        </div>
                        <div>
                            <span className="tag tag-yellow mb-4">The Big Story</span>
                            <h3 className="text-2xl font-bold mb-4">
                                Classroom 3B: From Mud Floors to Bright Futures
                            </h3>
                            <p className="text-gray-600 leading-relaxed mb-4">
                                For years, Classroom 3B was unusable during the rainy season. Water would seep through
                                the thatched roof, turning the dirt floor into mud. This month, your funds changed
                                everything. We installed a corrugated metal roof, poured concrete floors, and painted
                                the walls a vibrant yellow to match the children&apos;s energy.
                            </p>
                            <blockquote className="border-l-4 border-accent pl-4 text-gray-600 italic mb-4">
                                &ldquo;The first day the children walked in, they were silent. Then, one by one, they started
                                touching the clean walls. The light in their eyes was brighter than the new paint.&rdquo;
                                <br />
                                <span className="text-sm text-gray-500 not-italic mt-2 block">— Ms. Linh, 3rd Grade Teacher</span>
                            </blockquote>
                            <div className="flex gap-2">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="w-16 h-16 rounded-xl bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center text-amber-500">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z" /></svg>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Where Your Money Went ────────────────── */}
            <section className="section-padding-sm bg-section-alt">
                <div className="container-main max-w-4xl">
                    <h2 className="text-2xl font-bold mb-2">Where Your Money Went</h2>
                    <p className="text-sm text-gray-500 mb-8">
                        Breakdown of funds allocation for {report.month} {report.year}
                    </p>

                    <div className="grid md:grid-cols-[1fr_200px] gap-10 items-center">
                        <div className="space-y-4">
                            {report.fundAllocation.map((item, i) => (
                                <div key={i} className="flex items-center gap-4">
                                    <div
                                        className="w-3 h-3 rounded-full shrink-0"
                                        style={{ background: item.color }}
                                    />
                                    <span className="text-sm text-gray-700 flex-1">{item.label}</span>
                                    <span className="font-semibold text-sm">{item.amount} ({item.percentage}%)</span>
                                </div>
                            ))}
                        </div>

                        {/* CSS Donut Chart */}
                        <div className="flex justify-center">
                            <div
                                className="donut-chart"
                                style={{
                                    background: `conic-gradient(
                    ${report.fundAllocation[0].color} 0deg ${report.fundAllocation[0].percentage * 3.6}deg,
                    ${report.fundAllocation[1].color} ${report.fundAllocation[0].percentage * 3.6}deg ${(report.fundAllocation[0].percentage + report.fundAllocation[1].percentage) * 3.6}deg,
                    ${report.fundAllocation[2].color} ${(report.fundAllocation[0].percentage + report.fundAllocation[1].percentage) * 3.6}deg ${(report.fundAllocation[0].percentage + report.fundAllocation[1].percentage + report.fundAllocation[2].percentage) * 3.6}deg,
                    ${report.fundAllocation[3].color} ${(report.fundAllocation[0].percentage + report.fundAllocation[1].percentage + report.fundAllocation[2].percentage) * 3.6}deg 360deg
                  )`,
                                }}
                            >
                                <div className="donut-center bg-white rounded-full" style={{ width: "110px", height: "110px" }}>
                                    <p className="text-2xl font-bold">{report.totalFunds}</p>
                                    <p className="text-xs text-gray-400">Total Impact</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Community Video ──────────────────────── */}
            <section className="section-padding bg-white">
                <div className="container-main max-w-3xl text-center">
                    <h2 className="text-2xl font-bold mb-8">A Message from the Community</h2>
                    <div className="img-cinematic group cursor-pointer">
                        <img
                            src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80"
                            alt="Community video"
                            className="w-full h-[350px] object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <div className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
                                <svg className="w-8 h-8 text-primary ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                            </div>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-left">
                            <p className="text-white font-semibold">Thank You from Ban Khoang Primary</p>
                            <p className="text-white/60 text-sm">Duration: 2:15</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── What's Next ──────────────────────────── */}
            <section className="section-padding-sm bg-documentary">
                <div className="container-main max-w-4xl">
                    <div className="grid md:grid-cols-[200px_1fr] gap-8 items-center">
                        <div className="rounded-2xl overflow-hidden">
                            <div className="w-full h-40 bg-gradient-to-br from-amber-200 to-amber-300 flex items-center justify-center">
                                <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">UPCOMING</span>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold mb-2">What&apos;s Next for November?</h3>
                            <p className="text-primary font-semibold mb-2">Project Focus: The Community Library</p>
                            <p className="text-gray-600 leading-relaxed mb-4">
                                Next month, we are breaking ground on the first-ever community library in the district.
                                This space will serve not just students, but parents looking to learn new vocational
                                skills. Our goal is to stock 1,000 new books by December 1st.
                            </p>
                            <Link href="#" className="text-primary font-semibold text-sm no-underline hover:underline">
                                See November&apos;s Roadmap →
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Bottom Bar ───────────────────────────── */}
            <section className="py-4 bg-white border-t border-gray-200">
                <div className="container-main flex flex-col md:flex-row items-center justify-between">
                    <p className="text-sm text-gray-500">
                        Transparency matters. Questions about this report?{" "}
                        <Link href="#" className="text-primary no-underline">Contact us</Link>
                    </p>
                    <div className="flex gap-3 mt-2 md:mt-0">
                        <button className="btn btn-outline text-sm py-2 px-4">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" /></svg>
                            Share
                        </button>
                        <button className="btn btn-accent text-sm py-2 px-4">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg>
                            Download PDF
                        </button>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
