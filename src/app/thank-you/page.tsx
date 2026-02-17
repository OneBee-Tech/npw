import Link from "next/link";

/**
 * Donation Confirmation / Thank You Page.
 * Shown after successful donation with confirmation details,
 * next steps, and social share buttons.
 * Route: /thank-you
 */
export default function ThankYouPage() {
    // Mock donation data — replace with actual data from payment flow
    const donation = {
        confirmationNumber: "DON-88291",
        amount: 30,
        frequency: "month",
        campaign: "Supporting Education",
        region: "Southeast Asia",
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Minimal Nav */}
            <header className="border-b border-gray-100">
                <div className="container-main flex items-center justify-between h-16">
                    <Link href="/" className="flex items-center gap-2 font-bold text-gray-900 no-underline">
                        <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" /></svg>
                        One Dollar. One Child.
                    </Link>
                    <div className="flex gap-6 text-sm">
                        <Link href="/impact-report" className="text-gray-600 hover:text-primary no-underline">Our Impact</Link>
                        <Link href="/our-story" className="text-gray-600 hover:text-primary no-underline">Blog</Link>
                        <Link href="#" className="text-primary font-medium no-underline">My Account</Link>
                    </div>
                </div>
            </header>

            <main className="container-main py-16 max-w-4xl text-center">
                {/* Sparkle stars */}
                <div className="relative mb-8">
                    <div className="sparkle-star" style={{ top: "20px", left: "15%", animationDelay: "0s" }} />
                    <div className="sparkle-star" style={{ top: "10px", left: "30%", animationDelay: "0.5s", background: "#DBEAFE" }} />
                    <div className="sparkle-star" style={{ top: "30px", left: "50%", animationDelay: "1s" }} />
                    <div className="sparkle-star" style={{ top: "15px", left: "70%", animationDelay: "0.3s", background: "#DBEAFE" }} />
                    <div className="sparkle-star" style={{ top: "25px", left: "85%", animationDelay: "0.8s" }} />

                    {/* Hero illustration */}
                    <div className="w-40 h-40 mx-auto bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mb-4">
                        <svg className="w-16 h-16 text-blue-500" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                        </svg>
                    </div>
                    <p className="text-amber-500 text-sm font-semibold flex items-center justify-center gap-1.5">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456Z" /></svg>
                        Thank You!
                    </p>
                </div>

                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                    Thank You for Changing Futures!
                </h1>
                <p className="text-lg text-gray-500 mb-12">
                    Your <strong className="text-primary">${donation.amount} a {donation.frequency}</strong> is now providing education, meals, and hope to children in need.
                </p>

                {/* ── Two Column: Confirmation + Video ──── */}
                <div className="grid md:grid-cols-2 gap-6 mb-12 text-left">
                    {/* Confirmation Card */}
                    <div className="card p-6">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Donation Confirmation</p>
                        <div className="flex items-start gap-4 mb-4">
                            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" /></svg>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">{donation.campaign}</h3>
                                <p className="text-sm text-gray-500 flex items-center gap-1">
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" /></svg>
                                    {donation.region}
                                </p>
                                <div className="mt-2 inline-block bg-gray-50 px-3 py-1 rounded-lg">
                                    <p className="text-xs text-gray-400">Confirmation Number</p>
                                    <p className="text-sm font-bold text-primary">#{donation.confirmationNumber}</p>
                                </div>
                            </div>
                        </div>
                        <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
                            <span className="text-sm text-gray-500">Total Donation</span>
                            <span className="font-bold text-gray-900">${donation.amount}.00 / {donation.frequency}</span>
                        </div>
                    </div>

                    {/* Video Message Card */}
                    <div className="card overflow-hidden">
                        <div className="relative h-full min-h-[200px] bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                            <img
                                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80"
                                alt="Community message"
                                loading="lazy"
                                className="w-full h-full object-cover opacity-80"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-xl cursor-pointer hover:scale-110 transition-transform">
                                    <svg className="w-6 h-6 text-primary ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                                </div>
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                                <p className="text-white text-sm font-semibold">A message from our community</p>
                                <p className="text-white/60 text-xs">See the impact of your support.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── What Happens Next ─────────────────── */}
                <div className="card p-10 mb-12">
                    <h3 className="text-xl font-bold mb-8">What happens next?</h3>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <svg className="w-7 h-7 text-amber-500" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" /></svg>,
                                title: "Check your email",
                                description: "We've sent you a confirmation receipt and details about the programs you're supporting.",
                            },
                            {
                                icon: <svg className="w-7 h-7 text-amber-500" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" /></svg>,
                                title: "See the impact report",
                                description: "Discover how your collective contribution is changing lives in real-time.",
                                link: { text: "View report →", href: "/impact-report" },
                            },
                            {
                                icon: <svg className="w-7 h-7 text-amber-500" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 9v.906a2.25 2.25 0 0 1-1.183 1.981l-6.478 3.488M2.25 9v.906a2.25 2.25 0 0 0 1.183 1.981l6.478 3.488m8.839 2.51-4.66-2.51m0 0-1.023-.55a2.25 2.25 0 0 0-2.134 0l-1.022.55m0 0-4.661 2.51m16.5 1.615a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V8.844a2.25 2.25 0 0 1 1.183-1.981l7.5-4.039a2.25 2.25 0 0 1 2.134 0l7.5 4.039a2.25 2.25 0 0 1 1.183 1.98V19.5Z" /></svg>,
                                title: "Watch your mailbox",
                                description: "In 2–3 weeks, you'll receive a special Welcome Kit with stories from the community.",
                            },
                        ].map((step, i) => (
                            <div key={i} className="text-center">
                                <div className="w-14 h-14 rounded-full bg-accent/10 mx-auto mb-3 flex items-center justify-center">
                                    {step.icon}
                                </div>
                                <h4 className="font-semibold mb-2">{step.title}</h4>
                                <p className="text-sm text-gray-500 mb-2">{step.description}</p>
                                {step.link && (
                                    <Link href={step.link.href} className="text-primary text-sm font-semibold no-underline hover:underline">
                                        {step.link.text}
                                    </Link>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* ── Share Section ─────────────────────── */}
                <div className="mb-8">
                    <h3 className="font-bold text-lg mb-2">Inspire others by sharing your impact</h3>
                    <p className="text-sm text-gray-500 mb-6">
                        Share the joy. You never know who you might inspire to join the movement.
                    </p>
                    <div className="flex gap-3 justify-center">
                        <a href="#" className="btn text-sm px-6 bg-[#1877F2] text-white hover:opacity-90 no-underline">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                            Share
                        </a>
                        <a href="#" className="btn text-sm px-6 bg-[#1DA1F2] text-white hover:opacity-90 no-underline">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" /></svg>
                            Tweet
                        </a>
                        <a href="#" className="btn text-sm px-6 bg-gradient-to-r from-[#E1306C] to-[#C13584] text-white hover:opacity-90 no-underline">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
                            Post
                        </a>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="border-t border-gray-100 py-6">
                <div className="container-main flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
                    <span className="flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" /></svg>
                        One Dollar. One Child. One Future.
                    </span>
                    <div className="flex gap-6 mt-2 md:mt-0">
                        <Link href="#" className="hover:text-primary no-underline">Manage My Donation</Link>
                        <Link href="/impact-report" className="hover:text-primary no-underline">Our Impact</Link>
                        <Link href="#" className="hover:text-primary no-underline">Contact Support</Link>
                    </div>
                </div>
                <p className="text-center text-xs text-gray-400 mt-4">
                    © {new Date().getFullYear()} One Dollar One Child. A registered 501(c)(3) nonprofit organization.
                </p>
            </footer>
        </div>
    );
}
