import MainLayout from "@/components/layout/MainLayout";
import SectionHeader from "@/components/ui/SectionHeader";
import CinematicHero from "@/components/ui/CinematicHero";
import HeroBadge from "@/components/ui/HeroBadge";
import {
    StarIcon, HeartFilledIcon, AcademicCapIcon, BuildingIcon, SearchIcon, UsersIcon,
    UserIcon, MapPinIcon, AdjustmentsIcon, BarChartIcon,
} from "@/components/ui/icons";
import Link from "next/link";

/**
 * Our Story — Cinematic mission page with documentary-style hero, collective giving,
 * origin story, core values, journey of a dollar, team, and CTA.
 * Route: /our-story
 */
export default function OurStoryPage() {
    return (
        <MainLayout>
            {/* ── Hero ──────────────────────────────────────── */}
            <CinematicHero
                backgroundImage="https://images.unsplash.com/photo-1497375638960-ca368c7231e4?w=1920&q=80"
                minHeight="min-h-[85vh]"
                brightness={0.35}
                className="max-w-2xl py-32"
            >
                <div className="animate-fade-in-up">
                    <HeroBadge icon={<StarIcon className="w-3.5 h-3.5" />}>
                        Our Story
                    </HeroBadge>
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-[1.05] animate-fade-in-up delay-100 animate-fill-both text-shadow-hero">
                    We believe in the power of <span className="text-gradient">collective giving</span>
                </h1>
                <p className="text-lg text-white/60 leading-relaxed mb-8 animate-fade-in-up delay-200 animate-fill-both text-shadow-sm">
                    Our model is different. We don&apos;t ask you to fund one child. We ask you to
                    fund a community — because communities raise children.
                </p>
                <Link href="#origin" className="btn btn-accent btn-lg no-underline animate-fade-in-up delay-300 animate-fill-both">
                    Read Our Origin Story →
                </Link>
            </CinematicHero>

            {/* ── Collective Giving Model ───────────────────── */}
            <section className="section-padding bg-white relative overflow-hidden">
                <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/[0.02] rounded-full" />

                <div className="container-main">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        {/* Content */}
                        <div>
                            <span className="tag tag-blue mb-4">Our Approach</span>
                            <h2 className="text-3xl md:text-4xl font-bold mb-5">
                                One community. <span className="text-primary">All children included.</span>
                            </h2>
                            <p className="text-gray-500 leading-relaxed mb-5 text-[15px]">
                                Individual child sponsorship creates inequity within a neighborhood.
                                The sponsored child gets new shoes while their classmates don&apos;t.
                            </p>
                            <p className="text-gray-500 leading-relaxed mb-8 text-[15px]">
                                Our model pools contributions and invests in <strong className="text-gray-700">the entire community</strong>:
                                building libraries, training teachers, and providing clean water for every student.
                                When we lift a community, every child rises.
                            </p>

                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { value: "32", label: "Communities Served" },
                                    { value: "12,540", label: "Children Impacted" },
                                    { value: "97%", label: "Fund Efficiency" },
                                    { value: "12", label: "Countries" },
                                ].map((stat) => (
                                    <div key={stat.label} className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                                        <p className="text-2xl font-extrabold text-gray-900">{stat.value}</p>
                                        <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Image treatment */}
                        <div className="relative">
                            <div className="img-cinematic">
                                <img
                                    src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=600&q=80"
                                    alt="Community classroom"
                                    loading="lazy"
                                    className="w-full h-96 object-cover"
                                />
                            </div>
                            {/* Floating card */}
                            <div className="absolute -bottom-6 -left-4 bg-white rounded-2xl shadow-lg p-5 border border-gray-100 max-w-[260px] animate-float">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-500 flex items-center justify-center text-white">
                                        <HeartFilledIcon className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-gray-900">Community First</p>
                                        <p className="text-xs text-gray-500">Every dollar serves all</p>
                                    </div>
                                </div>
                                <div className="progress-bar">
                                    <div className="progress-bar-fill" style={{ width: '87%' }} />
                                </div>
                                <p className="text-[10px] text-gray-400 mt-1">87% of goal reached</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── The Origin Story ─────────────────────────── */}
            <section id="origin" className="section-padding bg-documentary">
                <div className="container-main max-w-3xl mx-auto">
                    <SectionHeader
                        title="How It All Started"
                        subtitle="From a single classroom visit to a movement reaching 12 countries."
                    />

                    <div className="card p-8 md:p-12 accent-stripe">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center">
                                <AcademicCapIcon className="w-7 h-7 text-amber-600" />
                            </div>
                            <div>
                                <p className="font-bold text-gray-900">Sarah Jenkins</p>
                                <p className="text-sm text-primary">Founder &amp; Director</p>
                            </div>
                        </div>

                        <div className="space-y-4 text-[15px] text-gray-600 leading-relaxed">
                            <p>
                                In 2018, I visited a small village outside Nairobi. I had been sponsoring a girl
                                named Amara for three years — new uniform every year, school fees covered, meals provided.
                            </p>
                            <p>
                                When I arrived at her classroom, I found 47 children sitting on the floor. Only 12 had
                                textbooks. The roof leaked. Amara was thriving, but her best friends had dropped out
                                because their families couldn&apos;t afford the fees I was paying for one child.
                            </p>
                            <p className="font-medium text-gray-700 bg-gray-50 -mx-4 px-4 py-4 rounded-xl border-l-4 border-primary">
                                That day I asked myself: <em className="text-primary">&ldquo;What if instead of sponsoring one child, we sponsored her entire community?&rdquo;</em>
                            </p>
                            <p>
                                With $30 a month from 100 donors — just $1/day each — we could fix the roof, buy 200
                                textbooks, train three teachers, and install a water filter. Every child would benefit.
                            </p>
                            <p>
                                That was the moment <strong className="text-gray-900">One Dollar One Community</strong> was born.
                                Today, we serve 32 communities across 12 countries — and not a single child is left behind.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Core Values ──────────────────────────────── */}
            <section className="section-padding bg-white">
                <div className="container-main">
                    <SectionHeader
                        title="Our Core Values"
                        subtitle="The principles that guide every decision we make."
                    />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            {
                                icon: <BuildingIcon className="w-7 h-7" />,
                                title: "Community Over Individual",
                                desc: "Support flows to the community, not one child. Every student in a village benefits equally from the resources we provide.",
                                color: "from-blue-50 to-blue-100",
                            },
                            {
                                icon: <SearchIcon className="w-7 h-7" />,
                                title: "Radical Transparency",
                                desc: "Monthly impact reports, live dashboards, and field photography. You see exactly where your dollar goes and the impact it creates.",
                                color: "from-emerald-50 to-emerald-100",
                            },
                            {
                                icon: <UsersIcon className="w-7 h-7" />,
                                title: "Collective Power",
                                desc: "Small contributions from many create outsized impact. Pooled funds let us tackle systemic challenges, not just symptoms.",
                                color: "from-amber-50 to-amber-100",
                            },
                        ].map((val) => (
                            <div key={val.title} className="card p-8 hover-lift group relative overflow-hidden">
                                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${val.color} rounded-full -translate-y-1/2 translate-x-1/2 opacity-50 group-hover:opacity-80 transition-opacity`} />

                                <div className="relative">
                                    <span className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200/50 flex items-center justify-center text-gray-600 mb-5 group-hover:text-primary transition-colors duration-300">
                                        {val.icon}
                                    </span>
                                    <h3 className="font-bold text-lg text-gray-900 mb-3">{val.title}</h3>
                                    <p className="text-sm text-gray-500 leading-relaxed">{val.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Journey of a Dollar ──────────────────────── */}
            <section className="section-padding relative bg-donation-tiers">
                <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 20% 80%, #FBBF24, transparent 50%)' }} />

                <div className="container-main relative text-white">
                    <SectionHeader
                        title="Journey of a Dollar"
                        subtitle="Follow your $1/day from donation to community transformation."
                        light={true}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                        {[
                            { step: "01", title: "Pooled Together", desc: "Your dollar joins thousands of others, forming a powerful collective fund.", bg: "bg-white/[0.07]" },
                            { step: "02", title: "Communities Identified", desc: "We assess villages with the highest need and greatest potential for transformation.", bg: "bg-white/[0.1]" },
                            { step: "03", title: "Resources Deployed", desc: "Textbooks, teacher training, clean water, infrastructure — all for the entire community.", bg: "bg-white/[0.07]" },
                            { step: "04", title: "Impact Measured", desc: "Field coordinators report back monthly with photos, stories, and data.", bg: "bg-white/[0.1]" },
                        ].map((item) => (
                            <div key={item.step} className={`${item.bg} backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/25 transition-all duration-300 hover:-translate-y-1`}>
                                <span className="text-3xl font-extrabold text-white/15 block mb-3">{item.step}</span>
                                <h4 className="font-bold text-white mb-2">{item.title}</h4>
                                <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Meet the Team ────────────────────────────── */}
            <section className="section-padding bg-warm-neutral">
                <div className="container-main">
                    <SectionHeader
                        title="Meet Our Team"
                        subtitle="Dedicated people working to build brighter futures, one community at a time."
                    />

                    <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                        {[
                            { name: "Sarah Jenkins", role: "Founder & CEO", bg: "from-blue-400 to-blue-500", icon: <UserIcon className="w-8 h-8" /> },
                            { name: "David Okafor", role: "Field Director", bg: "from-emerald-400 to-emerald-500", icon: <MapPinIcon className="w-8 h-8" /> },
                            { name: "Maria Santos", role: "Operations Lead", bg: "from-amber-400 to-amber-500", icon: <AdjustmentsIcon className="w-8 h-8" /> },
                            { name: "James Wright", role: "Finance Director", bg: "from-purple-400 to-purple-500", icon: <BarChartIcon className="w-8 h-8" /> },
                        ].map((member) => (
                            <div key={member.name} className="text-center group">
                                <div className={`w-20 h-20 rounded-2xl mx-auto mb-4 bg-gradient-to-br ${member.bg} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform duration-300`}>
                                    {member.icon}
                                </div>
                                <h4 className="font-bold text-gray-900 text-sm">{member.name}</h4>
                                <p className="text-xs text-gray-500 mt-0.5">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Bottom CTA ───────────────────────────────── */}
            <CinematicHero
                backgroundImage="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1920&q=80"
                minHeight="min-h-[50vh]"
                brightness={0.35}
                className="text-center py-24"
            >
                <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 text-shadow-hero">Ready to join the movement?</h2>
                <p className="text-white/60 mb-8 max-w-md mx-auto text-[15px]">
                    For just $1/day, you can help build a brighter future for an entire community.
                </p>
                <Link href="/sponsor" className="btn btn-accent btn-lg no-underline">
                    <StarIcon className="w-5 h-5" />
                    Start Sponsoring
                </Link>
            </CinematicHero>
        </MainLayout>
    );
}
