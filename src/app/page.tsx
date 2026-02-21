import MainLayout from "@/components/layout/MainLayout";
import SectionHeader from "@/components/ui/SectionHeader";
import StatCard from "@/components/ui/StatCard";
import CinematicHero from "@/components/ui/CinematicHero";
import HeroBadge from "@/components/ui/HeroBadge";
import {
  StarIcon, HeartIcon, SearchIcon, WrenchIcon, BoxIcon, UsersIcon, ChartUpIcon, CheckIcon,
  LockIcon, TrophyIcon, ShieldCheckIcon, GlobeIcon, AcademicCapIcon,
} from "@/components/ui/icons";
import { siteConfig } from "@/config/siteConfig";
import Link from "next/link";

export default function HomePage() {
  return (
    <MainLayout>
      {/* ── Hero ─────────────────────────────────────── */}
      <CinematicHero
        backgroundImage="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1920&q=80"
        showGlow
        showScrollIndicator
      >
        <div className="text-center text-white max-w-3xl mx-auto">
          <div className="animate-fade-in-up">
            <HeroBadge icon={<StarIcon className="w-3.5 h-3.5" />}>
              A Community-First Nonprofit
            </HeroBadge>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.05] mb-6 animate-fade-in-up delay-100 animate-fill-both text-shadow-hero">
            One Dollar. One Child.
            <br />
            <span className="text-accent">One Future.</span>
          </h1>

          <p className="text-lg md:text-xl text-white/70 mb-10 leading-relaxed max-w-2xl mx-auto animate-fade-in-up delay-200 animate-fill-both text-shadow-sm">
            {siteConfig.tagline}
          </p>

          <div className="flex flex-wrap gap-4 justify-center animate-fade-in-up delay-300 animate-fill-both">
            <Link href="/sponsor" className="btn btn-accent btn-lg no-underline">
              <StarIcon className="w-5 h-5" />
              Sponsor a Future
            </Link>
            <Link href="/our-story" className="btn btn-lg glass-dark no-underline text-white hover:bg-white/15 transition-colors">
              How We Work →
            </Link>
          </div>

          <div className="mt-12 flex items-center justify-center gap-3 animate-fade-in delay-500 animate-fill-both">
            <div className="flex -space-x-2">
              {[
                "bg-gradient-to-br from-blue-400 to-blue-500",
                "bg-gradient-to-br from-emerald-400 to-emerald-500",
                "bg-gradient-to-br from-amber-400 to-amber-500",
                "bg-gradient-to-br from-purple-400 to-purple-500",
                "bg-gradient-to-br from-pink-400 to-pink-500",
              ].map((color, i) => (
                <div key={i} className={`w-8 h-8 rounded-full ${color} border-2 border-white/30 ring-1 ring-white/10`} />
              ))}
            </div>
            <span className="text-sm text-white/60">
              <strong className="text-white/90">2,500+</strong> active sponsors
            </span>
          </div>
        </div>
      </CinematicHero>

      {/* ── The Reality ───────────────────────────────── */}
      <section className="section-padding bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/[0.02] rounded-full -translate-y-1/2 translate-x-1/4" />

        <div className="container-main relative">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="flex gap-4 relative pb-8">
              <div className="img-cinematic w-1/2">
                <img
                  src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=400&q=80"
                  alt="Children in community"
                  loading="lazy"
                  className="w-full h-72 object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="img-cinematic w-1/2 mt-10">
                <img
                  src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=400&q=80"
                  alt="Education support"
                  loading="lazy"
                  className="w-full h-72 object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-lg px-5 py-3 flex items-center gap-3 border border-gray-100 z-10 whitespace-nowrap">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                  <CheckIcon className="w-5 h-5" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">12,540</p>
                  <p className="text-xs text-gray-500">Children Supported</p>
                </div>
              </div>
            </div>

            <div>
              <span className="tag tag-yellow mb-4">The Reality</span>
              <h2 className="text-3xl md:text-4xl font-bold mb-5">
                Poverty affects everyone.{" "}
                <span className="text-primary">Together, we rise.</span>
              </h2>
              <p className="text-gray-500 leading-relaxed mb-4 text-[15px]">
                When resources are scarce, entire neighborhoods struggle to support their youth.
                Individual aid is meaningful, but systemic change requires a community-wide approach.
              </p>
              <p className="text-gray-500 leading-relaxed mb-8 text-[15px]">
                Your contribution doesn&apos;t just help one child — it builds libraries, hires
                qualified teachers, and ensures clean water for the whole school. We believe in
                lifting communities so every childhood shines together.
              </p>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100">
                <div className="flex -space-x-2">
                  {["bg-blue-400", "bg-emerald-400", "bg-amber-400", "bg-purple-400"].map((color, i) => (
                    <div key={i} className={`w-8 h-8 rounded-full ${color} border-2 border-white`} />
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  Join <strong className="text-gray-900">2,500+</strong> sponsors empowering communities
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Founder Quote ─────────────────────────────── */}
      <section className="py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/[0.03] rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-500/[0.04] rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-primary/[0.02] to-transparent rounded-full" />

        <div className="container-main max-w-4xl mx-auto text-center relative">
          <div className="bg-white rounded-3xl p-10 md:p-16 shadow-xl border border-gray-100/80 relative">
            {/* Top accent bar */}
            <div className="absolute top-0 left-8 right-8 h-1 bg-gradient-to-r from-primary via-purple-500 to-amber-500 rounded-b-full" />
            
            {/* Quote icon */}
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-500 mx-auto mb-8 flex items-center justify-center shadow-lg shadow-amber-500/25 rotate-3 hover:rotate-0 transition-transform duration-300">
              <AcademicCapIcon className="w-10 h-10 text-white" />
            </div>

            {/* Large decorative quote mark */}
            <div className="absolute top-24 left-8 md:left-16 text-8xl font-serif text-primary/10 leading-none select-none">
              &ldquo;
            </div>

            <blockquote className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-8 font-medium relative z-10 max-w-3xl mx-auto">
              <span className="text-gray-900">It takes a village to raise a child.</span> I used to sponsor individual children, but I
              realized that to truly help, I needed to help her school, her neighbors, and her village.
              When we pool our resources, we don&apos;t just change a life — <span className="text-primary font-semibold">we build a foundation for everyone.</span>
            </blockquote>

            <div className="flex items-center justify-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary/25">
                SJ
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-900 text-lg">Sarah Jenkins</p>
                <p className="text-sm text-primary font-semibold">Founder & CEO</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Journey of Impact ────────────────────────── */}
      <section className="py-20 bg-gradient-to-b from-white via-slate-50/50 to-white relative overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(226 232 240) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        
        <div className="container-main relative">
          {/* Custom header without weird underline */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-5">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              How It Works
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Your Journey of Impact
            </h2>
            <p className="text-gray-500 text-[15px] leading-relaxed">
              From your donation to a thriving community — here is how we multiply your generosity.
            </p>
          </div>

          {/* Journey steps with unique colors */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-4">
            {[
              { icon: <HeartIcon className="w-6 h-6" />, step: "1. You Give", desc: "Make a monthly contribution starting at just $1/day", color: "from-rose-500 to-pink-500", bg: "bg-rose-50", text: "text-rose-600" },
              { icon: <SearchIcon className="w-6 h-6" />, step: "2. We Identify", desc: "Find communities with high potential and scarce resources", color: "from-blue-500 to-indigo-500", bg: "bg-blue-50", text: "text-blue-600" },
              { icon: <WrenchIcon className="w-6 h-6" />, step: "3. Build & Repair", desc: "Fund classrooms, infrastructure, and environmental fixes", color: "from-amber-500 to-orange-500", bg: "bg-amber-50", text: "text-amber-600" },
              { icon: <BoxIcon className="w-6 h-6" />, step: "4. Resources", desc: "Books, teacher training, and essential provisions arrive", color: "from-emerald-500 to-teal-500", bg: "bg-emerald-50", text: "text-emerald-600" },
              { icon: <UsersIcon className="w-6 h-6" />, step: "5. All Welcome", desc: "The community gains access to quality education", color: "from-purple-500 to-violet-500", bg: "bg-purple-50", text: "text-purple-600" },
              { icon: <ChartUpIcon className="w-6 h-6" />, step: "6. Growth", desc: "Children grow into the next generation of leaders", color: "from-cyan-500 to-blue-500", bg: "bg-cyan-50", text: "text-cyan-600" },
            ].map((item, i) => (
              <div key={i} className="text-center group relative">
                {/* Connector line (hidden on last item and on mobile) */}
                {i < 5 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-gray-200 to-gray-100" />
                )}
                
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} mx-auto flex items-center justify-center text-white mb-4 shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300 relative z-10`}>
                  {item.icon}
                </div>
                <h4 className="font-bold text-sm text-gray-900 mb-1.5">{item.step}</h4>
                <p className="text-xs text-gray-500 leading-relaxed px-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Impact by the Numbers ────────────────────── */}
      <section className="section-padding relative overflow-hidden bg-section-alt">
        <div className="absolute inset-0 gradient-mesh-1" />
        <div className="container-main relative">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <span className="tag tag-blue mb-3">Our Impact</span>
              <h2 className="text-3xl md:text-4xl font-bold">Impact by the Numbers</h2>
              <p className="text-gray-500 text-sm mt-1">See what we have accomplished together this year.</p>
            </div>
            <Link href="/impact-report" className="btn btn-ghost text-sm no-underline">
              View Annual Report →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-10">
            {siteConfig.impactStats.map((stat, i) => (
              <StatCard key={i} value={stat.value} label={stat.label} />
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { title: "New Community Center Opened!", img: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=400&q=80" },
              { title: "A Whole Class Graduates!", img: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?w=400&q=80" },
              { title: "Safe Play Areas Built", img: "https://images.unsplash.com/photo-1540479859555-17af45c78602?w=400&q=80" },
            ].map((item, i) => (
              <div key={i} className="img-cinematic group cursor-pointer hover-lift">
                <img src={item.img} alt={item.title} loading="lazy" className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-white text-sm font-bold">{item.title}</p>
                  <p className="text-white/60 text-xs mt-1">View Story →</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Donation Tiers ───────────────────────────── */}
      <section className="section-padding relative overflow-hidden bg-donation-tiers">
        <div className="absolute top-20 -left-16 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -right-16 w-80 h-80 bg-amber-400/5 rounded-full blur-3xl" />

        <div className="container-main text-center relative">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold uppercase tracking-wider text-white/80 mb-5">
            Choose Your Impact Level
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-3">Invest in Collective Futures</h2>
          <p className="text-white/50 mb-12 max-w-2xl mx-auto text-[15px]">
            Your funds are pooled to tackle the most urgent needs across our partner communities.
          </p>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto py-6">
            {siteConfig.donationTiers.map((tier) => (
              <div
                key={tier.id}
                className={`rounded-3xl p-8 text-left transition-all duration-300 flex flex-col ${
                  tier.highlighted
                    ? "bg-white text-gray-900 shadow-2xl ring-2 ring-accent/50 scale-[1.04] relative z-10"
                    : "bg-white/[0.07] backdrop-blur-sm border border-white/10 hover:bg-white/[0.12] hover:border-white/20"
                }`}
              >
                {tier.badge && (
                  <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-400 text-white text-[10px] font-bold px-3 py-1 rounded-full mb-4 shadow-sm self-start">
                    <StarIcon className="w-3 h-3" />
                    {tier.badge}
                  </span>
                )}
                <h3 className={`font-bold text-lg mb-2 ${tier.highlighted ? "text-gray-900" : "text-white"}`}>
                  {tier.name}
                </h3>
                <div className="mb-4">
                  <span className={`text-4xl font-extrabold ${tier.highlighted ? "text-gray-900" : "text-white"}`}>
                    ${tier.amount}
                  </span>
                  <span className={`text-sm ${tier.highlighted ? "text-gray-400" : "text-white/40"}`}>
                    /{tier.frequency}
                  </span>
                </div>
                <p className={`text-sm leading-relaxed mb-6 ${tier.highlighted ? "text-gray-500" : "text-white/50"}`}>
                  {tier.description}
                </p>
                {tier.features.length > 0 && (
                  <ul className="space-y-2.5 mb-6 flex-1">
                    {tier.features.map((feat) => (
                      <li key={feat} className={`text-sm flex items-center gap-2.5 ${tier.highlighted ? "text-gray-600" : "text-white/70"}`}>
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${tier.highlighted ? "bg-emerald-100 text-emerald-600" : "bg-white/10 text-emerald-400"}`}>
                          <CheckIcon className="w-3 h-3" strokeWidth={3} />
                        </span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                )}
                <Link
                  href="/sponsor"
                  className={`btn w-full text-center no-underline mt-auto ${
                    tier.highlighted
                      ? "btn-accent"
                      : "bg-white/10 text-white border border-white/20 hover:bg-white/20"
                  }`}
                >
                  {tier.cta}
                </Link>
              </div>
            ))}
          </div>

          <p className="text-white/30 text-sm mt-8">
            Or make a one-time donation to the general fund.{" "}
            <Link href="/sponsor" className="text-accent underline hover:text-amber-300 transition-colors">
              Give a custom amount →
            </Link>
          </p>
        </div>
      </section>

      {/* ── Trust & Partners ─────────────────────────── */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container-main">
          <p className="text-center text-xs font-semibold uppercase tracking-wider text-gray-400 mb-8">
            Trusted by organizations worldwide
          </p>
          <div className="flex flex-wrap justify-center gap-16">
            {[
              { icon: <LockIcon className="w-6 h-6" />, label: "Secure SSL", sub: "256-bit encryption" },
              { icon: <TrophyIcon className="w-6 h-6" />, label: "Top Rated Charity", sub: "4.9/5 on CharityNav" },
              { icon: <ShieldCheckIcon className="w-6 h-6" />, label: "100% Deductible", sub: "Tax-exempt 501(c)(3)" },
              { icon: <GlobeIcon className="w-6 h-6" />, label: "Global Partner", sub: "12 countries served" },
            ].map((badge, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5 text-center">
                <span className="w-12 h-12 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-600 mb-1">
                  {badge.icon}
                </span>
                <span className="text-sm font-semibold text-gray-700">{badge.label}</span>
                <span className="text-xs text-gray-400">{badge.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}