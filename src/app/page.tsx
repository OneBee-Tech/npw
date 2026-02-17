import MainLayout from "@/components/layout/MainLayout";
import SectionHeader from "@/components/ui/SectionHeader";
import StatCard from "@/components/ui/StatCard";
import { siteConfig } from "@/config/siteConfig";
import Link from "next/link";

/**
 * Homepage — Cinematic nonprofit landing page with documentary-style hero,
 * storytelling sections, journey of impact, donation tiers, and trust badges.
 * Route: /
 */
export default function HomePage() {
  return (
    <MainLayout>
      {/* ── Hero Section ─────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden vignette">
        {/* Layered background */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1920&q=80')",
            filter: "brightness(0.4) contrast(1.15) saturate(1.1)",
          }}
        />
        {/* Cinematic gradient overlay */}
        <div className="absolute inset-0 overlay-cinematic" />
        {/* Subtle noise texture */}
        <div className="absolute inset-0 noise-overlay" />
        {/* Warm accent glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/10 rounded-full blur-3xl" />

        <div className="relative z-10 container-main text-center text-white max-w-3xl">
          <div className="animate-fade-in-up">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-semibold uppercase tracking-wider text-white/90 mb-6">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
              A Community-First Nonprofit
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.05] mb-6 animate-fade-in-up delay-100 text-shadow-hero" style={{ animationFillMode: 'both' }}>
            One Dollar. One Child.
            <br />
            <span className="text-gradient">One Future.</span>
          </h1>

          <p className="text-lg md:text-xl text-white/70 mb-10 leading-relaxed max-w-2xl mx-auto animate-fade-in-up delay-200 text-shadow-sm" style={{ animationFillMode: 'both' }}>
            {siteConfig.tagline}
          </p>

          <div className="flex flex-wrap gap-4 justify-center animate-fade-in-up delay-300" style={{ animationFillMode: 'both' }}>
            <Link href="/sponsor" className="btn btn-accent btn-lg no-underline">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
              Sponsor a Future
            </Link>
            <Link href="/our-story" className="btn btn-lg glass-dark no-underline text-white hover:bg-white/15 transition-colors">
              How We Work →
            </Link>
          </div>

          {/* Social proof */}
          <div className="mt-12 flex items-center justify-center gap-3 animate-fade-in delay-500" style={{ animationFillMode: 'both' }}>
            <div className="flex -space-x-2">
              {["bg-gradient-to-br from-blue-400 to-blue-500", "bg-gradient-to-br from-emerald-400 to-emerald-500", "bg-gradient-to-br from-amber-400 to-amber-500", "bg-gradient-to-br from-purple-400 to-purple-500", "bg-gradient-to-br from-pink-400 to-pink-500"].map((color, i) => (
                <div key={i} className={`w-8 h-8 rounded-full ${color} border-2 border-white/30 ring-1 ring-white/10`} />
              ))}
            </div>
            <span className="text-sm text-white/60">
              <strong className="text-white/90">2,500+</strong> active sponsors
            </span>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
          <span className="text-white/40 text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1">
            <div className="w-1.5 h-2.5 rounded-full bg-white/50 animate-bounce" />
          </div>
        </div>
      </section>

      {/* ── The Reality Section ───────────────────────── */}
      <section className="section-padding bg-white relative overflow-hidden">
        {/* Subtle decorative background */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/[0.02] rounded-full -translate-y-1/2 translate-x-1/2" />

        <div className="container-main relative">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Images with stagger */}
            <div className="flex gap-4 relative">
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
              {/* Floating badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-lg px-5 py-3 flex items-center gap-3 border border-gray-100">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">12,540</p>
                  <p className="text-xs text-gray-500">Children Supported</p>
                </div>
              </div>
            </div>

            {/* Content */}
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

              {/* Supporter avatars */}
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
      <section className="py-20 bg-warm-neutral relative overflow-hidden">
        <div className="absolute top-10 left-10 w-24 h-24 bg-amber-100/50 rounded-full blur-2xl" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />

        <div className="container-main max-w-3xl mx-auto text-center relative">
          <div className="card p-10 md:p-14 accent-stripe">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 mx-auto mb-5 flex items-center justify-center shadow-sm">
              <svg className="w-7 h-7 text-amber-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
              </svg>
            </div>
            <blockquote className="text-lg md:text-xl text-gray-700 italic leading-relaxed mb-5 font-medium">
              &ldquo;It takes a village to raise a child. I used to sponsor individual children, but I
              realized that to truly help, I needed to help her school, her neighbors, and her village.
              When we pool our resources, we don&apos;t just change a life — we build a foundation for everyone.&rdquo;
            </blockquote>
            <div>
              <p className="font-bold text-gray-900">Sarah Jenkins</p>
              <p className="text-sm text-primary font-medium">Founder</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Journey of Impact ────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="container-main">
          <SectionHeader
            title="Your Journey of Impact"
            subtitle="From your donation to a thriving community — here is how we multiply your generosity."
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {[
              {
                icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>,
                step: "1. You Give", desc: "Make a monthly contribution starting at just $1/day"
              },
              {
                icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607z" /></svg>,
                step: "2. We Identify", desc: "Find communities with high potential and scarce resources"
              },
              {
                icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437 1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" /></svg>,
                step: "3. Build & Repair", desc: "Fund classrooms, infrastructure, and environmental fixes"
              },
              {
                icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" /></svg>,
                step: "4. Resources", desc: "Books, teacher training, and essential provisions arrive"
              },
              {
                icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" /></svg>,
                step: "5. All Welcome", desc: "The community gains access to quality education"
              },
              {
                icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" /></svg>,
                step: "6. Growth", desc: "Children grow into the next generation of leaders"
              },
            ].map((item, i) => (
              <div key={i} className="text-center group">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200/60 mx-auto flex items-center justify-center text-gray-600 mb-4 group-hover:scale-110 group-hover:shadow-md group-hover:text-primary transition-all duration-300">
                  {item.icon}
                </div>
                <h4 className="font-bold text-sm text-gray-900 mb-1">{item.step}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Impact by the Numbers ────────────────────── */}
      <section className="section-padding relative overflow-hidden bg-section-alt">
        <div className="absolute inset-0 gradient-mesh-1" />

        <div className="container-main relative">
          <div className="flex items-end justify-between mb-10">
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

          {/* Impact gallery */}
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
        {/* Decorative orbs */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-amber-400/5 rounded-full blur-3xl" />

        <div className="container-main text-center relative">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold uppercase tracking-wider text-white/80 mb-5">
            Choose Your Impact Level
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-3">Invest in Collective Futures</h2>
          <p className="text-white/50 mb-12 max-w-2xl mx-auto text-[15px]">
            Your funds are pooled to tackle the most urgent needs across our partner communities.
          </p>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {siteConfig.donationTiers.map((tier) => (
              <div
                key={tier.id}
                className={`rounded-3xl p-8 text-left transition-all duration-300 ${tier.highlighted
                  ? "bg-white text-gray-900 shadow-2xl ring-2 ring-accent/50 scale-[1.04] relative z-10"
                  : "bg-white/[0.07] backdrop-blur-sm border border-white/10 hover:bg-white/[0.12] hover:border-white/20"
                  }`}
              >
                {tier.badge && (
                  <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-400 text-white text-[10px] font-bold px-3 py-1 rounded-full mb-4 shadow-sm">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                    {tier.badge}
                  </span>
                )}
                <h3 className={`font-bold text-lg mb-2 ${tier.highlighted ? "text-gray-900" : "text-white"}`}>
                  {tier.name}
                </h3>
                <div className="mb-4">
                  <span className="text-4xl font-extrabold">${tier.amount}</span>
                  <span className={`text-sm ${tier.highlighted ? "text-gray-400" : "text-white/40"}`}>
                    /{tier.frequency}
                  </span>
                </div>
                <p className={`text-sm leading-relaxed mb-6 ${tier.highlighted ? "text-gray-500" : "text-white/50"}`}>
                  {tier.description}
                </p>

                {tier.features.length > 0 && (
                  <ul className="space-y-2.5 mb-6">
                    {tier.features.map((feat) => (
                      <li key={feat} className={`text-sm flex items-center gap-2.5 ${tier.highlighted ? "text-gray-600" : "text-white/70"}`}>
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center ${tier.highlighted ? "bg-emerald-100 text-emerald-600" : "bg-white/10 text-emerald-400"}`}>
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                        </span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                )}

                <Link
                  href="/sponsor"
                  className={`btn w-full text-center no-underline ${tier.highlighted ? "btn-accent" : "bg-white/10 text-white border border-white/20 hover:bg-white/20"
                    }`}
                >
                  {tier.cta}
                </Link>
              </div>
            ))}
          </div>

          <p className="text-white/30 text-sm mt-8">
            Or make a one-time donation to the general fund.{" "}
            <Link href="/sponsor" className="text-accent underline hover:text-amber-300 transition-colors">Give a custom amount →</Link>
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
              {
                icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" /></svg>,
                label: "Secure SSL", sub: "256-bit encryption"
              },
              {
                icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 0 0 7.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M18.75 4.236c.982.143 1.954.317 2.916.52A6.003 6.003 0 0 0 16.27 9.728M18.75 4.236V4.5c0 2.108-.966 3.99-2.48 5.228m0 0a6.023 6.023 0 0 1-7.54 0" /></svg>,
                label: "Top Rated Charity", sub: "4.9/5 on CharityNav"
              },
              {
                icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" /></svg>,
                label: "100% Deductible", sub: "Tax-exempt 501(c)(3)"
              },
              {
                icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" /></svg>,
                label: "Global Partner", sub: "12 countries served"
              },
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
