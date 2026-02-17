import MainLayout from "@/components/layout/MainLayout";
import StatCard from "@/components/ui/StatCard";
import CinematicHero from "@/components/ui/CinematicHero";
import {
    ClipboardIcon, SparklesIcon, CameraIcon, PlayIcon, ShareIcon, DownloadIcon,
    CakeIcon, BookOpenIcon, AcademicCapIcon, BeakerIcon,
} from "@/components/ui/icons";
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
            { icon: <CakeIcon className="w-5 h-5" />, value: "12,540", label: "Total Meals Served" },
            { icon: <BookOpenIcon className="w-5 h-5" />, value: "450", label: "Textbooks Distributed" },
            { icon: <AcademicCapIcon className="w-5 h-5" />, value: "80", label: "Teacher Training Hrs" },
            { icon: <BeakerIcon className="w-5 h-5" />, value: "5,000", label: "Gallons Clean Water" },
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
            <CinematicHero
                backgroundImage="https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=1920&q=80"
                minHeight="min-h-[85vh]"
                brightness={0.35}
                align="end"
                className="pb-16"
            >
                <span className="inline-flex items-center gap-2 badge badge-yellow mb-3">
                    <ClipboardIcon className="w-3.5 h-3.5" strokeWidth={2} />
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
            </CinematicHero>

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
                                <SparklesIcon className="w-5 h-5 text-amber-500" />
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
                                        <CameraIcon className="w-5 h-5" />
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
                                <PlayIcon className="w-8 h-8 text-primary ml-1" />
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
                            <ShareIcon className="w-4 h-4" />
                            Share
                        </button>
                        <button className="btn btn-accent text-sm py-2 px-4">
                            <DownloadIcon className="w-4 h-4" />
                            Download PDF
                        </button>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
