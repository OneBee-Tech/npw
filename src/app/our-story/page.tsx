import MainLayout from "@/components/layout/MainLayout";
import SectionHeader from "@/components/ui/SectionHeader";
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
            <section className="relative min-h-[85vh] flex items-center overflow-hidden vignette">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1497375638960-ca368c7231e4?w=1920&q=80')",
                        filter: "brightness(0.35) contrast(1.15) saturate(1.1)",
                    }}
                />
                <div className="absolute inset-0 overlay-cinematic" />
                <div className="absolute inset-0 noise-overlay" />

                <div className="container-main relative z-10 max-w-2xl py-32">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-semibold uppercase tracking-wider text-white/80 mb-6 animate-fade-in-up">
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                        Our Story
                    </span>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-[1.05] animate-fade-in-up delay-100 text-shadow-hero" style={{ animationFillMode: 'both' }}>
                        We believe in the power of <span className="text-gradient">collective giving</span>
                    </h1>
                    <p className="text-lg text-white/60 leading-relaxed mb-8 animate-fade-in-up delay-200 text-shadow-sm" style={{ animationFillMode: 'both' }}>
                        Our model is different. We don&apos;t ask you to fund one child. We ask you to
                        fund a community — because communities raise children.
                    </p>
                    <Link href="#origin" className="btn btn-accent btn-lg no-underline animate-fade-in-up delay-300" style={{ animationFillMode: 'both' }}>
                        Read Our Origin Story →
                    </Link>
                </div>
            </section>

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
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>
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
                                <svg className="w-7 h-7 text-amber-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
                                </svg>
                            </div>
                            <div>
                                <p className="font-bold text-gray-900">Sarah Jenkins</p>
                                <p className="text-sm text-primary">Founder & Director</p>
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
                                icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205 3 1m1.5.5-1.5-.5M6.75 7.364V3h-3v18m3-13.636 10.5-3.819" /></svg>,
                                title: "Community Over Individual",
                                desc: "Support flows to the community, not one child. Every student in a village benefits equally from the resources we provide.",
                                color: "from-blue-50 to-blue-100",
                            },
                            {
                                icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607z" /></svg>,
                                title: "Radical Transparency",
                                desc: "Monthly impact reports, live dashboards, and field photography. You see exactly where your dollar goes and the impact it creates.",
                                color: "from-emerald-50 to-emerald-100",
                            },
                            {
                                icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" /></svg>,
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
                            {
                                name: "Sarah Jenkins", role: "Founder & CEO", bg: "from-blue-400 to-blue-500",
                                icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg>
                            },
                            {
                                name: "David Okafor", role: "Field Director", bg: "from-emerald-400 to-emerald-500",
                                icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" /></svg>
                            },
                            {
                                name: "Maria Santos", role: "Operations Lead", bg: "from-amber-400 to-amber-500",
                                icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" /></svg>
                            },
                            {
                                name: "James Wright", role: "Finance Director", bg: "from-purple-400 to-purple-500",
                                icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" /></svg>
                            },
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
            <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1920&q=80')",
                        filter: "brightness(0.35) contrast(1.1)",
                    }}
                />
                <div className="absolute inset-0 overlay-cinematic" />
                <div className="container-main relative z-10 text-center py-24">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 text-shadow-hero">Ready to join the movement?</h2>
                    <p className="text-white/60 mb-8 max-w-md mx-auto text-[15px]">
                        For just $1/day, you can help build a brighter future for an entire community.
                    </p>
                    <Link href="/sponsor" className="btn btn-accent btn-lg no-underline">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                        Start Sponsoring
                    </Link>
                </div>
            </section>
        </MainLayout>
    );
}
