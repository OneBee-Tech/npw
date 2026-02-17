"use client";

import Link from 'next/link';
import { MainLayout } from '@/components/layout/MainLayout';
import { DonorCard } from '@/components/ui/DonorCard';

export default function GratitudeWall() {
    return (
        <MainLayout>
            <section className="section-padding bg-warm-neutral">
                <div className="container-main">

                    {/* ── Header ── */}
                    <div className="text-center mb-12 max-w-2xl mx-auto">
                        <h1 className="mb-6">
                            The Heart of{' '}
                            <span className="text-gradient">Our<br />Community</span>
                        </h1>
                        <p className="text-gray-500 text-lg leading-relaxed">
                            Every dollar represents a life changed. Thank you for being the
                            foundation of their future.
                        </p>
                    </div>

                    {/* ── Filter Tabs ── */}
                    <div className="flex justify-center mb-14">
                        <div className="bg-white rounded-full p-1.5 flex gap-1 shadow-soft">
                            {[
                                { label: 'Show All', active: true },
                                { label: 'Most Recent', active: false },
                                { label: 'Top Impact', active: false },
                            ].map(({ label, active }) => (
                                <button
                                    key={label}
                                    className={
                                        active
                                            ? 'btn btn-primary py-2 px-6 text-sm'
                                            : 'py-2 px-6 text-sm font-semibold text-gray-500 rounded-full hover:bg-gray-50 transition-colors'
                                    }
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* ── Masonry Grid — 4 columns, cards stack per column ── */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start">

                        {/* ── Column 1 ── */}
                        <div className="flex flex-col gap-5">
                            <DonorCard
                                variant="standard"
                                name="Sarah Jenkins"
                                location="London, UK"
                                quote="Believe in the power of education! It's the greatest gift we can give."
                                donatedLabel="DONATED 2H AGO"
                                impactLabel="Monthly Supporter"
                            />
                            <DonorCard
                                variant="anonymous"
                                name="A Kind Supporter"
                                quote="Preferring to stay in the shadows but shining bright."
                                impactLabel="Sent a gift of hope"
                            />
                        </div>

                        {/* ── Column 2 ── */}
                        <div className="flex flex-col gap-5">
                            <DonorCard
                                variant="image-bg"
                                name="The Miller Family"
                                imageUrl="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500&h=400&fit=crop"
                                quote="We are visiting the project next month and wanted to contribute to the new school wing. Keep up the amazing work!"
                                impactLabel="Top Contributor"
                                location="Austin, Texas"
                            />
                            <DonorCard
                                variant="minimal"
                                name="Marcus T."
                                location="Berlin, Germany"
                            />
                        </div>

                        {/* ── Column 3 ── */}
                        <div className="flex flex-col gap-5">
                            <DonorCard
                                variant="cta"
                                name="Your Name Here"
                                quote="Join 1,240 others in making a difference today."
                                impactLabel="Join the Community"
                                className="min-h-[220px]"
                            />
                            {/* Anonymous Friend — inline card */}
                            <div className="card hover-lift p-5 flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center shrink-0">
                                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-900 text-sm">Anonymous Friend</p>
                                    <p className="text-gray-400 text-xs italic mt-0.5">&ldquo;For the kids.&rdquo;</p>
                                </div>
                            </div>
                            {/* James & Diane */}
                            <div className="card hover-lift p-5 flex flex-col gap-3">
                                <div className="flex items-center gap-3">
                                    <div className="avatar text-xs shrink-0">JD</div>
                                    <div>
                                        <p className="font-semibold text-gray-900 text-sm">James &amp; Diane</p>
                                        <p className="text-gray-400 text-xs">Toronto, CA</p>
                                    </div>
                                </div>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    Sending love from Canada. We hope this small contribution helps build the new library.
                                </p>
                            </div>
                        </div>

                        {/* ── Column 4 ── */}
                        <div className="flex flex-col gap-5">
                            <DonorCard
                                variant="corporate"
                                name="GreenEarth Co."
                                imageUrl="https://images.unsplash.com/photo-1542601906897-ecd58d1db5e0?w=500&h=300&fit=crop"
                                impactLabel="Corporate Match"
                                badge="EcoPartner"
                                amount="$2,500"
                            />
                            {/* Centered italic quote card */}
                            <div className="card hover-lift p-6 flex flex-col items-center text-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center">
                                    <svg className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <p className="font-semibold text-gray-900 text-sm">A Kind Supporter</p>
                                <div className="w-8 h-px bg-gray-200" />
                                <p className="text-gray-500 text-sm italic">&ldquo;Every child deserves a chance.&rdquo;</p>
                            </div>
                            <DonorCard
                                variant="recent"
                                name="Elena Rodriguez"
                                location="Madrid, Spain"
                                quote="Gracias for the work you do!"
                                timeAgo="12m ago"
                                avatarUrl="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face"
                            />
                        </div>

                    </div>

                    {/* ── Load More ── */}
                    <div className="mt-16 text-center">
                        <button className="btn btn-outline flex items-center gap-2 mx-auto">
                            Load more supporters
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>
                    </div>

                </div>
            </section>
        </MainLayout>
    );
}