/**
 * DonorCard — Gratitude Wall donor cards.
 * Variants: default | photo | anonymous | anonymousFriend | corporate | cta
 * Props unchanged — backend safe.
 */

interface DonorCardProps {
    name: string;
    location?: string;
    quote?: string;
    avatar?: string;
    badge?: string;
    amount?: string;
    timeAgo?: string;
    variant?: "default" | "photo" | "anonymous" | "corporate" | "cta";
    anonymousFriend?: boolean;   // teal row style instead of centered orange
    roseCard?: boolean;          // rose centered style for "Every child deserves a chance"
    corporate?: boolean;
    badgeColor?: "green" | "yellow" | "blue" | "pink";
}

const avatarBgs = [
    "bg-blue-100 text-blue-600",
    "bg-indigo-100 text-indigo-600",
    "bg-rose-100 text-rose-600",
    "bg-teal-100 text-teal-600",
    "bg-orange-100 text-orange-600",
    "bg-violet-100 text-violet-600",
];
function avatarClass(name: string) {
    return avatarBgs[name.charCodeAt(0) % avatarBgs.length];
}
function initials(name: string) {
    return name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
}

export default function DonorCard({
    name, location, quote, avatar, badge, amount,
    timeAgo, variant = "default", corporate = false,
    anonymousFriend = false, roseCard = false,
}: DonorCardProps) {

    /* ── CTA — dashed orange invite ──────────────────────────────────── */
    if (variant === "cta") {
        return (
            <div className="border-2 border-dashed border-orange-300/60 rounded-xl p-8 flex flex-col items-center justify-center text-center bg-orange-500/5 hover:bg-orange-500/10 transition-colors cursor-pointer group min-h-[250px]">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm text-slate-300 group-hover:text-orange-500 transition-colors mb-4">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{name}</h3>
                {quote && (
                    <p className="text-slate-600 text-sm mb-6 max-w-[200px]">{quote}</p>
                )}
                <button className="bg-orange-500 hover:bg-orange-600 text-white text-sm px-6 py-2.5 rounded-full font-bold shadow-lg shadow-orange-500/20 group-hover:shadow-orange-500/40 group-hover:scale-105 transition-all">
                    Join the Community
                </button>
            </div>
        );
    }

    /* ── Anonymous Friend — teal row with volunteer heart icon ───────── */
    if (variant === "anonymous" && anonymousFriend) {
        return (
            <div className="bg-teal-50 rounded-xl p-6 border border-teal-100 flex items-start gap-4">
                <div className="bg-white p-2 rounded-lg text-teal-500 shadow-sm shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                    </svg>
                </div>
                <div>
                    <h3 className="font-bold text-slate-800">{name}</h3>
                    {quote && (
                        <p className="text-sm text-slate-600 mt-1">&ldquo;{quote}&rdquo;</p>
                    )}
                </div>
            </div>
        );
    }

    /* ── Anonymous — orange-tinted centered heart card ───────────────── */
    if (variant === "anonymous") {
        return (
            <div className="bg-orange-50 rounded-xl p-6 border border-orange-100 relative overflow-hidden">
                <div className="absolute -top-4 -right-4 text-orange-100 pointer-events-none select-none leading-none">
                    <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
                </div>
                <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-sm mb-3 text-orange-500">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                    </div>
                    <h3 className="font-bold text-slate-800 text-lg">{name}</h3>
                    {quote && <p className="text-slate-500 text-sm mt-1">{quote}</p>}
                    <div className="mt-4 inline-block bg-white/60 px-3 py-1 rounded-lg text-xs font-medium text-slate-500">
                        Sent a gift of hope
                    </div>
                </div>
            </div>
        );
    }

    /* ── Rose card — centered, child icon, italic quote ─────────────── */
    if (roseCard) {
        return (
            <div className="bg-rose-50 rounded-xl p-5 border border-rose-100 text-center">
                <div className="flex justify-center mb-2">
                    <svg className="w-10 h-10 text-rose-300" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                </div>
                <h3 className="font-bold text-slate-800">{name}</h3>
                <div className="w-8 h-1 bg-rose-200 mx-auto my-3 rounded-full" />
                {quote && (
                    <p className="text-xs text-slate-500 italic">&ldquo;{quote}&rdquo;</p>
                )}
            </div>
        );
    }

    /* ── Photo — cover image + name overlay + content below ─────────── */
    if (variant === "photo") {
        return (
            <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300">
                <div
                    className="h-32 relative flex flex-col justify-end p-6"
                    style={{
                        backgroundImage: avatar ? `url('${avatar}')` : undefined,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <h3 className="relative text-white font-bold text-xl z-10">{name}</h3>
                </div>
                <div className="p-6">
                    {quote && (
                        <p className="text-slate-600 text-sm leading-relaxed mb-4">
                            &ldquo;{quote}&rdquo;
                        </p>
                    )}
                    {badge && (
                        <div className="flex items-center gap-2 mb-2">
                            <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                            <span className="text-xs font-bold text-slate-700">{badge}</span>
                        </div>
                    )}
                    {location && <p className="text-xs text-slate-400">{location}</p>}
                </div>
            </div>
        );
    }

    /* ── Corporate — rounded image + eco badge + amount ─────────────── */
    if (corporate || variant === "corporate") {
        return (
            <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
                <div className="rounded-lg overflow-hidden h-40 mb-4 relative bg-gray-200">
                    {avatar && (
                        <img src={avatar} alt={name} className="w-full h-full object-cover" />
                    )}
                    {badge && (
                        <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold flex items-center gap-1 text-slate-700">
                            <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z" /></svg> {badge}
                        </div>
                    )}
                </div>
                <div className="flex justify-between items-end">
                    <div>
                        <h3 className="font-bold text-slate-900">{name}</h3>
                        <p className="text-xs text-slate-500">Corporate Match</p>
                    </div>
                    {amount && (
                        <span className="text-orange-500 font-bold text-sm">{amount}</span>
                    )}
                </div>
            </div>
        );
    }

    /* ── Default — photo/initials + quote + badge/timestamp ─────────── */
    return (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-orange-500/5 hover:border-orange-500/20 transition-all duration-300 hover:-translate-y-0.5 transform">

            <div className="flex items-center gap-4 mb-4">
                {avatar
                    ? <img src={avatar} alt={name} className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm flex-shrink-0" />
                    : (
                        <div className={`w-10 h-10 ${avatarClass(name)} rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0`}>
                            {initials(name)}
                        </div>
                    )
                }
                <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-slate-900 truncate">{name}</h3>
                    {location && (
                        <p className="text-xs text-orange-500 font-medium flex items-center gap-1 mt-0.5">
                            <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                            </svg>
                            {location}
                        </p>
                    )}
                </div>
            </div>

            {quote && (
                <blockquote className="text-slate-600 italic mb-3 pl-3 border-l-2 border-orange-500/30 text-sm leading-relaxed">
                    &ldquo;{quote}&rdquo;
                </blockquote>
            )}

            {(timeAgo || badge) && (
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                    {timeAgo && (
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                            Donated {timeAgo}
                        </span>
                    )}
                    {badge && (
                        <span className="bg-orange-500/10 text-orange-500 text-xs px-2 py-1 rounded-md font-bold ml-auto">
                            {badge}
                        </span>
                    )}
                </div>
            )}
        </div>
    );
}